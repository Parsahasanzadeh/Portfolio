import SectionHeading from '../../Components/SectionHeading/SectionHeading'

export default function About() {
  return (
    <div className="px-8" id="about">
      <SectionHeading title={'cat about.md'} />
      <div className="rounded-2xl border border-line bg-card p-8">
        <p>
          I'm learning front-end development and I enjoy turning ideas into
          interfaces that feel simple. I care about readable code, KISS, YAGNI
          and single responsibility. Currently looking for my first junior role.
        </p>
      </div>
    </div>
  )
}
