export default function PipelinePanel({ user, stats }) {
  const rows = [
    { icon: "📋", label: "Opened New Deals",  val: stats["Offers Sent"]    || 0 },
    { icon: "🔄", label: "Reopened Deals",    val: stats["In Negotiation"] || 0 },
    {
      icon: "📊",
      label: "Reopen / New Ratio",
      val: (stats["Offers Sent"] > 0
        ? (stats["In Negotiation"] / stats["Offers Sent"]).toFixed(2)
        : "0"),
      raw: true,
    },
    { icon: "💬", label: "Texts",         val: stats.Texts  || 0, bar: true },
    { icon: "📧", label: "Emails",        val: stats.Emails || 0, bar: true },
    { icon: "📞", label: "Calls",         val: stats.Calls  || 0 },
    { icon: "📨", label: "Offers Sent",   val: stats["Offers Sent"]    || 0 },
    { icon: "🤝", label: "In Negotiations", val: stats["In Negotiation"] || 0 },
    { icon: "✅", label: "Accepted",      val: stats.Accepted  || 0 },
    { icon: "🏠", label: "Acquired",      val: stats.Acquired  || 0 },
  ];

  const maxVal = Math.max(...rows.map((r) => (typeof r.val === "number" ? r.val : 0)), 1);

  return (
    <div>
      <PanelTitle>Deal Pipeline for {user}</PanelTitle>
      <div className="mt-1">
        {rows.map((r) => (
          <MetricRow key={r.label} row={r} maxVal={maxVal} />
        ))}
      </div>
    </div>
  );
}

function MetricRow({ row, maxVal }) {
  const pct = typeof row.val === "number" && maxVal > 0 ? (row.val / maxVal) * 100 : 0;
  return (
    <div className="flex items-center py-2.5 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-2 w-44 shrink-0">
        <span className="text-[13px] w-4 text-center">{row.icon}</span>
        <span className="text-[12px] text-gray-600">{row.label}</span>
        <span className="text-[10px] text-gray-300 cursor-help" title={row.label}>ⓘ</span>
      </div>
      <div className="flex-1 flex items-center gap-3">
        <span className="text-[13px] font-semibold text-gray-800 w-8 text-right">{row.val}</span>
        <span className="text-[11px] text-green-500 w-10">+0%</span>
        {row.bar && (
          <div className="flex-1 h-0.5 bg-gray-200 rounded overflow-hidden">
            <div
              className="h-full bg-green-400 rounded transition-all duration-300"
              style={{ width: `${Math.max(pct, row.val > 0 ? 2 : 0)}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export function PanelTitle({ children }) {
  return (
    <div className="flex items-center gap-1 mb-1">
      <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{children}</span>
      <span className="text-[10px] text-gray-300 cursor-help" title="Panel info">ⓘ</span>
    </div>
  );
}
