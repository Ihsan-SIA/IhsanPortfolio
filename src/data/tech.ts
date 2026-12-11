import {
  siDotnet, siReact, siTypescript, siJavascript, siHtml5, siBootstrap, siTailwindcss, siNodedotjs,
  siPostgresql, siMysql, siGit, siGithub, siDocker, siGithubactions, siSupabase, siVercel, siRender,
} from 'simple-icons'

export interface TechDef {
  label: string
  /** SVG path (24x24 viewBox) from simple-icons, when a recognisable brand mark exists */
  path?: string
  /** Fallback text glyph for technologies without a brand mark in the icon set */
  glyph?: string
}

const si = (label: string, i: { path: string }): TechDef => ({ label, path: i.path })

export const TECH: Record<string, TechDef> = {
  csharp: { label: 'C#', glyph: 'C#' },
  dotnet: si('.NET 8', siDotnet),
  aspnetcore: { label: 'ASP.NET Core', glyph: 'ASP' },
  aspnetmvc: { label: 'ASP.NET MVC', glyph: 'MVC' },
  efcore: { label: 'Entity Framework Core', glyph: 'EF' },
  node: si('Node.js', siNodedotjs),
  react: si('React', siReact),
  typescript: si('TypeScript', siTypescript),
  javascript: si('JavaScript', siJavascript),
  html: si('HTML5', siHtml5),
  css: { label: 'CSS3', glyph: 'CSS' },
  bootstrap: si('Bootstrap', siBootstrap),
  tailwind: si('Tailwind CSS', siTailwindcss),
  sqlserver: { label: 'SQL Server', glyph: 'SQL' },
  postgres: si('PostgreSQL', siPostgresql),
  mysql: si('MySQL', siMysql),
  git: si('Git', siGit),
  github: si('GitHub', siGithub),
  docker: si('Docker', siDocker),
  actions: si('GitHub Actions', siGithubactions),
  supabase: si('Supabase', siSupabase),
  vercel: si('Vercel', siVercel),
  render: si('Render', siRender),
  serilog: { label: 'Serilog', glyph: 'Sl' },
  questpdf: { label: 'QuestPDF', glyph: 'PDF' },
  closedxml: { label: 'ClosedXML', glyph: 'XLS' },
  npgsql: { label: 'Npgsql', glyph: 'Npg' },
  appsscript: { label: 'Google Apps Script', glyph: 'GAS' },
  rest: { label: 'REST APIs', glyph: 'API' },
  bgservice: { label: '.NET BackgroundService', glyph: 'BG' },
}

export type TechKey = keyof typeof TECH
