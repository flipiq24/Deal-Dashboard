import { PanelTitle } from "./PipelinePanel";

export default function OutreachPanel({ user, stats }) {
  const rows = [
    { icon: "💬", label: "Texts",             val: stats.Texts                    || 0, bar: true },
    { icon: "📧", label: "Emails",            val: stats.Emails                   || 0, bar: true },
    { icon: "📞", label: "Calls",             val: stats.Calls                    || 0, bar: true },
    { icon: "👥", label: "New Relationships", val: stats["New Relationships"]      || 0, bar: true },
    { icon: "⬆️", label: "Rel. Upgraded",    val: stats["Upgraded Relationships"] || 0, bar: true },
  ];

  const maxVal = Math.max(...rows.map((r) => r.val), 1);

  return (
    <div>
      <PanelTitle>Agent Outreach for {user}</PanelTitle>
      <div className="mt-1">
        {rows.map((r) => {
          const pct = maxVal > 0 ? (r.val / maxVal) * 100 : 0;
          return (
            <div key={r.label} className="flex items-center py-2.5 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-2 w-44 shrink-0">
                <span className="text-[13px] w-4 text-center">{r.icon}</span>
                <span className="text-[12px] text-gray-600">{r.label}</span>
                <span className="text-[10px] text-gray-300 cursor-help" title={r.label}>ⓘ</span>
              </div>
              <div className="flex-1 flex items-center gap-3">
                <span className="text-[13px] font-semibold text-gray-800 w-8 text-right">{r.val}</span>
                <span className="text-[11px] text-green-500 w-10">+0%</span>
                {r.bar && (
                  <div className="flex-1 h-0.5 bg-gray-200 rounded overflow-hidden">
                    <div
                      className="h-full bg-green-400 rounded transition-all duration-300"
                      style={{ width: `${Math.max(pct, r.val > 0 ? 2 : 0)}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
