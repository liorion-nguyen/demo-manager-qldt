export type KpiStatus = {
  label: string;
  value: number;
  color: string;
};

export type SummaryKpi = {
  id: string;
  title: string;
  total: number;
  statuses: KpiStatus[];
  suffix?: string;
};

export const summaryKpis: SummaryKpi[] = [
  {
    id: "totalProjects",
    title: "Tổng số đề tài",
    total: 364,
    suffix: "đề tài",
    statuses: [
      { label: "Đã hoàn thành", value: 353, color: "#22c55e" },
      { label: "Chưa hoàn thành", value: 11, color: "#f97316" },
    ],
  },
  {
    id: "nationalProjects",
    title: "Đề tài cấp nhà nước",
    total: 1,
    suffix: "đề tài",
    statuses: [{ label: "Đã hoàn thành", value: 1, color: "#22c55e" }],
  },
  {
    id: "ministerialProjects",
    title: "Đề tài cấp bộ",
    total: 149,
    suffix: "đề tài",
    statuses: [
      { label: "Đã hoàn thành", value: 138, color: "#22c55e" },
      { label: "Chưa hoàn thành", value: 11, color: "#f97316" },
    ],
  },
  {
    id: "institutionProjects",
    title: "Đề tài cấp cơ sở",
    total: 214,
    suffix: "đề tài",
    statuses: [{ label: "Đã hoàn thành", value: 214, color: "#22c55e" }],
  },
];

export type YearlyBreakdown = {
  year: number;
  national: number;
  ministerial: number;
  institutional: number;
};

export const yearlyData: YearlyBreakdown[] = [
  { year: 2012, national: 2, ministerial: 9, institutional: 13 },
  { year: 2013, national: 3, ministerial: 10, institutional: 19 },
  { year: 2014, national: 4, ministerial: 18, institutional: 19 },
  { year: 2015, national: 6, ministerial: 18, institutional: 19 },
  { year: 2016, national: 8, ministerial: 21, institutional: 19 },
  { year: 2017, national: 9, ministerial: 26, institutional: 19 },
  { year: 2018, national: 12, ministerial: 33, institutional: 18 },
  { year: 2019, national: 14, ministerial: 49, institutional: 23 },
  { year: 2020, national: 15, ministerial: 42, institutional: 31 },
  { year: 2021, national: 19, ministerial: 44, institutional: 26 },
  { year: 2022, national: 17, ministerial: 30, institutional: 24 },
  { year: 2023, national: 21, ministerial: 18, institutional: 19 },
  { year: 2024, national: 17, ministerial: 17, institutional: 21 },
];

export type FieldBreakdown = {
  field: string;
  national: number;
  ministerial: number;
  institutional: number;
};

export const fieldData: FieldBreakdown[] = [
  {
    field: "Nghiên cứu khoa học tự nhiên",
    national: 32,
    ministerial: 20,
    institutional: 52,
  },
  {
    field: "Dạy và học",
    national: 18,
    ministerial: 5,
    institutional: 23,
  },
  {
    field: "Doanh nghiệp nhà nước",
    national: 10,
    ministerial: 7,
    institutional: 17,
  },
  {
    field: "Tài chính ngân hàng",
    national: 15,
    ministerial: 1,
    institutional: 16,
  },
  {
    field: "An ninh quốc phòng",
    national: 9,
    ministerial: 10,
    institutional: 27,
  },
  {
    field: "Khoa học công nghệ môi trường",
    national: 14,
    ministerial: 13,
    institutional: 26,
  },
  {
    field: "Nghiên cứu cơ bản",
    national: 16,
    ministerial: 18,
    institutional: 43,
  },
  {
    field: "Phương pháp chuyên môn nghiên cứu",
    national: 35,
    ministerial: 43,
    institutional: 78,
  },
  {
    field: "Thanh tra, kiểm soát chất lượng kiến thức",
    national: 7,
    ministerial: 5,
    institutional: 12,
  },
  {
    field: "Công nghệ thông tin",
    national: 18,
    ministerial: 8,
    institutional: 26,
  },
  {
    field: "Đào tạo bồi dưỡng",
    national: 6,
    ministerial: 7,
    institutional: 13,
  },
  {
    field: "Hoạch định, điều hành chính sách viện...",
    national: 6,
    ministerial: 6,
    institutional: 23,
  },
  {
    field: "Khác",
    national: 17,
    ministerial: 6,
    institutional: 23,
  },
];

