// SPDX-License-Identifier: Apache-2.0
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Activity,
  AlertTriangle,
  Building2,
  Camera,
  CheckCircle2,
  Cpu,
  Database,
  Eye,
  EyeOff,
  Loader2,
  Moon,
  Plus,
  RefreshCw,
  Search,
  Sun,
  Tag,
  Thermometer,
  Trash2,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import {
  CAMERA_PRESETS,
  VkuCampus3D,
  type CameraPreset,
  type VisualTheme,
} from './components/VkuCampus3D';
import {
  CATEGORY_LABELS,
  VKU_BUILDINGS,
  ZONE_META,
  type AssetCategory,
  type AssetStatus,
  type PersistedVkuAsset,
  type VkuBuildingSpec,
  type ZoneId,
} from './data/vkuCampus';

interface BootstrapResponse {
  sdk: {
    package: string;
    baseUrl: string;
    orgSlug: string;
    tenant: string;
    adminEmail: string;
  };
  health?: { status?: string } | null;
  dataset: {
    id: string;
    slug: string;
    name: string;
    status: string;
    entityType: string;
  };
  assets: PersistedVkuAsset[];
  events: Array<{ id?: string; type?: string; occurredAt?: string; datasetId?: string }>;
}

const STATUS_BADGE: Record<AssetStatus, { label: string; cls: string }> = {
  operational: {
    label: 'Hoạt động',
    cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  },
  maintenance: {
    label: 'Bảo trì',
    cls: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  },
  warning: {
    label: 'Cảnh báo',
    cls: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
  },
};

function formatBillionVnd(value: number): string {
  return `${(value / 1_000_000_000).toFixed(2)} tỷ`;
}

