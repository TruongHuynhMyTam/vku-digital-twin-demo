// SPDX-License-Identifier: Apache-2.0
import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';
import {
  CapabilitiesClient,
  CapabilitiesError,
  type Dataset,
  type RecordItem,
} from '@synapsedx/capabilities';
import {
  VKU_INITIAL_ASSETS,
  type PersistedVkuAsset,
  type VkuAssetData,
} from '../src/data/vkuCampus';

const DATASET_SLUG = 'vku-campus-assets';

interface EnvConfig {
  baseUrl: string;
  iamUrl: string;
  orgSlug: string;
  tenant: string;
  apiKey: string;
  email: string;
  password: string;
}

function loadEnvLocal(rootDir: string): EnvConfig {
  const file = path.join(rootDir, '.env.local');
  const parsed: Record<string, string> = {};
  if (fs.existsSync(file)) {
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq > 0) {
        parsed[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
      }
    }
  }
  return {
    baseUrl: process.env.SYNAPSEDX_BASE_URL || parsed.SYNAPSEDX_BASE_URL || 'https://synapsedx.sbs',
    iamUrl: process.env.SYNAPSEONE_IAM_URL || parsed.SYNAPSEONE_IAM_URL || 'https://api.synapseone.space',
    orgSlug: process.env.SYNAPSEDX_ORG_SLUG || parsed.SYNAPSEDX_ORG_SLUG || 'vku-campus-twin',
    tenant: process.env.SYNAPSEDX_TENANT || parsed.SYNAPSEDX_TENANT || '',
    apiKey: process.env.SYNAPSEDX_API_KEY || parsed.SYNAPSEDX_API_KEY || '',
    email: process.env.SYNAPSEDX_EMAIL || parsed.SYNAPSEDX_EMAIL || '',
    password: process.env.SYNAPSEDX_PASSWORD || parsed.SYNAPSEDX_PASSWORD || '',
  };
}

class SynapseDxTwinBridge {
  private readonly cfg: EnvConfig;
  private token: string | undefined;
  private client: CapabilitiesClient | null = null;
  private datasetCache: Dataset | null = null;
  private ensurePromise: Promise<{ client: CapabilitiesClient; dataset: Dataset }> | null = null;

  constructor(rootDir: string) {
    this.cfg = loadEnvLocal(rootDir);
  }

  private buildClient(token?: string): CapabilitiesClient {
    return new CapabilitiesClient({
      baseUrl: this.cfg.baseUrl,
      ...(this.cfg.apiKey
        ? { apiKey: this.cfg.apiKey }
        : token
          ? { token }
          : {}),
      tenant: this.cfg.tenant || undefined,
      product: 'vku-digital-twin',
      retries: 1,
    });
  }

