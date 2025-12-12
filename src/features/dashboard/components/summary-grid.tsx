"use client";

import { Row, Col } from "antd";
import SummaryCard from "./summary-card";
import type { SummaryKpi } from "../data";

type SummaryGridProps = {
  data: SummaryKpi[];
};

const SummaryGrid = ({ data }: SummaryGridProps) => (
  <Row gutter={[16, 16]} className="h-[270px]">
    {data.map((item, index) => (
      <Col key={item.id} xs={24} md={12} xl={6} className="h-full">
        <SummaryCard
          kpi={item}
          grandTotal={data[0]?.total ?? item.total}
          isPrimary={index === 0}
        />
      </Col>
    ))}
  </Row>
);

export default SummaryGrid;