export function App() {
  const [data, setData] = useState<BootstrapResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  const [preset, setPreset] = useState<CameraPreset>(CAMERA_PRESETS[0]);
  const [theme, setTheme] = useState<VisualTheme>('daylight');
  const [showLabels, setShowLabels] = useState(true);
  const [photoMode, setPhotoMode] = useState(false);

  const [zoneFilter, setZoneFilter] = useState<'all' | ZoneId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | AssetStatus>('all');
  const [search, setSearch] = useState('');

  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);
  const [selectedBuildingId, setSelectedBuildingId] = useState<string | null>(null);
  const [inspectorTab, setInspectorTab] = useState<'details' | 'events'>('details');

  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newBuildingId, setNewBuildingId] = useState(VKU_BUILDINGS[4].id);
  const [newCategory, setNewCategory] = useState<AssetCategory>('it-infra');
  const [newValueM, setNewValueM] = useState('450');
  const [newFloor, setNewFloor] = useState('Tầng 2');
  const [newManager, setNewManager] = useState('Trung tâm Hạ tầng CNTT VKU');
  const [creating, setCreating] = useState(false);

  const loadBootstrap = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/twin/bootstrap');
      const payload = (await res.json()) as BootstrapResponse & { message?: string };
      if (!res.ok) throw new Error(payload.message || `HTTP ${res.status}`);
      setData(payload);
      if (!selectedAssetId && payload.assets.length > 0) {
        setSelectedAssetId(payload.assets[0].id);
        setSelectedBuildingId(payload.assets[0].building_id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể kết nối SynapseDX SDK');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadBootstrap();
  }, []);

  const assets = data?.assets ?? [];

  const filteredAssets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assets.filter((item) => {
      if (zoneFilter !== 'all' && item.zone !== zoneFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return `${item.asset_code} ${item.name} ${item.manager} ${item.floor}`.toLowerCase().includes(q);
    });
  }, [assets, zoneFilter, statusFilter, search]);

  const stats = useMemo(() => {
    const totalValue = assets.reduce((sum, item) => sum + (item.value_vnd || 0), 0);
    const operational = assets.filter((item) => item.status === 'operational').length;
    const attention = assets.filter((item) => item.status !== 'operational').length;
    const powerTotal = assets.reduce((sum, item) => sum + (item.telemetry?.powerKw ?? 0), 0);
    return { total: assets.length, totalValue, operational, attention, powerTotal };
  }, [assets]);

  const selectedAsset = useMemo(
    () => assets.find((item) => item.id === selectedAssetId) ?? null,
    [assets, selectedAssetId],
  );
  const selectedBuilding = useMemo(
    () =>
      VKU_BUILDINGS.find(
        (b) => b.id === (selectedBuildingId ?? selectedAsset?.building_id ?? ''),
      ) ?? null,
    [selectedBuildingId, selectedAsset],
  );

  const handleSelectBuilding = (b: VkuBuildingSpec) => {
    setSelectedBuildingId(b.id);
    const matching = assets.find((a) => a.building_id === b.id);
    if (matching) setSelectedAssetId(matching.id);
    setPreset({
      id: b.zone,
      label: b.shortLabel,
      position: [b.center[0] + 28, b.topY + 26, b.center[1] + 32],
      target: [b.center[0], 3, b.center[1]],
    });
  };

  const handleSelectAsset = (id: string) => {
    const item = assets.find((a) => a.id === id);
    if (!item) return;
    setSelectedAssetId(id);
    setSelectedBuildingId(item.building_id);
    setInspectorTab('details');
    const [px, , pz] = item.position_3d;
    setPreset({
      id: item.zone,
      label: item.asset_code,
      position: [px + 22, 24, pz + 24],
      target: [px, 4, pz],
    });
  };

  const handleChangeStatus = async (asset: PersistedVkuAsset, nextStatus: AssetStatus) => {
    if (savingId) return;
    setSavingId(asset.id);
    try {
      const res = await fetch(`/api/twin/assets/${encodeURIComponent(asset.id)}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          status: nextStatus,
          version: asset.version,
          last_inspected: new Date().toISOString().slice(0, 10),
        }),
      });
      const payload = (await res.json()) as { asset?: PersistedVkuAsset; message?: string };
      if (!res.ok || !payload.asset) throw new Error(payload.message || 'Cập nhật thất bại');
      setData((prev) =>
        prev
          ? {
              ...prev,
              assets: prev.assets.map((a) => (a.id === asset.id ? payload.asset! : a)),
            }
          : prev,
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi cập nhật SynapseDX');
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteAsset = async (asset: PersistedVkuAsset) => {
    if (savingId) return;
    setSavingId(asset.id);
    try {
      const res = await fetch(`/api/twin/assets/${encodeURIComponent(asset.id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Không thể xóa tài sản trên SynapseDX');
      setData((prev) =>
        prev
          ? { ...prev, assets: prev.assets.filter((a) => a.id !== asset.id) }
          : prev,
      );
      if (selectedAssetId === asset.id) setSelectedAssetId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi xóa tài sản');
    } finally {
      setSavingId(null);
    }
  };

  const handleCreateAsset = async (event: FormEvent) => {
    event.preventDefault();
    if (!newName.trim() || creating) return;
    setCreating(true);
    try {
      const building = VKU_BUILDINGS.find((b) => b.id === newBuildingId) ?? VKU_BUILDINGS[0];
      const code =
        newCode.trim().toUpperCase() ||
        `VKU-AST-${String(assets.length + 1).padStart(3, '0')}`;
      const jitterX = ((assets.length * 7) % 10) - 5;
      const jitterZ = ((assets.length * 5) % 8) - 4;
      const px = Number((building.center[0] + jitterX).toFixed(2));
      const py = Number((building.topY + 3.5).toFixed(2));
      const pz = Number((building.center[1] + jitterZ).toFixed(2));
      const lng = Number((108.2524 + px * 0.000018).toFixed(6));
      const lat = Number((15.9753 - pz * 0.000018).toFixed(6));

      const res = await fetch('/api/twin/assets', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          asset_code: code,
          name: newName.trim(),
          building_id: building.id,
          zone: building.zone,
          category: newCategory,
          status: 'operational',
          value_vnd: Math.max(10, Number(newValueM) || 100) * 1_000_000,
          manager: newManager.trim() || 'Ban Quản trị CSVC VKU',
          floor: newFloor.trim() || 'Tầng 1',
          last_inspected: new Date().toISOString().slice(0, 10),
          telemetry: { powerKw: 12.5, tempC: 26.4, uptimePct: 99.9 },
          position_3d: [px, py, pz],
          geometry: { type: 'Point', coordinates: [lng, lat] },
        }),
      });
      const payload = (await res.json()) as { asset?: PersistedVkuAsset; message?: string };
      if (!res.ok || !payload.asset) throw new Error(payload.message || 'Không thể tạo tài sản');
      setData((prev) =>
        prev ? { ...prev, assets: [payload.asset!, ...prev.assets] } : prev,
      );
      setSelectedAssetId(payload.asset.id);
      setSelectedBuildingId(payload.asset.building_id);
      setNewName('');
      setNewCode('');
      setAddOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi tạo tài sản');
    } finally {
      setCreating(false);
    }
  };

  const panelGlass =
    theme === 'cyber'
      ? 'border-slate-700/70 bg-slate-950/82 text-slate-100 backdrop-blur-xl shadow-2xl'
      : 'border-slate-200/90 bg-white/88 text-slate-900 backdrop-blur-xl shadow-xl';
  const mutedText = theme === 'cyber' ? 'text-slate-400' : 'text-slate-500';
  const subCard =
    theme === 'cyber'
      ? 'border-slate-800 bg-slate-900/75'
      : 'border-slate-200 bg-slate-50/90';

  return (
    <div className="relative h-screen w-screen overflow-hidden select-none">
      {/* Full-viewport 3D Canvas */}
      <VkuCampus3D
        assets={filteredAssets}
        selectedAssetId={selectedAssetId}
        selectedBuildingId={selectedBuildingId}
        preset={preset}
        theme={theme}
        showLabels={showLabels}
        onSelectAsset={handleSelectAsset}
        onSelectBuilding={handleSelectBuilding}
      />

      {/* Photo Mode Restore Button */}
      {photoMode ? (
        <button
          type="button"
          onClick={() => setPhotoMode(false)}
          className={`fixed right-4 top-4 z-30 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${panelGlass}`}
        >
          <Eye size={14} /> Hiện giao diện
        </button>
      ) : null}

      {/* Top Navigation & SDK Status Bar */}
      {!photoMode ? (
        <header className="pointer-events-none fixed left-3 right-3 top-3 z-20 flex items-center justify-between gap-2">
          <div className={`pointer-events-auto flex items-center gap-3 rounded-2xl border px-4 py-2 ${panelGlass}`}>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-md">
              <Building2 size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold tracking-tight">
                  VKU 3D Digital Twin
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  SynapseDX SDK Live
                </span>
              </div>
              <p className={`text-[11px] font-mono ${mutedText}`}>
                {data
                  ? `${data.sdk.orgSlug} · ${data.dataset.slug} · ${assets.length} tài sản`
                  : 'Đang đồng bộ @synapsedx/capabilities...'}
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className={`pointer-events-auto flex shrink-0 items-center gap-1.5 rounded-2xl border p-1.5 ${panelGlass}`}>
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'daylight' ? 'cyber' : 'daylight'))}
              title="Đổi chế độ Ngày / Đêm"
              className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold hover:bg-indigo-500/10"
            >
              {theme === 'daylight' ? <Moon size={14} /> : <Sun size={14} />}
              {theme === 'daylight' ? 'Night Twin' : 'Daylight'}
            </button>
            <button
              type="button"
              onClick={() => setShowLabels((v) => !v)}
              title="Bật/tắt nhãn tòa nhà"
              className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold hover:bg-indigo-500/10"
            >
              <Tag size={14} /> Nhãn
            </button>
            <button
              type="button"
              onClick={() => setPhotoMode(true)}
              title="Ẩn HUD để chụp ảnh 3D"
              className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold hover:bg-indigo-500/10"
            >
              <Camera size={14} /> Chụp ảnh
            </button>
            <button
              type="button"
              onClick={() => void loadBootstrap()}
              title="Đồng bộ lại từ SynapseDX"
              className="rounded-xl p-1.5 hover:bg-indigo-500/10"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
            <button
              type="button"
              onClick={() => setAddOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              <Plus size={14} /> Thêm tài sản
            </button>
          </div>
        </header>
      ) : null}

      {/* Bottom Camera Presets Dock */}
      {!photoMode ? (
        <div className={`fixed bottom-3 left-1/2 z-20 hidden -translate-x-1/2 lg:flex items-center gap-1 rounded-2xl border p-1 ${panelGlass}`}>
          {CAMERA_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPreset({ ...p })}
              className={`rounded-xl px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
                preset.id === p.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : `${mutedText} hover:bg-indigo-500/10`
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      ) : null}

      {/* Left Sidebar: Campus Telemetry KPI + Asset Registry */}
      {!photoMode ? (
        <aside className={`fixed bottom-3 left-3 top-[74px] z-20 flex w-[330px] flex-col rounded-2xl border p-3.5 ${panelGlass}`}>
          {/* 4 KPI Cards */}
          <div className="grid grid-cols-2 gap-2">
            <div className={`rounded-xl border p-2.5 ${subCard}`}>
              <p className={`text-[10px] font-semibold uppercase tracking-wider ${mutedText}`}>Tổng tài sản</p>
              <p className="mt-0.5 text-lg font-bold tabular-nums">{stats.total}</p>
            </div>
            <div className={`rounded-xl border p-2.5 ${subCard}`}>
              <p className={`text-[10px] font-semibold uppercase tracking-wider ${mutedText}`}>Giá trị CSVC</p>
              <p className="mt-0.5 text-lg font-bold tabular-nums text-indigo-500">{formatBillionVnd(stats.totalValue)}</p>
            </div>
            <div className={`rounded-xl border p-2.5 ${subCard}`}>
              <p className={`text-[10px] font-semibold uppercase tracking-wider ${mutedText}`}>Hoạt động</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-base font-bold tabular-nums text-emerald-500">
                <CheckCircle2 size={15} /> {stats.operational}
              </p>
            </div>
            <div className={`rounded-xl border p-2.5 ${subCard}`}>
              <p className={`text-[10px] font-semibold uppercase tracking-wider ${mutedText}`}>Tải điện Campus</p>
              <p className="mt-0.5 flex items-center gap-1 text-base font-bold tabular-nums text-cyan-500">
                <Zap size={15} /> {stats.powerTotal.toFixed(0)} kW
              </p>
            </div>
          </div>

          {/* Zone Filters */}
          <div className="mt-3 flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setZoneFilter('all')}
              className={`rounded-lg px-2 py-1 text-[11px] font-semibold ${
                zoneFilter === 'all' ? 'bg-indigo-600 text-white' : `${subCard} border`
              }`}
            >
              Tất cả ({assets.length})
            </button>
            {(Object.keys(ZONE_META) as ZoneId[]).map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZoneFilter((prev) => (prev === z ? 'all' : z))}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold ${
                  zoneFilter === z ? 'border-indigo-500 bg-indigo-500/20 text-indigo-400' : subCard
                }`}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: ZONE_META[z].color }} />
                {ZONE_META[z].label.split(' · ')[0]}
              </button>
            ))}
          </div>

          {/* Search & Status Pills */}
          <div className="mt-2.5 space-y-2">
            <div className="relative">
              <Search size={13} className={`absolute left-2.5 top-2.5 ${mutedText}`} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm mã tài sản, tòa nhà, đơn vị…"
                className={`w-full rounded-xl border py-1.5 pl-8 pr-3 text-xs outline-none focus:border-indigo-500 ${subCard}`}
              />
            </div>
            <div className="flex gap-1 text-[11px]">
              {(['all', 'operational', 'maintenance', 'warning'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`flex-1 rounded-lg py-1 font-semibold ${
                    statusFilter === st ? 'bg-slate-700 text-white' : `${mutedText} hover:bg-slate-500/10`
                  }`}
                >
                  {st === 'all' ? 'Tất cả' : STATUS_BADGE[st].label}
                </button>
              ))}
            </div>
          </div>

          {/* Error Banner */}
          {error ? (
            <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-2.5 py-1.5 text-[11px] text-rose-400">
              <span className="truncate">{error}</span>
              <button type="button" onClick={() => setError(null)}>
                <X size={12} />
              </button>
            </div>
          ) : null}

          {/* Asset List */}
          <div className="twin-scroll mt-2.5 flex-1 space-y-1.5 overflow-y-auto pr-1">
            {loading && assets.length === 0 ? (
              <div className="flex h-36 flex-col items-center justify-center gap-2 text-xs">
                <Loader2 size={20} className="animate-spin text-indigo-500" />
                <span className={mutedText}>Đang tải dataset từ SynapseDX...</span>
              </div>
            ) : (
              filteredAssets.map((asset) => {
                const active = selectedAssetId === asset.id;
                const badge = STATUS_BADGE[asset.status];
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => handleSelectAsset(asset.id)}
                    className={`w-full rounded-xl border p-2.5 text-left transition ${
                      active
                        ? 'border-indigo-500 bg-indigo-500/12 ring-1 ring-indigo-500/40'
                        : `${subCard} hover:border-indigo-400/60`
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold text-indigo-400">
                        {asset.asset_code}
                      </span>
                      <span className={`rounded-full border px-1.5 py-0.5 text-[10px] font-semibold ${badge.cls}`}>
                        {badge.label}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs font-semibold">{asset.name}</p>
                    <div className={`mt-1 flex items-center justify-between text-[10px] ${mutedText}`}>
                      <span>{asset.floor}</span>
                      <span>{(asset.value_vnd / 1_000_000_000).toFixed(2)} tỷ · {asset.telemetry.powerKw} kW</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>
      ) : null}

      {/* Right Inspector Drawer */}
      {!photoMode && (selectedAsset || selectedBuilding) ? (
        <aside className={`fixed bottom-3 right-3 top-[74px] z-20 flex w-[335px] flex-col rounded-2xl border p-3.5 ${panelGlass}`}>
          <div className="flex items-center justify-between gap-2 border-b border-slate-500/20 pb-2.5">
            <div className="flex gap-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setInspectorTab('details')}
                className={`rounded-lg px-2.5 py-1 ${
                  inspectorTab === 'details' ? 'bg-indigo-600 text-white' : mutedText
                }`}
              >
                Chi tiết tài sản
              </button>
              <button
                type="button"
                onClick={() => setInspectorTab('events')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 ${
                  inspectorTab === 'events' ? 'bg-indigo-600 text-white' : mutedText
                }`}
              >
                <Database size={12} /> SDK Events ({data?.events.length ?? 0})
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedAssetId(null);
                setSelectedBuildingId(null);
              }}
              className={`rounded-lg p-1 ${mutedText} hover:bg-slate-500/15`}
            >
              <EyeOff size={14} />
            </button>
          </div>

          {inspectorTab === 'events' ? (
            <div className="twin-scroll mt-3 flex-1 space-y-2 overflow-y-auto pr-1 text-xs">
              <div className={`rounded-xl border p-2.5 ${subCard}`}>
                <p className="font-semibold text-indigo-400">@synapsedx/capabilities</p>
                <p className={`mt-0.5 font-mono text-[10px] ${mutedText}`}>
                  org: {data?.sdk.orgSlug} · {data?.sdk.adminEmail}
                </p>
                <p className={`mt-0.5 font-mono text-[10px] ${mutedText}`}>
                  datasetId: {data?.dataset.id}
                </p>
              </div>
              {(data?.events ?? []).length === 0 ? (
                <p className={`p-3 text-center ${mutedText}`}>
                  Chưa có capability events mới. Thử cập nhật trạng thái hoặc thêm tài sản.
                </p>
              ) : (
                (data?.events ?? []).map((ev, idx) => (
                  <div key={ev.id || idx} className={`rounded-xl border p-2.5 ${subCard}`}>
                    <p className="font-mono text-[11px] font-semibold text-emerald-400">
                      {ev.type || 'capability.event'}
                    </p>
                    <p className={`mt-0.5 font-mono text-[10px] ${mutedText}`}>
                      {ev.occurredAt || ev.id || 'v1'}
                    </p>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="twin-scroll mt-3 flex-1 space-y-3 overflow-y-auto pr-1 text-xs">
              {selectedBuilding ? (
                <div className={`rounded-xl border p-3 ${subCard}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold text-indigo-400">
                      {selectedBuilding.code}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold text-white"
                      style={{ backgroundColor: ZONE_META[selectedBuilding.zone].color }}
                    >
                      {ZONE_META[selectedBuilding.zone].label}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-bold">{selectedBuilding.name}</p>
                  <p className={`mt-1 leading-4 text-[11px] ${mutedText}`}>
                    {selectedBuilding.description}
                  </p>
                </div>
              ) : null}

              {selectedAsset ? (
                <>
                  <div className={`rounded-xl border p-3 ${subCard}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold text-cyan-400">
                        {selectedAsset.asset_code}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                          STATUS_BADGE[selectedAsset.status].cls
                        }`}
                      >
                        {STATUS_BADGE[selectedAsset.status].label}
                      </span>
                    </div>
                    <h2 className="mt-1.5 text-sm font-bold leading-snug">{selectedAsset.name}</h2>
                    <p className={`mt-1 text-[11px] ${mutedText}`}>
                      {CATEGORY_LABELS[selectedAsset.category]} · {selectedAsset.floor}
                    </p>

                    {/* Telemetry Row */}
                    <div className="mt-3 grid grid-cols-3 gap-1.5 text-center">
                      <div className="rounded-lg border border-slate-500/20 bg-slate-500/5 p-2">
                        <Zap size={13} className="mx-auto text-amber-400" />
                        <p className="mt-1 font-mono text-xs font-bold">
                          {selectedAsset.telemetry.powerKw} kW
                        </p>
                        <p className={`text-[10px] ${mutedText}`}>Công suất</p>
                      </div>
                      <div className="rounded-lg border border-slate-500/20 bg-slate-500/5 p-2">
                        <Thermometer size={13} className="mx-auto text-rose-400" />
                        <p className="mt-1 font-mono text-xs font-bold">
                          {selectedAsset.telemetry.tempC}°C
                        </p>
                        <p className={`text-[10px] ${mutedText}`}>Nhiệt độ</p>
                      </div>
                      <div className="rounded-lg border border-slate-500/20 bg-slate-500/5 p-2">
                        <Activity size={13} className="mx-auto text-emerald-400" />
                        <p className="mt-1 font-mono text-xs font-bold">
                          {selectedAsset.telemetry.uptimePct}%
                        </p>
                        <p className={`text-[10px] ${mutedText}`}>Uptime</p>
                      </div>
                    </div>

                    <dl className="mt-3 space-y-1.5 border-t border-slate-500/20 pt-2.5 text-[11px]">
                      <div className="flex justify-between gap-2">
                        <dt className={mutedText}>Giá trị đầu tư</dt>
                        <dd className="font-mono font-semibold">
                          {selectedAsset.value_vnd.toLocaleString('vi-VN')} ₫
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className={mutedText}>Đơn vị quản lý</dt>
                        <dd className="text-right font-medium">{selectedAsset.manager}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className={mutedText}>Tọa độ VKU</dt>
                        <dd className="font-mono text-[10px]">
                          {selectedAsset.geometry.coordinates[1]}, {selectedAsset.geometry.coordinates[0]}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className={mutedText}>SynapseDX Record</dt>
                        <dd className="font-mono text-[10px] text-indigo-400">
                          {selectedAsset.id} · v{selectedAsset.version}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Quick SDK Write Actions */}
                  <div className={`rounded-xl border p-3 ${subCard}`}>
                    <p className={`mb-2 flex items-center gap-1.5 text-[11px] font-semibold ${mutedText}`}>
                      <Cpu size={12} /> Cập nhật trạng thái lên SynapseDX
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        disabled={savingId === selectedAsset.id || selectedAsset.status === 'operational'}
                        onClick={() => void handleChangeStatus(selectedAsset, 'operational')}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/15 py-1.5 text-[11px] font-semibold text-emerald-400 hover:bg-emerald-500/25 disabled:opacity-40"
                      >
                        <CheckCircle2 size={12} /> Ổn định
                      </button>
                      <button
                        type="button"
                        disabled={savingId === selectedAsset.id || selectedAsset.status === 'maintenance'}
                        onClick={() => void handleChangeStatus(selectedAsset, 'maintenance')}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/15 py-1.5 text-[11px] font-semibold text-amber-400 hover:bg-amber-500/25 disabled:opacity-40"
                      >
                        <Wrench size={12} /> Bảo trì
                      </button>
                      <button
                        type="button"
                        disabled={savingId === selectedAsset.id || selectedAsset.status === 'warning'}
                        onClick={() => void handleChangeStatus(selectedAsset, 'warning')}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-rose-500/40 bg-rose-500/15 py-1.5 text-[11px] font-semibold text-rose-400 hover:bg-rose-500/25 disabled:opacity-40"
                      >
                        <AlertTriangle size={12} /> Cảnh báo
                      </button>
                    </div>
                    <button
                      type="button"
                      disabled={savingId === selectedAsset.id}
                      onClick={() => void handleDeleteAsset(selectedAsset)}
                      className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-500/30 py-1.5 text-[11px] font-semibold text-rose-400 hover:bg-rose-500/10 disabled:opacity-40"
                    >
                      <Trash2 size={12} /> Xóa bản ghi khỏi SynapseDX
                    </button>
                  </div>
                </>
              ) : null}
            </div>
          )}
        </aside>
      ) : null}

      {/* Add Asset Modal */}
      {addOpen ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className={`w-full max-w-md rounded-2xl border p-5 ${panelGlass}`}>
            <div className="flex items-center justify-between border-b border-slate-500/20 pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">
                  @synapsedx/capabilities · records.create
                </p>
                <h2 className="text-base font-bold">Thêm tài sản VKU mới</h2>
              </div>
              <button type="button" onClick={() => setAddOpen(false)} className="rounded-lg p-1 hover:bg-slate-500/15">
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleCreateAsset} className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1 font-semibold">
                  <span>Mã tài sản</span>
                  <input
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                    placeholder="VKU-AST-021"
                    className={`w-full rounded-xl border px-3 py-2 font-mono ${subCard}`}
                  />
                </label>
                <label className="block space-y-1 font-semibold">
                  <span>Giá trị (triệu VNĐ)</span>
                  <input
                    type="number"
                    min={1}
                    value={newValueM}
                    onChange={(e) => setNewValueM(e.target.value)}
                    className={`w-full rounded-xl border px-3 py-2 ${subCard}`}
                  />
                </label>
              </div>
              <label className="block space-y-1 font-semibold">
                <span>Tên tài sản / Thiết bị *</span>
                <input
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="vd: Hệ thống Camera AI Cổng chính Khu H"
                  className={`w-full rounded-xl border px-3 py-2 ${subCard}`}
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1 font-semibold">
                  <span>Tòa nhà / Vị trí</span>
                  <select
                    value={newBuildingId}
                    onChange={(e) => setNewBuildingId(e.target.value)}
                    className={`w-full rounded-xl border px-3 py-2 ${subCard}`}
                  >
                    {VKU_BUILDINGS.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.shortLabel}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1 font-semibold">
                  <span>Nhóm tài sản</span>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as AssetCategory)}
                    className={`w-full rounded-xl border px-3 py-2 ${subCard}`}
                  >
                    {(Object.keys(CATEGORY_LABELS) as AssetCategory[]).map((c) => (
                      <option key={c} value={c}>
                        {CATEGORY_LABELS[c]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1 font-semibold">
                  <span>Tầng / Khu vực</span>
                  <input
                    value={newFloor}
                    onChange={(e) => setNewFloor(e.target.value)}
                    className={`w-full rounded-xl border px-3 py-2 ${subCard}`}
                  />
                </label>
                <label className="block space-y-1 font-semibold">
                  <span>Đơn vị quản lý</span>
                  <input
                    value={newManager}
                    onChange={(e) => setNewManager(e.target.value)}
                    className={`w-full rounded-xl border px-3 py-2 ${subCard}`}
                  />
                </label>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddOpen(false)}
                  className={`rounded-xl border px-4 py-2 font-semibold ${subCard}`}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={creating || !newName.trim()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  {creating ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
                  Lưu vào SynapseDX
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
