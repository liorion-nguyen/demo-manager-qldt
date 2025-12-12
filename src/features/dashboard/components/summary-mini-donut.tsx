"use client";

type MiniDonutProps = {
  value: number;
  rawValue: number;
  label: string;
  color: string;
  trackColor: string;
  valueColor: string;
};

const formatPercent = (value: number) =>
  new Intl.NumberFormat("vi-VN", {
    maximumFractionDigits: value < 10 ? 1 : 0,
  }).format(value);

const formatNumber = (value: number) =>
  new Intl.NumberFormat("vi-VN").format(value);

const MiniDonut = ({
  value,
  rawValue,
  label,
  color,
  trackColor,
  valueColor,
}: MiniDonutProps) => {
  const normalized = Math.min(Math.max(value, 0), 100);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-24 w-24">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(${color} ${normalized}%, ${trackColor} ${normalized}% 100%)`,
          }}
        />
        <div className="absolute inset-[10px] rounded-full bg-white shadow-inner" />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-semibold text-slate-800">
            {formatPercent(normalized)}%
          </span>
        </div>
      </div>
      <div className="flex flex-col items-center text-center text-sm">
        <span
          className="font-semibold underline"
          style={{
            color: valueColor,
          }}
        >
          {formatNumber(rawValue)}
        </span>
        <span className="text-xs text-slate-500">{label}</span>
      </div>
    </div>
  );
};

export default MiniDonut;

