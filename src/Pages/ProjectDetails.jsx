import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, CircleCheck } from "lucide-react";
import { ProjectsData } from "../Data/ProjectsData";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = ProjectsData.find((p) => p.slug === slug);
  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = project?.seo?.title || "Project not found | OSICS Group";
    let meta = document.querySelector('meta[name="description"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    const previous = meta.getAttribute("content");
    meta.content =
      project?.seo?.description || "Explore OSICS infrastructure projects.";
    return () => {
      document.title = previousTitle;
      if (created) meta.remove();
      else if (previous === null) meta.removeAttribute("content");
      else meta.content = previous;
    };
  }, [project]);
  if (!project)
    return (
      <section className="mx-auto max-w-5xl px-5 py-24">
        <h1 className="text-3xl font-bold">Project not found</h1>
        <Link
          className="mt-4 inline-block text-blue-700 underline"
          to="/projects"
        >
          Back to projects
        </Link>
      </section>
    );
  return (
    <article className="bg-slate-50 text-[#15334c]">
      <header className="relative isolate flex min-h-[360px] items-end overflow-hidden bg-[#15334c] text-white sm:min-h-[460px]">
        <img
          src={project.image}
          alt={project.alt}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-[#071b2d] via-[#071b2d]/50 to-black/15"
        />
        <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-24 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm">
            <Link to="/" className="hover:underline">
              Home
            </Link>{" "}
            /{" "}
            <Link to="/projects" className="hover:underline">
              Projects
            </Link>
          </nav>
          <p className="font-semibold text-cyan-200">{project.category}</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 flex items-center gap-2">
            <MapPin size={18} aria-hidden="true" />
            {project.location}
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-16">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
            <section>
              <h2 className="text-2xl font-bold">Project Overview</h2>
              <p className="mt-3 leading-relaxed text-slate-700">
                {project.description}
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold">Project Coverage</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.schemes.map((s) => (
                  <li
                    key={s}
                    className="flex items-center gap-2 rounded-lg bg-blue-50 p-3"
                  >
                    <CircleCheck
                      size={18}
                      className="shrink-0 text-blue-700"
                      aria-hidden="true"
                    />
                    {s}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="text-2xl font-bold">Project Highlights</h2>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-xl border border-blue-100 bg-slate-50 p-4"
                  >
                    <dt className="text-sm text-slate-600">{h.label}</dt>
                    <dd className="mt-1 font-bold text-blue-800">{h.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
          <aside className="h-fit rounded-2xl bg-[#15334c] p-6 text-white">
            <h2 className="text-xl font-bold">Project at a Glance</h2>
            <dl className="mt-4 space-y-4">
              {[
                ["Status", project.status],
                ["Total project cost", `₹${project.projectCost} Crore`],
                ["Consultancy assignment", project.assignment],
                ["Project authority", project.authority],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-white/20 pb-3">
                  <dt className="text-sm text-cyan-200">{label}</dt>
                  <dd className="mt-1 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
        <Link
          to="/projects"
          className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 hover:underline"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          All Projects
        </Link>
      </div>
    </article>
  );
}
