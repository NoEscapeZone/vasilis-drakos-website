import { Icon } from './icon'

const items = [
  ['fa-brands fa-react', 'React'], ['fa-brands fa-js', 'JavaScript'], ['fa-brands fa-node-js', 'Node.js'],
  ['fa-brands fa-php', 'PHP'], ['fa-brands fa-html5', 'HTML5'], ['fa-brands fa-css3-alt', 'CSS3'],
  ['fa-brands fa-docker', 'Docker'], ['fa-brands fa-git-alt', 'Git'], ['fa-brands fa-linux', 'Linux'],
  ['fa-solid fa-database', 'SQL'],
]

export function Marquee() {
  const doubled = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {doubled.map(([icon, label], i) => (
          <span key={i}><Icon c={`${icon} grad-text`} /> {label}</span>
        ))}
      </div>
    </div>
  )
}
