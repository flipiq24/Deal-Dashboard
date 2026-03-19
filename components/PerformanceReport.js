export default function PerformanceReport({ user, stats }) {
  const {
    Texts = 0, Emails = 0, Calls = 0,
    "New Relationships": newRel = 0,
    "Upgraded Relationships": upgraded = 0,
    "Offers Sent": offers = 0,
    "In Negotiation": negot = 0,
    Accepted = 0, Acquired = 0,
  } = stats;

  const rnRatio = offers > 0 ? (negot / offers).toFixed(2) : "0.00";

  return (
    <div>
      {/* Title */}
      <div className="flex items-center gap-1.5 mb-4">
        <h2 className="text-[14px] font-semibold text-gray-800">Performance Report for {user}</h2>
        <span className="text-[10px] text-gray-300 cursor-help" title="Full performance breakdown">ⓘ</span>
      </div>

      {/* COMMUNICATION */}
      <Section color="#f26522" label="COMMUNICATION">
        <div className="grid grid-cols-3 gap-3">
          <PerfCard title="TEXTS" icon="💬">
            <BigStat val={Texts} label="texts" />
            <SubRow label="Deal Pipeline"   val={Math.round(Texts * 0.65)} />
            <SubRow label="Agent Outreach"  val={Math.round(Texts * 0.35)} />
          </PerfCard>

          <PerfCard title="EMAILS" icon="📧">
            <BigStat val={Emails} label="emails" />
            <SubRow label="Deal Pipeline"   val={Math.round(Emails * 0.65)} />
            <SubRow label="Agent Outreach"  val={Math.round(Emails * 0.35)} />
          </PerfCard>

          <PerfCard title="CALLS" icon="📞">
            <BigStat val={Calls} label={`calls (${Math.round(Calls * 0.7)} connected)`} />
            <SubRow label="Deal Pipeline"   val={Math.round(Calls * 0.5)} />
            <SubRow label="Agent Outreach"  val={Math.round(Calls * 0.3)} />
            <SubRow label="Avg Call Time"   val="0:00" />
          </PerfCard>
        </div>
      </Section>

      {/* RELATIONSHIPS */}
      <Section color="#16a34a" label="RELATIONSHIPS">
        <div className="grid grid-cols-2 gap-3">
          <PerfCard title="NEW RELATIONSHIPS" icon="👥">
            <BigStat val={newRel} label="new" big />
          </PerfCard>

          <PerfCard title="UPGRADED" icon="⬆️">
            <BigStat val={upgraded} label="upgraded" big />
            <SubRow label="Priority" val={Math.round(upgraded * 0.4)} />
            <SubRow label="Hot"      val={Math.round(upgraded * 0.35)} />
            <SubRow label="Warm"     val={Math.round(upgraded * 0.25)} />
          </PerfCard>
        </div>
      </Section>

      {/* ON OPEN / REVISIT */}
      <Section color="#d97706" label="ON OPEN / REVISIT">
        <div className="grid grid-cols-3 gap-3">
          <PerfCard title="OPENED NEW DEALS" icon="📋">
            <BigStat val={offers} label="deals" big />
          </PerfCard>

          <PerfCard title="REOPENED DEALS" icon="🔄">
            <BigStat val={negot} label="deals" big />
          </PerfCard>

          <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">
            <CardTitle>REOPEN / NEW RATIO</CardTitle>
            <p className="text-[28px] font-bold text-gray-800 mt-2">{rnRatio}</p>
          </div>
        </div>
      </Section>

      {/* DEAL PROGRESS */}
      <Section color="#f26522" label="DEAL PROGRESS">
        <div className="grid grid-cols-3 gap-3">
          <PerfCard title="OFFERS SENT" icon="📨">
            <BigStat val={offers} label="offers" big />
          </PerfCard>
          <PerfCard title="IN NEGOTIATION" icon="🤝">
            <BigStat val={negot} label="in negotiation" big />
          </PerfCard>
          <PerfCard title="ACCEPTED" icon="✅">
            <BigStat val={Accepted} label="accepted" big />
          </PerfCard>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-3">
          <PerfCard title="ACQUIRED" icon="🏠" highlight>
            <BigStat val={Acquired} label="acquired" big green />
          </PerfCard>
          <div /><div />
        </div>
      </Section>
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function Section({ label, color, children }) {
  return (
    <div className="mb-5">
      <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color }}>
        {label}
      </p>
      {children}
    </div>
  );
}

function PerfCard({ title, icon, children, highlight }) {
  return (
    <div className={`rounded-lg border px-4 py-3 ${highlight ? "border-green-200 bg-green-50" : "border-gray-200 bg-gray-50"}`}>
      <CardTitle icon={icon}>{title}</CardTitle>
      <div className="mt-1.5 space-y-0.5">{children}</div>
    </div>
  );
}

function CardTitle({ children, icon }) {
  return (
    <div className="flex items-center gap-1">
      {icon && <span className="text-[11px]">{icon}</span>}
      <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider">{children}</p>
      <span className="text-[9px] text-gray-300 cursor-help" title={children}>ⓘ</span>
    </div>
  );
}

function BigStat({ val, label, big, green }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className="text-green-500 text-[11px]">✓</span>
      <span className={`font-bold ${big ? "text-[26px]" : "text-[20px]"} ${green ? "text-green-600" : "text-gray-800"}`}>
        {val}
      </span>
      <span className="text-[11px] text-gray-500">{label}</span>
    </div>
  );
}

function SubRow({ label, val }) {
  return (
    <p className="text-[11px] text-gray-500">
      {label}: {val}
    </p>
  );
}
