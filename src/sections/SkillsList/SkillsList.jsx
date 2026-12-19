import SectionHeading from '../../Components/SectionHeading/SectionHeading'

const skills = ['HTML', 'CSS', 'Tailwindcss', 'JS', 'React.js']

export default function SkillsList() {
  return (
    <div className="mb-6 px-8" id="skills">
      <SectionHeading title={'skills --list'} />
      <div>
        {skills.map((skill) => {
          return (
            <span key={skill} className="me-4 text-lg text-mint">
              .{skill}
            </span>
          )
        })}
      </div>
    </div>
  )
}
