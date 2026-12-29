/** @jsxImportSource react */
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AnalysisMetric, AnalysisRow } from "./analysis";
import {
  chartTickStyle,
  chartTooltipStyle,
  prefersReducedMotion,
} from "./chart-tokens";
import { analysisChartClass, analysisChartText } from "./analysis-presentation";

export function AnalysisChart({
  metric,
  rows,
}: {
  metric: AnalysisMetric;
  rows: AnalysisRow[];
}) {
  const likes = metric === "likes";
  const valueKey = likes ? "publishedArticleLikes" : "articleCount";
  const { label, description } = analysisChartText(metric);
  return (
    <figure aria-label={label}>
      <figcaption className="sr-only">{label}</figcaption>
      {description && <p className="page-prose mb-2 text-sm">{description}</p>}
      <div className={analysisChartClass}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            accessibilityLayer
            data={rows}
            margin={{ top: 12, right: 16, bottom: 4, left: 8 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
            <XAxis
              dataKey="bucketStart"
              stroke="var(--chart-axis)"
              tick={chartTickStyle}
            />
            <YAxis
              allowDecimals={false}
              stroke="var(--chart-axis)"
              tick={chartTickStyle}
            />
            <Legend
              verticalAlign="top"
              height={32}
              wrapperStyle={{ fontSize: 12, color: "var(--chart-label)" }}
            />
            <Tooltip
              contentStyle={chartTooltipStyle}
              formatter={(value) => [
                String(value ?? 0),
                likes ? "公開記事の現在のいいね数" : "公開記事数",
              ]}
              labelFormatter={(labelValue) => `期間開始日: ${labelValue}`}
            />
            <Line
              type="monotone"
              dataKey={valueKey}
              name={label}
              stroke="var(--chart-series-1)"
              strokeWidth={2}
              dot={
                rows.length <= 31
                  ? { r: 3, fill: "var(--chart-series-1)" }
                  : false
              }
              activeDot={{ r: 5 }}
              isAnimationActive={!prefersReducedMotion()}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}
