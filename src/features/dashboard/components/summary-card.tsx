/* eslint-disable @next/next/no-img-element */
"use client";

import { Card, Tooltip } from "antd";
import { InfoCircleOutlined } from "@ant-design/icons";
import type { SummaryKpi } from "../data";
import MiniDonut from "./summary-mini-donut";

type SummaryCardProps = {
  kpi: SummaryKpi;
  grandTotal: number;
  isPrimary?: boolean;
};

const formatNumber = (value: number) =>
  new Intl.NumberFormat("vi-VN").format(value);

const formatPercent = (value: number) =>
  new Intl.NumberFormat("vi-VN", {
    maximumFractionDigits: value < 10 ? 2 : 1,
  }).format(value);

const SummaryCard = ({ kpi, grandTotal, isPrimary }: SummaryCardProps) => {
  const total = kpi.total || 1;
  const completed = kpi.statuses[0]?.value ?? 0;
  const remaining =
    kpi.statuses[1]?.value ?? Math.max(total - completed, 0);
  const completedPercent = total ? (completed / total) * 100 : 0;
  const remainingPercent = total ? (remaining / total) * 100 : 0;
  const sharePercent = grandTotal ? (total / grandTotal) * 100 : 0;

  return (
    <Card
      bordered={false}
      className="relative h-full overflow-hidden rounded-3xl bg-white shadow-sm transition-all hover:shadow-lg"
    >
      <div className="flex h-full flex-col justify-between">
        <div className={`flex items-center text-center justify-center ${sharePercent == 100 ? "flex-col gap-1" : "gap-3"}`}>
          <Tooltip title={kpi.suffix ?? ""}>
            <span className="text-2xl font-semibold text-slate-700 underline">
              {formatNumber(kpi.total)}
            </span>
          </Tooltip>
          <span className="text-base font-semibold text-black">
            {kpi.title}
          </span>
        </div>

        {sharePercent < 100 && <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="text-[#14532d]">{formatPercent(sharePercent)}%</span>
            <InfoCircleOutlined className="text-[#2f855a]" />
          </div>
          <div className="relative h-2 w-full rounded-full bg-slate-200">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[#2f855a]"
              style={{ width: `${Math.min(sharePercent, 100)}%` }}
            />
          </div>
        </div>}

        <div className="flex items-center justify-around gap-6 pt-4">
          <MiniDonut
            value={completedPercent}
            label={kpi.statuses[0]?.label ?? "Đã hoàn thành"}
            rawValue={completed}
            color="#2F855A"
            trackColor="#E5F4EA"
            valueColor="#15803D"
          />
          <MiniDonut
            value={remainingPercent}
            label={kpi.statuses[1]?.label ?? "Chưa hoàn thành"}
            rawValue={remaining}
            color="#E11D48"
            trackColor="#F3F4FF"
            valueColor="#DC2626"
          />
        </div>
      </div>
    </Card>
  );
};

export default SummaryCard;

