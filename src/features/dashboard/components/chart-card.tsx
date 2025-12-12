"use client";

import { Card } from "antd";
import type { ReactNode } from "react";

type ChartCardProps = {
  title: string;
  children: ReactNode;
  description?: ReactNode;
  extra?: ReactNode;
  className?: string;
};

const ChartCard = ({
  title,
  children,
  description,
  extra,
  className,
}: ChartCardProps) => (
  <Card
    bordered={false}
    className={`h-full rounded-2xl bg-white shadow-sm transition-all hover:shadow-lg ${className ?? ""}`}
    title={
      <div className="flex flex-col">
        <span className="text-xl font-semibold text-[#2f855a] uppercase">{title}</span>
        {description ? (
          <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
            {description}
          </span>
        ) : null}
      </div>
    }
    extra={extra}
  >
    {children}
  </Card>
);

export default ChartCard;

