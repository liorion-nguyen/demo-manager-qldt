"use client";

import AppHeader from "@/components/layout/app-header";
import BaseTable from "@/components/table/base-table";
import type { TableColumnsType } from "antd";
import { Tag } from "antd";
import { FilterOutlined, UnorderedListOutlined, SafetyCertificateOutlined, HomeOutlined } from "@ant-design/icons";
import { researchRecords, type ResearchRecord } from "./data";
import Link from "next/link";

const columns: TableColumnsType<ResearchRecord> = [
  {
    title: "Tên đề tài",
    dataIndex: "title",
    key: "title",
    width: 420,
    render: (value: ResearchRecord["title"], record: ResearchRecord) => (
      <Link href={`/danhsach/${record.id}`} className="text-sm font-medium text-[#2f855a]! hover:text-[#14532d]! hover:underline! line-clamp-1">{value}</Link>
    ),
  },
  {
    title: "Năm",
    dataIndex: "year",
    key: "year",
    width: 80,
    align: "center",
    render: (year: number) => (
      <span className="text-sm font-semibold text-slate-600">{year}</span>
    ),
  },
  {
    title: "Chủ nhiệm đề tài",
    dataIndex: "owner",
    key: "owner",
    width: 180,
    render: (_value, record: ResearchRecord) => (
      <Link
        href={`/nguoidung/${record.ownerId}`}
        className="flex items-center gap-2 text-sm text-[#2f855a]! hover:text-[#14532d]! hover:underline!"
      >
        <span className="h-2 w-2 rounded-full bg-[#2f855a]" />
        {record.owner}
      </Link>
    ),
  },
  {
    title: "Cấp đề tài",
    dataIndex: "level",
    key: "level",
    width: 160,
    render: (value: ResearchRecord["level"]) => (
      <Tag color="blue" className="rounded-full px-3 py-1 text-xs font-medium text-[#2f855a]! hover:text-[#14532d]!">
        {value}
      </Tag>
    ),
  },
  {
    title: "Xếp loại",
    dataIndex: "classification",
    key: "classification",
    width: 140,
    render: (value: ResearchRecord["classification"]) => {
      const colorMap: Record<typeof value, string> = {
        "Chưa nghiệm thu": "default",
        Khá: "green",
        Đạt: "blue",
        "Xuất sắc": "gold",
      };
      return (
        <Tag color={colorMap[value]} className="rounded-full px-3 py-1 text-xs">
          {value}
        </Tag>
      );
    },
  },
  {
    title: "Tiến độ thực hiện",
    dataIndex: "progress",
    key: "progress",
    width: 200,
    render: (value: ResearchRecord["progress"]) => (
      <span className="text-sm text-slate-600">{value}</span>
    ),
  },
  {
    title: "Lĩnh vực",
    dataIndex: "field",
    key: "field",
    width: 200,
    render: (value: ResearchRecord["field"]) => (
      <span className="text-sm text-slate-600">{value}</span>
    ),
  },
  {
    title: "Đơn vị thực hiện",
    dataIndex: "unit",
    key: "unit",
    width: 260,
    render: (value: string) => (
      <span className="text-sm text-slate-600 line-clamp-1">{value}</span>
    ),
  },
];

const navItems = [
  { key: "home", label: "Trang chủ", icon: <HomeOutlined />, active: false, href: "/" },
  {
    key: "list",
    label: "Danh sách",
    icon: <UnorderedListOutlined />,
    active: true,
    href: "/danhsach",
  },
  {
    key: "plagiarism",
    label: "Kiểm soát đạo văn",
    icon: <SafetyCertificateOutlined />,
    active: false,
    href: "#",
  },
];

const filterTabs = [
  { key: "year", label: "Năm đề tài", valueLabel: "2024" },
  { key: "level", label: "Cấp đề tài", valueLabel: "Tất cả" },
  { key: "classification", label: "Xếp loại", valueLabel: "Tất cả" },
  { key: "progress", label: "Tiến độ", valueLabel: "Tất cả" },
  { key: "field", label: "Lĩnh vực", valueLabel: "Tất cả" },
  { key: "unit", label: "Đơn vị thực hiện", valueLabel: "Tất cả" },
];

const ListPageContent = () => {
  return (
    <div className="min-h-screen bg-slate-100 pb-10">
      <AppHeader
        navItems={navItems}
        extra={
          filterTabs.length ? (
            <div className="flex flex-wrap items-center justify-center gap-4 border-t border-slate-200 px-6 py-3">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                <FilterOutlined className="text-[#2f855a]" />
                Bộ lọc nhanh
              </div>
              <div className="flex flex-wrap gap-3">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-500 shadow-sm transition hover:border-[#2f855a]"
                  >
                    {tab.label}
                    <span className="text-[#2f855a]">
                      {tab.valueLabel ?? "Tất cả"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : null
        }
      />

      <div className="mx-auto flex w-full flex-col gap-6 px-6 pb-8 pt-6">
        <BaseTable<ResearchRecord>
          columns={columns}
          dataSource={researchRecords}
          headerTitle="Danh sách đề tài khoa học"
          pagination={{
            pageSize: 13,
            showSizeChanger: false,
            total: researchRecords.length,
            showTotal: (total, range) =>
              `Hiển thị ${range[0]}-${range[1]} / ${total} đề tài`,
          }}
          rowKey="id"
        />
      </div>
    </div>
  );
};

export default ListPageContent;

