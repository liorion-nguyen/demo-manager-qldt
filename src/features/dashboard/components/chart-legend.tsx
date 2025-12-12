"use client";

type LegendItem = {
  label: string;
  color: string;
};

type ChartLegendProps = {
  items: LegendItem[];
  direction?: "horizontal" | "vertical";
};

const ChartLegend = ({
  items,
  direction = "horizontal",
}: ChartLegendProps) => (
  <div
    className={`flex flex-wrap gap-4 ${
      direction === "vertical" ? "flex-col" : "items-center"
    }`}
  >
    {items.map((item) => (
      <div key={item.label} className="flex items-center gap-2">
        <span
          className="inline-flex w-3 h-3 rounded-[1px] shrink-0"
          style={{ backgroundColor: item.color }}
        />
        <span className="text-sm font-medium text-slate-500">{item.label}</span>
      </div>
    ))}
  </div>
);

export default ChartLegend;

