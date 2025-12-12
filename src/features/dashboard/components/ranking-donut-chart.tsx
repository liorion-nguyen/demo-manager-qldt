"use client";

import type { RankingSlice } from "../data";

type RankingDonutChartProps = {
  data: RankingSlice[];
};

const RankingDonutChart = ({ data }: RankingDonutChartProps) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  // Calculate cumulative angles for positioning labels
  let cumulativeAngle = 0;
  const dataWithAngles = data.map((item) => {
    const startAngle = cumulativeAngle;
    const angle = (item.value / total) * 360;
    const midAngle = startAngle + angle / 2;
    cumulativeAngle += angle;
    
    return {
      ...item,
      startAngle,
      angle,
      midAngle,
    };
  });

  // Create SVG path for each slice
  const createPath = (startAngle: number, endAngle: number, innerRadius: number, outerRadius: number) => {
    const start = polarToCartesian(0, 0, outerRadius, endAngle);
    const end = polarToCartesian(0, 0, outerRadius, startAngle);
    const innerStart = polarToCartesian(0, 0, innerRadius, endAngle);
    const innerEnd = polarToCartesian(0, 0, innerRadius, startAngle);
    
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    
    return [
      "M", start.x, start.y,
      "A", outerRadius, outerRadius, 0, largeArcFlag, 0, end.x, end.y,
      "L", innerEnd.x, innerEnd.y,
      "A", innerRadius, innerRadius, 0, largeArcFlag, 1, innerStart.x, innerStart.y,
      "Z"
    ].join(" ");
  };

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  const getLabelPosition = (angle: number, radius: number) => {
    const angleInRadians = (angle - 90) * Math.PI / 180.0;
    return {
      x: radius * Math.cos(angleInRadians),
      y: radius * Math.sin(angleInRadians)
    };
  };

  const size = 320;
  const center = size / 2;
  const outerRadius = 140;
  const innerRadius = 80;
  const labelRadius = 180;

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        <svg width={size} height={size} className="overflow-visible">
          {/* Donut slices */}
          {dataWithAngles.map((slice, index) => {
            const path = createPath(slice.startAngle, slice.startAngle + slice.angle, innerRadius, outerRadius);
            return (
              <path
                key={slice.label}
                d={path}
                fill={slice.color}
                stroke="#ffffff"
                strokeWidth="2"
                transform={`translate(${center}, ${center})`}
              />
            );
          })}
          
          {/* Labels with leader lines */}
          {dataWithAngles.map((slice, index) => {
            const isSmallSlice = slice.value < 5;
            const angle = slice.midAngle % 360;
            const isRightSide = angle <= 180;

            // Detect overlapping labels and adjust positioning
            const adjacentSlices = dataWithAngles.filter((s, i) => 
              i !== index && Math.abs(s.midAngle - slice.midAngle) < 30 && s.value < 10
            );
            
            const hasOverlap = adjacentSlices.length > 0;
            const isVerySmallSlice = slice.value < 2;

            const pieEdgePos = getLabelPosition(angle, outerRadius + 4);
            const bendDistance = outerRadius + (isSmallSlice ? 26 : 22);
            const bendPos = getLabelPosition(angle, bendDistance);

            // Increase distance for overlapping or very small slices
            let horizontalDistance = outerRadius + (isSmallSlice ? 70 : 60);
            if (hasOverlap || isVerySmallSlice) {
              horizontalDistance += 20;
            }

            const finalLabelX = isRightSide ? horizontalDistance : -horizontalDistance;
            
            // Enhanced vertical adjustment for overlapping cases
            let verticalAdjustment = 0;
            if (isSmallSlice && isRightSide) {
              verticalAdjustment = 10;
            } else if (isSmallSlice) {
              verticalAdjustment = -6;
            }
            
            // Additional spacing for overlapping slices
            if (hasOverlap) {
              const overlapIndex = adjacentSlices.findIndex(s => s.midAngle > slice.midAngle);
              if (overlapIndex >= 0) {
                verticalAdjustment += (index % 2 === 0 ? -15 : 15);
              }
            }
            
            // Special handling for very small adjacent slices
            if (isVerySmallSlice && hasOverlap) {
              verticalAdjustment += (angle > 180 ? 25 : -25);
            }

            const finalLabelY = bendPos.y + verticalAdjustment;

            return (
              <g key={`label-${slice.label}`} transform={`translate(${center}, ${center})`}>
                <polyline
                  points={`${pieEdgePos.x},${pieEdgePos.y} ${bendPos.x},${bendPos.y} ${finalLabelX},${finalLabelY}`}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
                <text
                  x={finalLabelX}
                  y={finalLabelY}
                  textAnchor={isRightSide ? "start" : "end"}
                  dominantBaseline="middle"
                  className="text-sm font-semibold fill-slate-700"
                >
                  {slice.value.toFixed(2)}%
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      
      {/* Legend */}
      <div className="flex gap-4 text-sm">
        {data.map((slice) => (
          <div key={slice.label} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-[1px] shrink-0"
              style={{ backgroundColor: slice.color }}
            />
            <span className="text-slate-600 font-medium">{slice.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RankingDonutChart;

