import ProjectPreview from '../Components/Projects/ProjectPreview';
import { ProjectsData } from '../Data/ProjectsData';
export default function Projects() {
  return <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-28 sm:px-8"><h1 className="text-4xl font-bold text-[#15334c]">Our Projects</h1><p className="mt-1 text-slate-600">Explore our infrastructure consultancy assignments.</p><div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{ProjectsData.map(project => <ProjectPreview key={project.id} project={project} />)}</div></section>;
}
