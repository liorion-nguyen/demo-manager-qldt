"use client";

type StackDatum = {
  label: string;
  stacks: {
    key: string;
    value: number;
    color: string;
  }[];
};

type StackedColumnChartProps = {
  data: StackDatum[];
  height?: number;
  showTotals?: boolean;
  rotate?: number;
};

const StackedColumnChart = ({
  data,
  height = 260,
  showTotals = false,
  rotate = 0,
}: StackedColumnChartProps) => {
  const maxValue = Math.max(
    ...data.map((item) =>
      item.stacks.reduce((sum, stack) => sum + stack.value, 0)
    ),
    1
  );

  return (
    <div
      className="grid w-full px-2 pb-4"
      style={{
        gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
        columnGap: "1.5rem",
      }}
    >
      {data.map((item) => {
        const total = item.stacks.reduce((sum, stack) => sum + stack.value, 0);
        const shouldClamp = item.label.length > 12;
        const marginTop = rotate ? 6 : 2;
        return (
          <div key={item.label} className="flex flex-col items-center">
            <div
              className="flex w-full flex-col justify-end overflow-hidden rounded-lg bg-slate-100"
              style={{ height }}
            >
              {item.stacks.map((stack) => {
                const stackHeight = (stack.value / maxValue) * height;
                return (
                  <div
                    key={stack.key}
                    className="flex items-center justify-center text-xs font-semibold text-white"
                    style={{
                      height: `${stackHeight}px`,
                      backgroundColor: stack.color,
                    }}
                  >
                    {stack.value > 0 ? stack.value : ""}
                  </div>
                );
              })}
            </div>
            {showTotals ? (
              <span className="mt-2 text-sm font-semibold text-slate-700">
                {total}
              </span>
            ) : null}
            <div className={`mt-${marginTop} flex w-full justify-center`}>
              <span
                className="block w-full text-center text-xs font-medium text-slate-500"
                style={{
                  transformOrigin: "center top",
                  transform: `rotate(${rotate}deg)`,
                  whiteSpace: "nowrap",
                  display: "inline-block",
                  maxWidth: shouldClamp ? "200px" : "unset",
                  overflow: shouldClamp ? "hidden" : "visible",
                  textOverflow: shouldClamp ? "ellipsis" : "clip",
                }}
                title={shouldClamp ? item.label : undefined}
              >
                {item.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StackedColumnChart;

