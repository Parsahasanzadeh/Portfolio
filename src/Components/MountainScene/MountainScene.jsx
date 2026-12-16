import { useContext } from 'react'
import { ThemeContext } from '../../Context/ThemeContext/ThemeContext'

function Night() {
  const stars = [
    [620, 60],
    [700, 170],
    [770, 48],
    [960, 200],
    [990, 70],
    [540, 130],
    [420, 50],
  ]
  return (
    <g>
      <circle cx="860" cy="110" r="46" className="fill-[#f1eedc]" />
      <circle cx="882" cy="96" r="40" className="fill-sky" />
      <g className="fill-white">
        {stars.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />
        ))}
      </g>
    </g>
  )
}

function Day() {
  return (
    <g>
      <circle cx="860" cy="110" r="72" className="fill-[#ffe9a8]" />
      <circle cx="860" cy="110" r="46" className="fill-[#ffc53d]" />
      <g className="fill-white">
        <rect x="620" y="90" width="130" height="28" rx="14" />
        <rect x="650" y="70" width="70" height="40" rx="20" />
      </g>
    </g>
  )
}

export default function MountainScene() {
  const { theme } = useContext(ThemeContext)

  return (
    <svg
      viewBox="0 0 1060 520"
      role="img"
      aria-label="Mountain landscape with trees and a cabin"
      className="scene block h-auto w-full"
    >
      {/* لایه‌ها از عقب به جلو */}
      <rect width="1060" height="520" className="fill-sky" />
      {theme === 'night' ? <Night /> : <Day />}

      <polygon
        points="0,400 190,210 330,340 520,170 700,360 880,230 1060,370 1060,520 0,520"
        className="fill-far"
      />
      <polygon
        points="520,170 570,222 540,214 516,232 494,208 475,210"
        className="fill-snow"
      />
      <polygon
        points="190,210 232,250 204,246 184,262 166,234"
        className="fill-snow"
      />
      <polygon
        points="0,450 140,340 300,440 480,330 660,450 820,350 1060,460 1060,520 0,520"
        className="fill-near"
      />
      <polygon
        points="0,470 260,430 540,480 800,435 1060,475 1060,520 0,520"
        className="fill-ground"
      />

      <g className="fill-tree">
        <polygon points="90,400 120,480 60,480" />
        <polygon points="140,425 164,488 116,488" />
        <polygon points="940,390 972,470 908,470" />
        <polygon points="995,420 1018,480 972,480" />
      </g>

      {/* کلبه */}
      <rect x="760" y="440" width="70" height="46" fill="#8a5a44" />
      <polygon points="750,442 795,406 840,442" fill="#6e4636" />
      <rect x="778" y="456" width="18" height="18" fill="#ffd27a" />
    </svg>
  )
}
