import content from '../../data/content.json'
import MountainScene from '../MountainScene/MountainScene'

export default function Hero() {
  const { title, subtitle } = content.hero

  return (
    <section className="relative overflow-hidden rounded-2xl border border-line bg-sky">
      <div className="flex flex-col gap-3 p-6 md:absolute md:top-9 md:left-10 md:max-w-md md:p-0">
        <p className="text-mint">$ whoami</p>
        <h1 className="font-display text-4xl leading-tight md:text-5xl">
          {title}
          <span aria-hidden="true" className="animate-blink text-accent">
            _
          </span>
        </h1>
        <p>{subtitle}</p>
      </div>
      <MountainScene />
    </section>
  )
}
