import { LuDatabase, LuScanText } from 'react-icons/lu'
import {
  SiC, SiCplusplus, SiCss, SiExpress, SiGit, SiGithub, SiHtml5, SiJavascript,
  SiMongodb, SiNodedotjs, SiOpencv, SiPython, SiReact, SiSupabase, SiThreedotjs,
  SiTypescript, SiVite,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

// used by the skill cards and the project cards
// the name must match the one in portfolio.js
export const icons = {
  'C++': SiCplusplus, C: SiC, JavaScript: SiJavascript, Python: SiPython,
  HTML: SiHtml5, CSS: SiCss, React: SiReact, TypeScript: SiTypescript, 'Three.js': SiThreedotjs,
  'Node.js': SiNodedotjs, 'Express.js': SiExpress,
  SQL: LuDatabase, MongoDB: SiMongodb, Supabase: SiSupabase,
  Git: SiGit, GitHub: SiGithub, 'VS Code': VscVscode, Vite: SiVite,
  OpenCV: SiOpencv, PaddleOCR: LuScanText,
}