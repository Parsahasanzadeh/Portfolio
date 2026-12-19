import SectionHeading from '../../Components/SectionHeading/SectionHeading'
import ProjectCrad from '../../Components/ProjectCard/ProjectCrad'

export default function Projects() {
  return (
    <div className="px-8" id="projects">
      <SectionHeading title={'ls projects'} />
      <div className="box-border grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCrad />
        <ProjectCrad />
        <ProjectCrad />
        <ProjectCrad />
      </div>
    </div>
  )
}
