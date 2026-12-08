// SPDX-License-Identifier: Apache-2.0
// VKU Campus 3D layout & initial asset seed aligned with the VKU campus map.

export type ZoneId = 'sports' | 'admin-a' | 'academic-b' | 'dorm';
export type AssetStatus = 'operational' | 'maintenance' | 'warning';
export type AssetCategory =
  | 'it-infra'
  | 'hvac-power'
  | 'lab-equipment'
  | 'smart-classroom'
  | 'sports-facility'
  | 'dorm-utility';

export interface VkuBuildingSpec {
  id: string;
  code: string;
  name: string;
  shortLabel: string;
  zone: ZoneId;
  floors: number;
  center: [number, number];
  topY: number;
  description: string;
}

export interface VkuAssetData {
  asset_code: string;
  name: string;
  building_id: string;
  zone: ZoneId;
  category: AssetCategory;
  status: AssetStatus;
  value_vnd: number;
  manager: string;
  floor: string;
  last_inspected: string;
  telemetry: {
    powerKw: number;
    tempC: number;
    uptimePct: number;
  };
  position_3d: [number, number, number];
  geometry: {
    type: 'Point';
    coordinates: [number, number];
  };
}

export interface PersistedVkuAsset extends VkuAssetData {
  id: string;
  version: number;
  createdAt?: string;
  updatedAt?: string;
}

export const ZONE_META: Record<ZoneId, { label: string; color: string }> = {
  sports: { label: 'Khu Thể thao', color: '#10b981' },
  'admin-a': { label: 'Hiệu bộ · Tòa H & Khu A', color: '#6366f1' },
  'academic-b': { label: 'Giảng đường B & Lab', color: '#0ea5e9' },
  dorm: { label: 'KTX Việt - Hàn', color: '#f59e0b' },
};

export const CATEGORY_LABELS: Record<AssetCategory, string> = {
  'it-infra': 'Hạ tầng CNTT & Server',
  'hvac-power': 'Điện năng & Điều hòa',
  'lab-equipment': 'Thiết bị Lab & IoT',
  'smart-classroom': 'Phòng học thông minh',
  'sports-facility': 'Hạ tầng Thể thao',
  'dorm-utility': 'Tiện ích Ký túc xá',
};

