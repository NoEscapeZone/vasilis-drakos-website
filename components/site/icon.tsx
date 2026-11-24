import type { IconType } from 'react-icons'
import {
  FaArrowRight, FaArrowUp, FaBars, FaBolt, FaBook, FaCalendarCheck, FaCartShopping, FaChartLine, FaCheck, FaCloud,
  FaCode, FaDatabase, FaEnvelope, FaGlobe, FaGraduationCap, FaHashtag, FaLanguage, FaLaptopCode, FaLink,
  FaLocationDot, FaMagnifyingGlassChart, FaMoon, FaPaperPlane, FaPenRuler, FaPlus, FaQrcode, FaRobot, FaRocket,
  FaScrewdriverWrench, FaShop, FaSun, FaXmark, FaCss3Alt, FaDocker, FaFacebookF, FaGitAlt, FaGithub, FaHtml5,
  FaInstagram, FaJs, FaLinkedinIn, FaLinux, FaNodeJs, FaPhp, FaReact,
} from 'react-icons/fa6'

const icons: Record<string, IconType> = {
  'arrow-right': FaArrowRight, 'arrow-up': FaArrowUp, bars: FaBars, bolt: FaBolt, book: FaBook,
  'calendar-check': FaCalendarCheck, 'cart-shopping': FaCartShopping, 'chart-line': FaChartLine, check: FaCheck,
  cloud: FaCloud, code: FaCode, database: FaDatabase, envelope: FaEnvelope, globe: FaGlobe,
  'graduation-cap': FaGraduationCap, hashtag: FaHashtag, language: FaLanguage, 'laptop-code': FaLaptopCode,
  link: FaLink, 'location-dot': FaLocationDot, 'magnifying-glass-chart': FaMagnifyingGlassChart, moon: FaMoon,
  'paper-plane': FaPaperPlane, 'pen-ruler': FaPenRuler, plus: FaPlus, qrcode: FaQrcode, robot: FaRobot,
  rocket: FaRocket, 'screwdriver-wrench': FaScrewdriverWrench, shop: FaShop, sun: FaSun, xmark: FaXmark,
  'css3-alt': FaCss3Alt, docker: FaDocker, 'facebook-f': FaFacebookF, 'git-alt': FaGitAlt, github: FaGithub,
  html5: FaHtml5, instagram: FaInstagram, js: FaJs, 'linkedin-in': FaLinkedinIn, linux: FaLinux, 'node-js': FaNodeJs,
  php: FaPhp, react: FaReact,
}

/** `c` accepts Font Awesome style names, e.g. "fa-solid fa-code grad-text". */
export function Icon({ c, className = '' }: { c: string; className?: string }) {
  const tokens = c.split(' ')
  const name = tokens.find((t) => t.startsWith('fa-') && t !== 'fa-solid' && t !== 'fa-brands')?.slice(3) ?? ''
  const Cmp = icons[name]
  if (!Cmp) return null
  const grad = tokens.includes('grad-text')
  return (
    <Cmp
      aria-hidden="true"
      focusable="false"
      className={`icon ${className}`}
      style={grad ? { fill: 'url(#brand-gradient)' } : undefined}
    />
  )
}
