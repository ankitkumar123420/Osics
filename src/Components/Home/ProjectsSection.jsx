import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FeaturedProject from '../Projects/FeaturedProject';
import ProjectPreview from '../Projects/ProjectPreview';
import { ProjectsData } from '../../Data/ProjectsData';
gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const [featured, ...others] = ProjectsData.filter(p => p.featured).slice(0, 3);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.project-reveal', { y: 24 }, { y: 0, duration: .8, stagger: .12, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true } });
    });
    return () => mm.revert();
  }, { scope: sectionRef });
  if (!featured) return null;
  return (
    <section ref={sectionRef} aria-labelledby="projects-heading" className="relative isolate overflow-hidden border-y border-blue-100 bg-linear-to-b from-white via-slate-50 to-white py-12 sm:py-14 lg:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]" style={{backgroundImage:'linear-gradient(#15334c 1px, transparent 1px), linear-gradient(90deg, #15334c 1px, transparent 1px)',backgroundSize:'45px 45px'}} />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <header className="project-reveal mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-700"><span className="h-[3px] w-9 bg-linear-to-r from-blue-700 to-cyan-400" />Engineering Impact<span className="h-[3px] w-9 bg-linear-to-r from-cyan-400 to-blue-700" /></div>
          <h2 id="projects-heading" className="mt-2 text-3xl font-bold tracking-tight text-[#15334c] sm:text-4xl lg:text-5xl">Our Landmark <span className="bg-linear-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">Projects</span></h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base lg:text-lg">Transforming engineering expertise into meaningful infrastructure.</p>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-linear-to-r from-blue-700 via-cyan-400 to-yellow-400" />
        </header>
        <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-6">
          <div className="project-reveal min-w-0"><FeaturedProject project={featured} /></div>
          <div className="grid min-w-0 gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:auto-rows-fr lg:gap-6">
            {others.map(project => <div key={project.id} className="project-reveal min-w-0"><ProjectPreview project={project} /></div>)}
          </div>
        </div>
        <div className="mt-7 flex justify-center"><Link to="/projects" className="inline-flex items-center gap-3 rounded-lg bg-linear-to-r from-[#15334c] to-blue-700 px-7 py-3.5 font-semibold text-white hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">View All Projects <ArrowRight size={19} aria-hidden="true" /></Link></div>
      </div>
    </section>
  );
}