export const VKU_BUILDINGS: VkuBuildingSpec[] = [
  {
    id: 'vku-mini-football',
    code: 'SAN-BONG-MINI',
    name: 'Sân Bóng Đá Mini Việt Hàn',
    shortLabel: 'Sân Bóng Mini',
    zone: 'sports',
    floors: 1,
    center: [-34, -81],
    topY: 2.2,
    description: 'Cụm sân cỏ nhân tạo & hệ thống chiếu sáng thông minh phía Tây Bắc.',
  },
  {
    id: 'vku-tennis',
    code: 'SAN-TENNIS',
    name: 'Sân Tennis Việt Hàn',
    shortLabel: 'Sân Tennis',
    zone: 'sports',
    floors: 1,
    center: [-34, -56],
    topY: 2.2,
    description: 'Sân tennis tiêu chuẩn với hệ thống đèn pha LED & kiểm soát ra vào.',
  },
  {
    id: 'vku-athletic-field',
    code: 'SAN-VD',
    name: 'Sân Vận Động & Đường Chạy (Athletic Field)',
    shortLabel: 'Athletic Field',
    zone: 'sports',
    floors: 1,
    center: [0, -68],
    topY: 4.5,
    description: 'Sân vận động trung tâm đường chạy Tartan 8 làn và trụ đèn cao áp.',
  },
  {
    id: 'vku-office-k',
    code: 'KHU-K',
    name: 'Khu Hiệu Bộ & Văn Phòng (Khu K)',
    shortLabel: 'Khu K · VP',
    zone: 'admin-a',
    floors: 4,
    center: [-33, -29],
    topY: 9.5,
    description: 'Khối văn phòng hành chính, phòng họp điều hành và tiếp nhận sinh viên.',
  },
  {
    id: 'vku-hall-h',
    code: 'TOA-H',
    name: 'Tòa Trung Tâm Hình Chữ H (Hội trường & ĐH CNTT)',
    shortLabel: 'Tòa H · Trung tâm',
    zone: 'admin-a',
    floors: 5,
    center: [-2, -26],
    topY: 11.5,
    description: 'Công trình biểu tượng chữ H: Hội trường lớn, Phòng Truyền thống & Điều hành.',
  },
  {
    id: 'vku-building-a',
    code: 'KHU-A',
    name: 'Giảng Đường Khu A (ĐH CNTT & TT Việt-Hàn)',
    shortLabel: 'Giảng đường Khu A',
    zone: 'admin-a',
    floors: 5,
    center: [28, -28],
    topY: 11.5,
    description: 'Ba dãy giảng đường Khu A phục vụ đào tạo CNTT, AI và Truyền thông.',
  },
  {
    id: 'vku-service',
    code: 'DICH-VU',
    name: 'Khu Dịch Vụ & Căng Tin',
    shortLabel: 'Khu Dịch vụ',
    zone: 'academic-b',
    floors: 2,
    center: [-33, -1],
    topY: 5.5,
    description: 'Không gian dịch vụ sinh viên, thư quán và trạm nạp năng lượng mặt trời.',
  },
  {
    id: 'vku-lab-cd',
    code: 'LAB-CD',
    name: 'Khu Thực Hành & Phòng Lab (Khu C/D)',
    shortLabel: 'Khu Lab C/D',
    zone: 'academic-b',
    floors: 4,
    center: [-34, 24],
    topY: 9.5,
    description: 'Tổ hợp phòng lab AI, IoT, Vi mạch bán dẫn & hệ thống điều hòa chính xác.',
  },
  {
    id: 'vku-building-b',
    code: 'KHU-B',
    name: 'Giảng Đường B - Khu K',
    shortLabel: 'Giảng đường B',
    zone: 'academic-b',
    floors: 4,
    center: [16, 19],
    topY: 9.8,
    description: 'Cụm giảng đường liên thông 2 dãy cánh dài trung tâm khuôn viên.',
  },
  {
    id: 'vku-building-b3',
    code: 'HOC-LIEU-B3',
    name: 'Trung Tâm Học Liệu & Data Center (B3)',
    shortLabel: 'Học liệu & DC',
    zone: 'academic-b',
    floors: 4,
    center: [30, 35],
    topY: 9.2,
    description: 'Trung tâm dữ liệu VKU, tủ rack lõi & hệ thống lưu trữ học liệu số.',
  },
  {
    id: 'vku-ktx',
    code: 'KTX-VKU',
    name: 'Cụm Ký Túc Xá Việt - Hàn | VKU',
    shortLabel: 'KTX Việt - Hàn',
    zone: 'dorm',
    floors: 5,
    center: [-16, 72],
    topY: 10.5,
    description: 'Bốn khối nhà KTX sinh viên với hệ thống điện, nước nóng NLMT & Wi-Fi 6.',
  },
];

// Origin: VKU Campus Da Nang (470 Tran Dai Nghia) ~ [108.2524, 15.9753]
function toVkuLngLat(x: number, z: number): [number, number] {
  const baseLng = 108.2524;
  const baseLat = 15.9753;
  return [
    Number((baseLng + x * 0.000018).toFixed(6)),
    Number((baseLat - z * 0.000018).toFixed(6)),
  ];
}

function makeAsset(
  asset_code: string,
  name: string,
  building_id: string,
  category: AssetCategory,
  status: AssetStatus,
  value_vnd: number,
  manager: string,
  floor: string,
  last_inspected: string,
  telemetry: { powerKw: number; tempC: number; uptimePct: number },
  offset3d: [number, number, number] = [0, 0, 0],
): VkuAssetData {
  const building = VKU_BUILDINGS.find((b) => b.id === building_id) ?? VKU_BUILDINGS[0];
  const px = Number((building.center[0] + offset3d[0]).toFixed(2));
  const py = Number((building.topY + 3.2 + offset3d[1]).toFixed(2));
  const pz = Number((building.center[1] + offset3d[2]).toFixed(2));
  return {
    asset_code,
    name,
    building_id: building.id,
    zone: building.zone,
    category,
    status,
    value_vnd,
    manager,
    floor,
    last_inspected,
    telemetry,
    position_3d: [px, py, pz],
    geometry: {
      type: 'Point',
      coordinates: toVkuLngLat(px, pz),
    },
  };
}

