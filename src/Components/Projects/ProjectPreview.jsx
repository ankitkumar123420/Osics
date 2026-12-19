import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, CircleCheck } from 'lucide-react';

const ProjectPreview = ({ project, featured = false }) => (
  <article className="h-full min-w-0">
    <Link to={`/projects/${project.slug}`} className={`group relative isolate flex h-full overflow-hidden rounded-2xl bg-[#15334c] text-white shadow-lg outline-offset-4 focus-visible:outline-2 focus-visible:outline-blue-600 ${featured ? 'min-h-[340px] lg:min-h-[560px]' : 'min-h-[250px] lg:min-h-[268px]'}`}>
      <img src={project.image} alt={project.alt} loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-[#071b2d] via-[#071b2d]/55 to-black/10" />
      <span aria-hidden="true" className="absolute right-4 top-4 flex size-12 items-center justify-center rounded-full bg-white text-[#15334c] shadow-lg transition-all duration-300 [@media(hover:hover)_and_(pointer:fine)]:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:scale-75 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 group-hover:bg-cyan-300 motion-reduce:transition-none"><ArrowUpRight size={24} /></span>
      <div className={`mt-auto w-full ${featured ? 'p-5 sm:p-8 lg:p-9' : 'p-5 sm:p-6'}`}>
        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">{project.category}</p>
        <h3 className={`mt-2 font-bold leading-tight ${featured ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-xl sm:text-2xl'}`}>{project.title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-200"><MapPin size={16} aria-hidden="true" />{project.location}</p>
        {featured && <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-100 sm:text-base">{project.assignment}</p>}
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-white/25 pt-3">
          <div><p className="text-xs text-slate-200">Total project cost</p><p className={`font-bold text-cyan-200 ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>₹{project.projectCost} Cr</p></div>
          {featured && <p className="text-sm font-medium">{project.schemeCount} Multi Village Schemes</p>}
        </div>
        <div aria-hidden="true" className="mt-3 h-1 w-12 rounded-full bg-linear-to-r from-blue-500 via-cyan-400 to-yellow-400 transition-[width] duration-500 group-hover:w-full motion-reduce:transition-none" />
      </div>
    </Link>
  </article>
);
export default ProjectPreview;
