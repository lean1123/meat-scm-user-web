import React, { useEffect, useState, useMemo } from "react";
import { getFacilities } from "../api/facilitiesApi";
import { getProducts } from "../api/productsApi";
import { getReplenishmentRequests } from "../api/replenishmentRequestsApi";

interface Metric {
  label: string;
  value: number | string;
  subLabel?: string;
  icon?: React.ReactNode;
}

const Card: React.FC<{ metric: Metric }> = ({ metric }) => (
  <div className="rounded-lg bg-[#15263F] p-4 shadow ring-1 ring-white/10 flex flex-col gap-1">
    <div className="flex items-center justify-between">
      <span className="text-xs uppercase tracking-wide text-white/50 font-medium">
        {metric.label}
      </span>
      {metric.icon}
    </div>
    <div className="text-xl font-semibold text-white">{metric.value}</div>
    {metric.subLabel && (
      <div className="text-[11px] text-white/60">{metric.subLabel}</div>
    )}
  </div>
);

// Simple reusable chart primitives (SVG, no extra deps)
const LineChart: React.FC<{ points: number[] }> = ({ points }) => {
  const w = 260;
  const h = 100;
  const max = Math.max(...points, 1);
  const path = points
    .map(
      (p, i) =>
        `${i === 0 ? "M" : "L"}${(i / (points.length - 1)) * w},${
          h - (p / max) * h
        }`
    )
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-24">
      <rect x={0} y={0} width={w} height={h} fill="#15263F" rx={6} />
      <path d={path} fill="none" stroke="#34d399" strokeWidth={2} />
    </svg>
  );
};

const BarChart: React.FC<{
  data: { label: string; value: number; color?: string }[];
}> = ({ data }) => {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="space-y-2">
      {data.map((d) => (
        <div key={d.label} className="flex items-center gap-2">
          <span className="w-20 text-xs text-white/60 truncate">{d.label}</span>
          <div className="flex-1 h-3 rounded bg-white/10">
            <div
              className="h-3 rounded"
              style={{
                width: `${(d.value / max) * 100}%`,
                background: d.color || "#3b82f6",
              }}
            />
          </div>
          <span className="text-xs text-white/70 w-10 text-right">
            {d.value}
          </span>
        </div>
      ))}
    </div>
  );
};

const DonutChart: React.FC<{
  slices: { label: string; value: number; color: string }[];
}> = ({ slices }) => {
  const total = slices.reduce((a, b) => a + b.value, 0) || 1;
  let acc = 0;
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  return (
    <svg viewBox="0 0 120 120" className="w-32 h-32">
      <circle cx={60} cy={60} r={radius} fill="#15263F" />
      {slices.map((s, idx) => {
        const frac = s.value / total;
        const dash = frac * circumference;
        const gap = circumference - dash;
        const circle = (
          <circle
            key={s.label + idx}
            cx={60}
            cy={60}
            r={radius}
            fill="transparent"
            stroke={s.color}
            strokeWidth={16}
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={-acc}
          />
        );
        acc += dash;
        return circle;
      })}
      <text
        x={60}
        y={60}
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-white text-xs"
      >
        {total}
      </text>
    </svg>
  );
};

const Home: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [facilitiesCount, setFacilitiesCount] = useState(0);
  const [productsCount, setProductsCount] = useState(0);
  const [pendingRequests, setPendingRequests] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const [facilities, products, requests] = await Promise.all([
          getFacilities().catch(() => []),
          getProducts().catch(() => []),
          getReplenishmentRequests().catch(() => []),
        ]);
        setFacilitiesCount(facilities.length);
        setProductsCount(products.length);
        setPendingRequests(
          requests.filter((r) => r.status === "PENDING").length
        );
      } catch {
        setError("Không thể tải dữ liệu dashboard");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const metrics: Metric[] = useMemo(
    () => [
      { label: "Facilities", value: facilitiesCount },
      { label: "Products", value: productsCount },
      { label: "Pending Requests", value: pendingRequests },
      { label: "Uptime", value: "99.9%", subLabel: "Service health" },
    ],
    [facilitiesCount, productsCount, pendingRequests]
  );

  // Demo chart data (replace with real analytics later)
  const linePoints = [5, 9, 7, 12, 11, 15, 13, 18];
  const barData = [
    { label: "Heo", value: productsCount * 0.6 + 5, color: "#F59E0B" },
    { label: "Bò", value: productsCount * 0.4 + 3, color: "#10B981" },
    {
      label: "Other",
      value: Math.max(1, productsCount * 0.1),
      color: "#6366F1",
    },
  ];
  const donutSlices = [
    { label: "Pending", value: pendingRequests || 1, color: "#F59E0B" },
    { label: "Active", value: facilitiesCount || 1, color: "#10B981" },
    { label: "Products", value: productsCount || 1, color: "#3B82F6" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-white">Dashboard</h1>
      {error && (
        <div className="rounded-md bg-red-500/10 text-red-300 px-4 py-2 text-sm">
          {error}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <Card key={m.label} metric={m} />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg bg-[#15263F] p-4 ring-1 ring-white/10">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Activity Trend</h2>
            {loading && (
              <span className="text-xs text-white/40">Loading...</span>
            )}
          </div>
          <LineChart points={linePoints} />
        </div>
        <div className="rounded-lg bg-[#15263F] p-4 ring-1 ring-white/10 flex flex-col">
          <h2 className="text-sm font-semibold text-white mb-2">
            Distribution
          </h2>
          <DonutChart slices={donutSlices} />
          <ul className="mt-4 space-y-1 text-xs text-white/70">
            {donutSlices.map((s) => (
              <li key={s.label} className="flex items-center gap-2">
                <span
                  className="inline-block h-3 w-3 rounded-sm"
                  style={{ background: s.color }}
                />
                {s.label}: {s.value}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="rounded-lg bg-[#15263F] p-4 ring-1 ring-white/10">
        <h2 className="text-sm font-semibold text-white mb-3">
          Product Category Load
        </h2>
        <BarChart data={barData} />
      </div>
    </div>
  );
};

export default Home;