  private async authenticate(force = false): Promise<CapabilitiesClient> {
    if (this.cfg.apiKey) {
      if (!this.client) this.client = this.buildClient();
      return this.client;
    }
    if (!force && this.client && this.token) return this.client;

    const res = await fetch(`${this.cfg.iamUrl.replace(/\/+$/, '')}/v1/auth/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        email: this.cfg.email,
        password: this.cfg.password,
        orgSlug: this.cfg.orgSlug,
      }),
    });
    const session = (await res.json()) as { accessToken?: string; message?: string };
    if (!res.ok || !session.accessToken) {
      throw new Error(session.message || `IAM login failed with HTTP ${res.status}`);
    }
    this.token = session.accessToken;
    this.client = this.buildClient(this.token);
    return this.client;
  }

  private async withAuth<T>(fn: (dx: CapabilitiesClient) => Promise<T>): Promise<T> {
    let dx = await this.authenticate(false);
    try {
      return await fn(dx);
    } catch (error) {
      if (error instanceof CapabilitiesError && error.status === 401 && !this.cfg.apiKey) {
        dx = await this.authenticate(true);
        return await fn(dx);
      }
      throw error;
    }
  }

  async ensureDatasetAndSeed(): Promise<{ client: CapabilitiesClient; dataset: Dataset }> {
    if (this.datasetCache && this.client) {
      return { client: this.client, dataset: this.datasetCache };
    }
    if (this.ensurePromise) return this.ensurePromise;

    this.ensurePromise = (async () => {
      const result = await this.withAuth(async (dx) => {
        const list = await dx.datasets.list({ limit: 100 });
        let dataset = list.find((d) => d.slug === DATASET_SLUG);
        if (!dataset) {
          dataset = await dx.datasets.create({
            slug: DATASET_SLUG,
            name: 'VKU Campus 3D Digital Twin Assets',
            entityType: 'VkuCampusAsset',
            license: 'CC-BY-4.0',
            description:
              'Tài sản hạ tầng, phòng lab, giảng đường và KTX Trường ĐH CNTT & TT Việt-Hàn (VKU).',
            public: false,
            owner: 'Ban Quản trị Cơ sở Vật chất VKU',
            schemaVersion: '1.0.0',
            geo: { field: 'geometry' },
          });
        }
        if (dataset.public && dataset.status === 'draft') {
          dataset = await dx.datasets.publish(dataset.id);
        }

        const existing = await dx.records.list<VkuAssetData>(dataset.id, { limit: 200 });
        if (existing.items.length === 0) {
          await dx.records.bulkCreate(
            dataset.id,
            VKU_INITIAL_ASSETS.map((asset) => ({
              id: asset.asset_code,
              data: asset,
            })),
          );
        }
        this.datasetCache = dataset;
        return { client: dx, dataset };
      });
      return result;
    })();

    try {
      return await this.ensurePromise;
    } finally {
      this.ensurePromise = null;
    }
  }

  private toAsset(record: RecordItem<VkuAssetData>): PersistedVkuAsset {
    return {
      ...record.data,
      id: record.id,
      version: record.version,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }

  async bootstrap() {
    const { dataset } = await this.ensureDatasetAndSeed();
    return this.withAuth(async (dx) => {
      const [health, records, eventsRes] = await Promise.all([
        dx.health().catch(() => null),
        dx.records.list<VkuAssetData>(dataset.id, {
          limit: 200,
          orderBy: 'updatedAt:desc',
        }),
        dx.events
          .list({ datasetId: dataset.id, limit: 20 })
          .catch(() => ({ items: [], count: 0, nextCursor: null })),
      ]);

      return {
        sdk: {
          package: '@synapsedx/capabilities',
          baseUrl: this.cfg.baseUrl,
          orgSlug: this.cfg.orgSlug,
          tenant: this.cfg.tenant,
          adminEmail: this.cfg.email,
        },
        health,
        dataset,
        assets: records.items.map((item) => this.toAsset(item)),
        events: eventsRes.items ?? [],
      };
    });
  }

  async createAsset(input: VkuAssetData): Promise<PersistedVkuAsset> {
    const { dataset } = await this.ensureDatasetAndSeed();
    return this.withAuth(async (dx) => {
      const created = await dx.records.create<VkuAssetData>(dataset.id, input, {
        id: input.asset_code,
      });
      return this.toAsset(created);
    });
  }

  async updateAsset(
    id: string,
    patch: Partial<VkuAssetData>,
    ifVersion?: number,
  ): Promise<PersistedVkuAsset> {
    const { dataset } = await this.ensureDatasetAndSeed();
    return this.withAuth(async (dx) => {
      const current = await dx.records.get<VkuAssetData>(dataset.id, id);
      const nextData: VkuAssetData = {
        ...current.data,
        ...patch,
        telemetry: {
          ...current.data.telemetry,
          ...(patch.telemetry ?? {}),
        },
      };
      const updated = await dx.records.update<VkuAssetData>(dataset.id, id, nextData, {
        ifVersion: ifVersion ?? current.version,
      });
      return this.toAsset(updated);
    });
  }

  async deleteAsset(id: string): Promise<void> {
    const { dataset } = await this.ensureDatasetAndSeed();
    await this.withAuth(async (dx) => {
      await dx.records.delete(dataset.id, id);
    });
  }
}

async function readBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
}

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export function synapseDxTwinPlugin(): Plugin {
  let bridge: SynapseDxTwinBridge | null = null;

  return {
    name: 'synapsedx-vku-twin-middleware',
    configureServer(server) {
      bridge = new SynapseDxTwinBridge(server.config.root);

      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0] || '';
        if (!url.startsWith('/api/twin/')) return next();

        try {
          if (req.method === 'GET' && url === '/api/twin/bootstrap') {
            const payload = await bridge!.bootstrap();
            sendJson(res, 200, payload);
            return;
          }

          if (req.method === 'POST' && url === '/api/twin/assets') {
            const body = (await readBody(req)) as unknown as VkuAssetData;
            const created = await bridge!.createAsset(body);
            sendJson(res, 201, { asset: created });
            return;
          }

          const assetMatch = url.match(/^\/api\/twin\/assets\/([^/]+)$/);
          if (assetMatch) {
            const id = decodeURIComponent(assetMatch[1]);
            if (req.method === 'PATCH') {
              const body = await readBody(req);
              const { version, ...patch } = body as { version?: number } & Partial<VkuAssetData>;
              const updated = await bridge!.updateAsset(id, patch, version);
              sendJson(res, 200, { asset: updated });
              return;
            }
            if (req.method === 'DELETE') {
              await bridge!.deleteAsset(id);
              sendJson(res, 200, { ok: true, id });
              return;
            }
          }

          sendJson(res, 404, { error: 'not_found', message: `Unknown twin endpoint: ${url}` });
        } catch (error) {
          const status = error instanceof CapabilitiesError && error.status ? error.status : 500;
          const message = error instanceof Error ? error.message : 'SynapseDX request failed';
          sendJson(res, status, { error: 'synapsedx_error', message });
        }
      });
    },
  };
}