export type ProgressSlice = {
  label: string;
  value: number;
  color: string;
};

export const progressSlices: ProgressSlice[] = [
  { label: "Giáo sư/Phó giáo sư", value: 56.54, color: "#166534" },
  { label: "Tiến sĩ", value: 33.03, color: "#22c55e" },
  { label: "Thạc sĩ", value: 8.03, color: "#65a30d" },
  { label: "Kỹ sư/Cử nhân", value: 1.11, color: "#bbf7d0" },
  { label: "Khác", value: 1.29, color: "#86efac" },
];

export type RankingSlice = {
  label: string;
  value: number;
  color: string;
};

export const rankingSlices: RankingSlice[] = [
  { label: "Xuất sắc", value: 17.03, color: "#166534" },
  { label: "Khá", value: 9.62, color: "#22c55e" },
  { label: "Đạt", value: 3.3, color: "#65a30d" },
  { label: "Chưa nghiệm thu", value: 70.05, color: "#bbf7d0" },
];

export type UnitBreakdown = {
  unit: string;
  national: number;
  ministerial: number;
  institutional: number;
};

export const unitData: UnitBreakdown[] = [
  { unit: "KTNN", national: 1, ministerial: 0, institutional: 0 },
  { unit: "VP KTNN", national: 6, ministerial: 5, institutional: 0 },
  { unit: "VTCCB", national: 5, ministerial: 5, institutional: 0 },
  { unit: "VTH", national: 7, ministerial: 10, institutional: 0 },
  { unit: "VCĐ&KSCL KT", national: 12, ministerial: 9, institutional: 0 },
  { unit: "VPC", national: 8, ministerial: 10, institutional: 0 },
  { unit: "HTQT", national: 4, ministerial: 5, institutional: 0 },
  { unit: "TT KTNN", national: 5, ministerial: 6, institutional: 0 },
  { unit: "VP Đảng ủy", national: 2, ministerial: 3, institutional: 0 },
  { unit: "KTNN CN Ia", national: 3, ministerial: 4, institutional: 0 },
  { unit: "KTNN CN Ib", national: 3, ministerial: 4, institutional: 0 },
  { unit: "KTNN CN II", national: 13, ministerial: 4, institutional: 0 },
  { unit: "KTNN CN III", national: 5, ministerial: 4, institutional: 0 },
  { unit: "KTNN CN IV", national: 7, ministerial: 3, institutional: 0 },
  { unit: "KTNN CN V", national: 10, ministerial: 7, institutional: 0 },
  { unit: "KTNN CN VI", national: 10, ministerial: 7, institutional: 0 },
  { unit: "KTNN CN VII", national: 19, ministerial: 5, institutional: 0 },
  { unit: "KTNN KV I", national: 11, ministerial: 5, institutional: 0 },
  { unit: "KTNN KV II", national: 7, ministerial: 5, institutional: 0 },
  { unit: "KTNN KV III", national: 9, ministerial: 5, institutional: 0 },
  { unit: "KTNN KV IV", national: 6, ministerial: 3, institutional: 0 },
  { unit: "KTNN KV V", national: 5, ministerial: 3, institutional: 0 },
  { unit: "KTNN KV VI", national: 9, ministerial: 8, institutional: 0 },
  { unit: "KTNN KV VII", national: 7, ministerial: 8, institutional: 0 },
  { unit: "KTNN KV VIII", national: 9, ministerial: 7, institutional: 0 },
  { unit: "KTNN KV IX", national: 11, ministerial: 2, institutional: 0 },
  { unit: "KTNN KV X", national: 2, ministerial: 2, institutional: 0 },
  { unit: "KTNN KV XI", national: 6, ministerial: 3, institutional: 0 },
  { unit: "KTNN KV XII", national: 5, ministerial: 3, institutional: 0 },
  { unit: "KTNN KV XIII", national: 6, ministerial: 2, institutional: 0 },
  { unit: "Cục CNTT", national: 5, ministerial: 6, institutional: 0 },
  { unit: "Báo KT", national: 1, ministerial: 0, institutional: 0 },
  { unit: "Trường ĐTBDNVKT", national: 19, ministerial: 22, institutional: 0 },
  { unit: "Đơn vị khác", national: 5, ministerial: 0, institutional: 1 },
];