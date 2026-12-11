/* Inline SVG diagrams. Colours come from CSS variables so they follow the theme. */
const C = {
  line: 'rgb(var(--line))',
  raised: 'rgb(var(--raised))',
  surface: 'rgb(var(--surface))',
  ink: 'rgb(var(--ink))',
  mute: 'rgb(var(--mute))',
  accent: 'rgb(var(--accent))',
}

function Box({ x, y, w, h, title, sub, hl }: { x: number; y: number; w: number; h: number; title: string; sub?: string; hl?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={C.raised} stroke={hl ? C.accent : C.line} strokeWidth={hl ? 1.8 : 1.2} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" fontSize="14" fontWeight="600" fill={C.ink}>{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fontSize="11" fill={C.mute} fontFamily="'JetBrains Mono Variable', monospace">{sub}</text>}
    </g>
  )
}

function Arrow({ d, label, lx, ly }: { d: string; label?: string; lx?: number; ly?: number }) {
  return (
    <g>
      <path d={d} fill="none" stroke={C.mute} strokeWidth="1.4" markerEnd="url(#arr)" />
      {label && <text x={lx} y={ly} fontSize="10.5" fill={C.mute} fontFamily="'JetBrains Mono Variable', monospace" textAnchor="middle">{label}</text>}
    </g>
  )
}

export function ArchitectureDiagram() {
  return (
    <svg viewBox="0 0 960 560" role="img" aria-labelledby="arch-t arch-d" className="h-auto w-full">
      <title id="arch-t">System architecture</title>
      <desc id="arch-d">A React and TypeScript frontend on Vercel calls an ASP.NET Core Web API on Render. The backend is split into API, Application, Domain and Infrastructure projects. Infrastructure uses PostgreSQL on Supabase, background services, PDF and Excel tooling, an email outbox and logging. GitHub Actions builds and deploys the system.</desc>
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" fill={C.mute} />
        </marker>
      </defs>

      {/* Client */}
      <Box x={30} y={60} w={200} h={70} title="React + TypeScript" sub="Tailwind CSS · Vercel" />
      <text x={130} y={46} textAnchor="middle" fontSize="11" fill={C.mute} fontFamily="'JetBrains Mono Variable', monospace">CLIENT</text>

      {/* Backend container */}
      <rect x={290} y={30} width={400} height={420} rx={18} fill={C.surface} stroke={C.line} strokeDasharray="5 5" />
      <text x={310} y={54} fontSize="11" fill={C.mute} fontFamily="'JetBrains Mono Variable', monospace">BACKEND · .NET 8 · DOCKER · RENDER</text>
      <Box x={330} y={72} w={320} h={64} title="API" sub="ASP.NET Core Web API · REST" hl />
      <Box x={330} y={170} w={320} h={64} title="Application" sub="Use cases · validation · access scope" />
      <Box x={330} y={268} w={320} h={64} title="Domain" sub="Entities · business rules" />
      <Box x={330} y={366} w={320} h={64} title="Infrastructure" sub="EF Core 8 · Npgsql · integrations" />
      <Arrow d="M490 136 V168" />
      <Arrow d="M490 234 V266" />
      <Arrow d="M490 332 V364" />

      {/* Services off Infrastructure */}
      <text x={810} y={46} textAnchor="middle" fontSize="11" fill={C.mute} fontFamily="'JetBrains Mono Variable', monospace">DATA AND SERVICES</text>
      <Box x={720} y={60} w={200} h={70} title="PostgreSQL" sub="Supabase (managed)" hl />
      <Box x={720} y={160} w={200} h={56} title="Background services" sub="Compliance status updates" />
      <Box x={720} y={236} w={200} h={56} title="PDF + Excel" sub="QuestPDF · ClosedXML" />
      <Box x={720} y={312} w={200} h={56} title="Email outbox" sub="Queued external delivery" />
      <Box x={720} y={388} w={200} h={56} title="Audit + logging" sub="Interceptors · Serilog" />

      {/* Infrastructure fans out to services through a shared bus */}
      <path d="M650 398 H 684 M684 95 V 416" fill="none" stroke={C.mute} strokeWidth="1.4" />
      <Arrow d="M684 95 H 718" />
      <Arrow d="M684 188 H 718" />
      <Arrow d="M684 264 H 718" />
      <Arrow d="M684 340 H 718" />
      <Arrow d="M684 416 H 718" />

      {/* Client to API */}
      <Arrow d="M230 95 H 328" label="HTTPS / JSON" lx={279} ly={84} />

      {/* CI/CD */}
      <rect x={30} y={480} width={900} height={56} rx={14} fill={C.raised} stroke={C.accent} strokeWidth="1.4" />
      <text x={50} y={513} fontSize="14" fontWeight="600" fill={C.ink}>GitHub Actions</text>
      <text x={185} y={513} fontSize="12" fill={C.mute} fontFamily="'JetBrains Mono Variable', monospace">build · containerise (Docker) → deploy frontend to Vercel · backend to Render</text>
    </svg>
  )
}

