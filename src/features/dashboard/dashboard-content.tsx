"use client";

import { Button, Col, Row, Select, Space } from "antd";
import {
  fieldData,
  progressSlices,
  rankingSlices,
  summaryKpis,
  unitData,
  yearlyData,
} from "./data";
import SummaryGrid from "./components/summary-grid";
import ChartCard from "./components/chart-card";
import RankingDonutChart from "./components/ranking-donut-chart";
import StackedColumnChart from "./components/stacked-column-chart";
import ChartLegend from "./components/chart-legend";
import AppHeader from "@/components/layout/app-header";
import {
  ExpandOutlined,
  MoreOutlined,
  HomeOutlined,
  UnorderedListOutlined,
  SafetyCertificateOutlined,
  FilterOutlined,
} from "@ant-design/icons";

const levelLegend = [
  { label: "Cấp nhà nước", color: "#14532d" },
  { label: "Cấp bộ", color: "#2f855a" },
  { label: "Cấp cơ sở", color: "#65a30d" },
];

const DashboardContent = () => {
  const yearlyStackData = yearlyData.map((item) => ({
    label: item.year.toString(),
    stacks: [
      { key: "national", value: item.national, color: "#4bc186" },
      { key: "ministerial", value: item.ministerial, color: "#2f855a" },
      { key: "institutional", value: item.institutional, color: "#65a30d" },
    ],
  }));

  const fieldStackData = fieldData.map((item) => ({
    label: item.field,
    stacks: [
      { key: "national", value: item.national, color: "#4bc186" },
      { key: "ministerial", value: item.ministerial, color: "#2f855a" },
      { key: "institutional", value: item.institutional, color: "#65a30d" },
    ],
  }));

  const unitStackData = unitData.map((item) => ({
    label: item.unit,
    stacks: [
      { key: "national", value: item.national, color: "#4bc186" },
      { key: "ministerial", value: item.ministerial, color: "#2f855a" },
      { key: "institutional", value: item.institutional, color: "#65a30d" },
    ],
  }));

  const navItems = [
    { key: "home", label: "Trang chủ", icon: <HomeOutlined />, active: true, href: "/" },
    {
      key: "list",
      label: "Danh sách",
      icon: <UnorderedListOutlined />,
      active: false,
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
    { key: "year", label: "Năm đề tài", valueLabel: "Tất cả" },
    { key: "level", label: "Cấp đề tài", valueLabel: "Tất cả" },
    { key: "field", label: "Lĩnh vực", valueLabel: "Tất cả" },
    { key: "unit", label: "Đơn vị thực hiện", valueLabel: "Tất cả" },
    { key: "progress", label: "Tiến độ thực hiện", valueLabel: "Tất cả" },
    { key: "ranking", label: "Xếp loại", valueLabel: "Tất cả" },
  ];

  return (
    <div className="min-h-screen bg-slate-100 pb-10">
      <AppHeader
        navItems={navItems}
        extra={
          filterTabs.length ? (
            <div className="flex flex-wrap items-center justify-center gap-4 border-t border-slate-200 px-6 py-3">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                <FilterOutlined className="text-[#387338]" />
                Bộ lọc nhanh
              </div>
              <div className="flex flex-wrap gap-3">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-500 shadow-sm transition hover:border-[#387338]"
                  >
                    {tab.label}
                    <span className="text-[#387338]">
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

        <SummaryGrid data={summaryKpis} />

        <Row gutter={[16, 16]}>
          <Col span={8}>
            <ChartCard
              title="Thống kê đề tài theo xếp loại"
              extra={
                <Space size={12}>
                  <Button icon={<ExpandOutlined />} size="small" />
                </Space>
              }
            >
              <RankingDonutChart data={rankingSlices} />
            </ChartCard>
          </Col>
          <Col span={16}>
            <ChartCard
              title="Thống kê đề tài theo năm"
              extra={
                <Space size={12}>
                  <Select
                    defaultValue="cap-de-tai"
                    options={[
                      { label: "Cấp đề tài", value: "cap-de-tai" },
                      { label: "Lĩnh vực", value: "linh-vuc" },
                      { label: "Xếp loại", value: "xep-loai" },
                    ]}
                    size="small"
                    style={{ width: 140 }}
                  />
                  <Button icon={<ExpandOutlined />} size="small" />
                </Space>
              }
            >
              <div className="flex flex-col gap-6">
                <StackedColumnChart data={yearlyStackData} />
                <ChartLegend items={levelLegend} />
              </div>
            </ChartCard>
          </Col>
          <Col span={16}>
            <ChartCard
              title="Thống kê đề tài theo lĩnh vực"
              extra={
                <Space size={12}>
                  <Select
                    defaultValue="linh-vuc"
                    options={[
                      { label: "Lĩnh vực", value: "linh-vuc" },
                      { label: "Đơn vị", value: "don-vi" },
                      { label: "Đề tài", value: "de-tai" },
                    ]}
                    size="small"
                    style={{ width: 120 }}
                  />
                  <Button icon={<ExpandOutlined />} size="small" />
                </Space>
              }
            >
              <div className="flex flex-col gap-6">
                <StackedColumnChart data={fieldStackData} height={220} rotate={45} />
                <ChartLegend items={levelLegend} />
              </div>
            </ChartCard>
          </Col>
          <Col span={8}>
            <ChartCard
              title="Thống kê đề tài theo trình độ"
              extra={
                <Space size={12}>
                  <Button icon={<ExpandOutlined />} size="small" />
                </Space>
              }
            >
              <RankingDonutChart data={progressSlices} />
            </ChartCard>
          </Col>
          <Col span={24}>
            <ChartCard
              title="Thống kê đề tài theo đơn vị thực hiện"
              extra={
                <Space size={12}>
                  <Select
                    defaultValue="don-vi"
                    options={[
                      { label: "Đơn vị", value: "don-vi" },
                      { label: "Lĩnh vực", value: "linh-vuc" },
                      { label: "Tiến độ", value: "tien-do" },
                    ]}
                    size="small"
                    style={{ width: 120 }}
                  />
                  <Button icon={<ExpandOutlined />} size="small" />
                </Space>
              }
            >
              <div className="flex flex-col gap-6">
                <StackedColumnChart data={unitStackData} height={220} rotate={45} />
                <ChartLegend items={levelLegend} />
              </div>
            </ChartCard>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default DashboardContent;

