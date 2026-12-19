import SectionHeading from '../../Components/SectionHeading/SectionHeading'

const links = [
  { label: 'contact label', url: '[https//:link]' },
  { label: 'contact label', url: '[https//:link]' },
  { label: 'contact label', url: '[https//:link]' },
]

export default function Contact() {
  return (
    <div className="px-8" id="contact">
      <SectionHeading title={'contact Parsa'} />
      <div className="rounded-2xl border border-line bg-card p-8">
        {links.map((link) => {
          return (
            <div key={link.label} className="m-2 text-lg">
              <span className="font-bold text-accent">{link.label}: </span>
              <a href={link.url}>{link.url}</a>
            </div>
          )
        })}
      </div>
    </div>
  )
}
