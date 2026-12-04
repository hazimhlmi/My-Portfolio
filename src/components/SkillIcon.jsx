import { FaJava } from 'react-icons/fa6'
import {
  SiCss,
  SiCplusplus,
  SiFigma,
  SiDbeaver,
  SiLaravel,
  SiMariadb,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNodedotjs,
  SiPhp,
  SiPython,
  SiReact,
} from 'react-icons/si'
import { TbBrandAdobeIllustrator, TbBrandAdobePhotoshop, TbBrandCSharp, TbDatabase, TbSql } from 'react-icons/tb'
import { VscVscode } from 'react-icons/vsc'

function CanvaIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="canva-bg" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00c4cc" />
          <stop offset="52%" stopColor="#2c8df7" />
          <stop offset="100%" stopColor="#7d2ae8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="11" fill="url(#canva-bg)" />
      <path
        d="M15.8 14.35c-.12 0-.23.07-.34.23-.82 1.18-2.06 2-3.52 2-1.8 0-3-1.4-3-3.55 0-2.85 1.78-5.48 3.92-5.48.95 0 1.48.58 1.48 1.43 0 .88-.47 1.38-.47 1.67 0 .2.15.32.42.32.78 0 1.64-.82 1.64-2.16 0-1.35-1.15-2.36-3.02-2.36-3.15 0-5.86 2.86-5.86 6.62 0 2.86 1.72 4.86 4.42 4.86 2.18 0 3.96-1.35 4.55-2.96.1-.26.02-.62-.22-.62z"
        fill="#ffffff"
      />
    </svg>
  )
}

const SKILL_ICONS = {
  java: [{ Icon: FaJava, color: '#f89820' }],
  cplusplus: [{ Icon: SiCplusplus, color: '#78b9eb' }],
  csharp: [{ Icon: TbBrandCSharp, color: '#b28ae8' }],
  javascript: [{ Icon: SiJavascript, color: '#f7df1e' }],
  python: [{ Icon: SiPython, color: '#4b8bbe' }],
  sql: [{ Icon: TbSql, color: '#38bdf8' }],
  php: [{ Icon: SiPhp, color: '#8892bf' }],
  'html-css': [
    { Icon: SiHtml5, color: '#e34f26' },
    { Icon: SiCss, color: '#38a3ff' },
  ],
  react: [{ Icon: SiReact, color: '#61dafb' }],
  nodejs: [{ Icon: SiNodedotjs, color: '#6cc24a' }],
  laravel: [{ Icon: SiLaravel, color: '#ff5a49' }],
  mysql: [{ Icon: SiMysql, color: '#69afd1' }],
  mariadb: [{ Icon: SiMariadb, color: '#c6b59b' }],
  postgresql: [{ Icon: SiPostgresql, color: '#7ba9d2' }],
  sqlserver: [{ Icon: TbDatabase, color: '#f47474' }],
  dbeaver: [{ Icon: SiDbeaver, color: '#c9b293' }],
  vscode: [{ Icon: VscVscode, color: '#38a3ff' }],
  figma: [{ Icon: SiFigma, color: '#f24e1e' }],
  'git-github': [
    { Icon: SiGit, color: '#f05032' },
    { Icon: SiGithub, color: '#f4ebdd' },
  ],
  photoshop: [{ Icon: TbBrandAdobePhotoshop, color: '#31a8ff' }],
  illustrator: [{ Icon: TbBrandAdobeIllustrator, color: '#ff9a00' }],
  canva: [{ Icon: CanvaIcon, color: '#00c4cc' }],
}

export default function SkillIcon({ name }) {
  const icons = SKILL_ICONS[name]
  if (!icons) return null

  return (
    <span className="skill__icons" aria-hidden="true">
      {icons.map(({ Icon, color }, i) => (
        <span className="skill__icon" key={i} style={{ color }}>
          <Icon />
        </span>
      ))}
    </span>
  )
}