/* ---------- Sanitised, schematic interface illustrations ---------- */

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 260" role="img" aria-label={title} className="h-auto w-full">
      <rect x="1" y="1" width="398" height="258" rx="14" fill={C.raised} stroke={C.line} />
      <circle cx="18" cy="18" r="4" fill={C.line} /><circle cx="32" cy="18" r="4" fill={C.line} /><circle cx="46" cy="18" r="4" fill={C.line} />
      <line x1="1" x2="399" y1="34" y2="34" stroke={C.line} />
      {children}
    </svg>
  )
}
const bar = (x: number, y: number, w: number, h = 8, fill = C.line) => <rect x={x} y={y} width={w} height={h} rx={4} fill={fill} />

export function WireScope() {
  return (
    <Frame title="Schematic of scope-based access: a tree of sites, departments and units beside a permissions panel">
      <rect x="16" y="48" width="130" height="196" rx="8" fill={C.surface} stroke={C.line} />
      {bar(28, 62, 70, 9, C.ink)}
      {bar(40, 86, 80)}{bar(52, 106, 64, 8, C.accent)}{bar(52, 124, 70)}
      {bar(40, 148, 76)}{bar(52, 168, 60)}{bar(52, 186, 68)}
      {bar(28, 214, 60, 9, C.ink)}
      <rect x="160" y="48" width="224" height="196" rx="8" fill={C.surface} stroke={C.line} />
      {bar(174, 62, 90, 9, C.ink)}
      {['Role', 'Site', 'Department', 'Unit'].map((l, i) => (
        <g key={l}>
          <text x="176" y={98 + i * 30} fontSize="10" fill={C.mute} fontFamily="'JetBrains Mono Variable', monospace">{l}</text>
          <rect x="248" y={86 + i * 30} width="124" height="18" rx="9" fill={C.raised} stroke={i === 1 ? C.accent : C.line} />
        </g>
      ))}
      <rect x="248" y="206" width="70" height="22" rx="11" fill={C.accent} />
    </Frame>
  )
}

export function WireImport() {
  return (
    <Frame title="Schematic of a spreadsheet import showing row-level validation results">
      <rect x="16" y="48" width="368" height="40" rx="8" fill={C.surface} stroke={C.line} strokeDasharray="4 4" />
      {bar(28, 64, 120, 8, C.mute)}
      <rect x="296" y="56" width="76" height="24" rx="12" fill={C.accent} />
      {[0, 1, 2, 3, 4, 5].map((r) => (
        <g key={r}>
          <rect x="16" y={100 + r * 25} width="368" height="21" rx="5" fill={r === 2 || r === 4 ? 'rgb(var(--accent) / 0.12)' : C.surface} stroke={r === 2 || r === 4 ? C.accent : C.line} />
          <text x="26" y={115 + r * 25} fontSize="9.5" fill={C.mute} fontFamily="'JetBrains Mono Variable', monospace">Row {r + 1}</text>
          {bar(76, 106 + r * 25, 70)}{bar(156, 106 + r * 25, 54)}
          {r === 2 || r === 4
            ? <text x="372" y={115 + r * 25} textAnchor="end" fontSize="9.5" fill={C.accent} fontFamily="'JetBrains Mono Variable', monospace">needs attention</text>
            : <text x="372" y={115 + r * 25} textAnchor="end" fontSize="9.5" fill={C.mute} fontFamily="'JetBrains Mono Variable', monospace">valid</text>}
        </g>
      ))}
    </Frame>
  )
}

export function WireDocument() {
  return (
    <Frame title="Schematic of a generated, standardised PDF document built from database records">
      <rect x="16" y="48" width="150" height="196" rx="8" fill={C.surface} stroke={C.line} />
      {bar(28, 62, 60, 9, C.ink)}
      {[0, 1, 2, 3, 4].map((i) => <g key={i}>{bar(28, 88 + i * 24, 50)}{bar(28, 100 + i * 24, 110, 6, C.line)}</g>)}
      <path d="M176 146 H212" stroke={C.accent} strokeWidth="2" markerEnd="url(#arr)" />
      <rect x="226" y="48" width="158" height="196" rx="4" fill="#fff" stroke={C.line} />
      <rect x="240" y="62" width="40" height="40" rx="4" fill="#d9d4ca" />
      <rect x="290" y="64" width="80" height="8" rx="4" fill="#9aa39d" />
      <rect x="290" y="80" width="60" height="6" rx="3" fill="#cfd3cf" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x="240" y={118 + i * 14} width={i % 3 === 2 ? 90 : 130} height="6" rx="3" fill="#cfd3cf" />)}
      <rect x="240" y="222" width="60" height="1.5" fill="#9aa39d" /><rect x="320" y="222" width="50" height="1.5" fill="#9aa39d" />
    </Frame>
  )
}