export const VKU_INITIAL_ASSETS: VkuAssetData[] = [
  makeAsset(
    'VKU-AST-001',
    'Cụm đèn pha LED Sân bóng Mini 24kW',
    'vku-mini-football',
    'sports-facility',
    'operational',
    420_000_000,
    'Ban Quản trị Cơ sở Vật chất',
    'Ngoài trời',
    '2026-12-01',
    { powerKw: 18.4, tempC: 31.2, uptimePct: 99.6 },
    [-2, 0, 0],
  ),
  makeAsset(
    'VKU-AST-002',
    'Cảm biến kiểm soát vé & Đèn sân Tennis',
    'vku-tennis',
    'sports-facility',
    'operational',
    265_000_000,
    'Trung tâm Thể chất VKU',
    'Ngoài trời',
    '2026-11-28',
    { powerKw: 9.2, tempC: 29.8, uptimePct: 99.1 },
    [2, 0, 1],
  ),
  makeAsset(
    'VKU-AST-003',
    'Trạm đèn cao áp & Bảng điểm điện tử SVĐ',
    'vku-athletic-field',
    'sports-facility',
    'operational',
    1_450_000_000,
    'Ban Quản trị Cơ sở Vật chất',
    'Khán đài chính',
    '2026-12-03',
    { powerKw: 36.5, tempC: 30.4, uptimePct: 99.8 },
    [0, 1, -2],
  ),
  makeAsset(
    'VKU-AST-004',
    'Cổng từ & Barrier nhận diện biển số Khu K',
    'vku-office-k',
    'it-infra',
    'operational',
    580_000_000,
    'Phòng Hành chính Tổng hợp',
    'Tầng 1',
    '2026-12-02',
    { powerKw: 4.1, tempC: 27.6, uptimePct: 99.9 },
    [-3, 0, -4],
  ),
  makeAsset(
    'VKU-AST-005',
    'Hệ thống Chiller trung tâm Khu Hiệu Bộ',
    'vku-office-k',
    'hvac-power',
    'maintenance',
    1_920_000_000,
    'Tổ Cơ điện Lạnh VKU',
    'Tầng mái',
    '2026-12-04',
    { powerKw: 42.0, tempC: 38.5, uptimePct: 94.2 },
    [3, 0.5, 4],
  ),
  makeAsset(
    'VKU-AST-006',
    'Hệ thống Màn hình LED P2.5 & Âm thanh Hội trường H',
    'vku-hall-h',
    'smart-classroom',
    'operational',
    2_680_000_000,
    'Trung tâm Truyền thông & Sự kiện',
    'Tầng 2 · Hội trường',
    '2026-12-03',
    { powerKw: 22.8, tempC: 25.1, uptimePct: 99.7 },
    [-5, 0.5, -2],
  ),
  makeAsset(
    'VKU-AST-007',
    'Trạm điện mặt trời áp mái Tòa H (120 kWp)',
    'vku-hall-h',
    'hvac-power',
    'operational',
    1_750_000_000,
    'Ban Quản trị Cơ sở Vật chất',
    'Tầng mái Tòa H',
    '2026-12-04',
    { powerKw: 84.3, tempC: 33.0, uptimePct: 99.5 },
    [6, 1.2, 2],
  ),
  makeAsset(
    'VKU-AST-008',
    'Cụm 18 Phòng học thông minh & Camera AI Khu A1',
    'vku-building-a',
    'smart-classroom',
    'operational',
    3_420_000_000,
    'Khoa Khoa học Máy tính',
    'Tầng 2-4 · A1',
    '2026-12-01',
    { powerKw: 29.4, tempC: 24.8, uptimePct: 99.9 },
    [-6, 0, -7],
  ),
  makeAsset(
    'VKU-AST-009',
    'Tủ phân phối điện thông minh & UPS Khu A3',
    'vku-building-a',
    'hvac-power',
    'warning',
    980_000_000,
    'Tổ Cơ điện Lạnh VKU',
    'Tầng 1 · A3',
    '2026-12-04',
    { powerKw: 54.6, tempC: 44.1, uptimePct: 96.4 },
    [6, 0, 7],
  ),
  makeAsset(
    'VKU-AST-010',
    'Hệ thống Access Point Wi-Fi 6 Dense · Khu A2',
    'vku-building-a',
    'it-infra',
    'operational',
    760_000_000,
    'Trung tâm Hạ tầng CNTT',
    'Toàn bộ 5 tầng',
    '2026-11-30',
    { powerKw: 6.8, tempC: 28.4, uptimePct: 99.95 },
    [0, 0.5, 0],
  ),
  makeAsset(
    'VKU-AST-011',
    'Cụm POS & Bơm tăng áp nước sạch Khu Dịch vụ',
    'vku-service',
    'dorm-utility',
    'operational',
    310_000_000,
    'Trung tâm Phục vụ Sinh viên',
    'Tầng 1',
    '2026-11-29',
    { powerKw: 7.5, tempC: 29.0, uptimePct: 98.9 },
    [0, 0, 0],
  ),
  makeAsset(
    'VKU-AST-012',
    'Phòng Lab Vi mạch Bán dẫn & FPGA CleanBench',
    'vku-lab-cd',
    'lab-equipment',
    'operational',
    6_850_000_000,
    'Viện eSTI & Khoa KTMT',
    'Tầng 3 · Khu C',
    '2026-12-04',
    { powerKw: 31.2, tempC: 21.4, uptimePct: 99.8 },
    [-1, 0.5, -7],
  ),
  makeAsset(
    'VKU-AST-013',
    'Cluster GPU AI Training Node (4× A100) · Lab AI',
    'vku-lab-cd',
    'lab-equipment',
    'operational',
    4_500_000_000,
    'VKU AI & Robotics Lab',
    'Tầng 2 · Khu D',
    '2026-12-04',
    { powerKw: 38.9, tempC: 35.2, uptimePct: 99.6 },
    [2, 0, 7],
  ),
  makeAsset(
    'VKU-AST-014',
    'Hệ thống Cảm biến Quan trắc IoT & PCCC Khu Lab',
    'vku-lab-cd',
    'hvac-power',
    'maintenance',
    640_000_000,
    'Tổ An toàn & Kỹ thuật',
    'Tầng 1-4',
    '2026-12-03',
    { powerKw: 3.4, tempC: 27.1, uptimePct: 95.8 },
    [-3, 0, 1],
  ),
  makeAsset(
    'VKU-AST-015',
    'Bảng tương tác thông minh 86" (24 phòng) · Nhà B1',
    'vku-building-b',
    'smart-classroom',
    'operational',
    3_120_000_000,
    'Phòng Đào tạo & Công tác SV',
    'Tầng 1-4 · B1',
    '2026-12-02',
    { powerKw: 24.0, tempC: 25.5, uptimePct: 99.4 },
    [-12, 0.4, -5],
  ),
  makeAsset(
    'VKU-AST-016',
    'Máy biến áp & Trạm ATS Dự phòng Giảng đường B',
    'vku-building-b',
    'hvac-power',
    'operational',
    2_150_000_000,
    'Tổ Cơ điện Lạnh VKU',
    'Trạm kỹ thuật B2',
    '2026-12-01',
    { powerKw: 68.4, tempC: 36.1, uptimePct: 99.9 },
    [12, 0.4, 5],
  ),
  makeAsset(
    'VKU-AST-017',
    'Core Switch Cisco Nexus & Tủ Rack Server VKU',
    'vku-building-b3',
    'it-infra',
    'operational',
    5_400_000_000,
    'Trung tâm Học liệu & CNTT',
    'Phòng Server · B3',
    '2026-12-04',
    { powerKw: 41.7, tempC: 19.6, uptimePct: 99.99 },
    [-4, 0.6, 0],
  ),
  makeAsset(
    'VKU-AST-018',
    'Cổng mượn trả sách RFID & Kiosk Học liệu số',
    'vku-building-b3',
    'smart-classroom',
    'operational',
    890_000_000,
    'Thư viện Trung tâm VKU',
    'Tầng 1 · B3',
    '2026-11-27',
    { powerKw: 5.1, tempC: 24.3, uptimePct: 99.3 },
    [6, 0, 0],
  ),
  makeAsset(
    'VKU-AST-019',
    'Bồn nước nóng NLMT & Công tơ thông minh KTX K1-K2',
    'vku-ktx',
    'dorm-utility',
    'operational',
    1_340_000_000,
    'Ban Quản lý KTX Việt - Hàn',
    'Tầng mái K1 · K2',
    '2026-12-02',
    { powerKw: 19.8, tempC: 48.2, uptimePct: 99.2 },
    [-6, 0.5, -8],
  ),
  makeAsset(
    'VKU-AST-020',
    'Tủ điện nhánh & Cảm biến khói KTX K3-K4',
    'vku-ktx',
    'dorm-utility',
    'warning',
    920_000_000,
    'Ban Quản lý KTX Việt - Hàn',
    'Tầng 3 · K3-K4',
    '2026-12-04',
    { powerKw: 33.4, tempC: 41.8, uptimePct: 97.1 },
    [8, 0.5, 9],
  ),
];
