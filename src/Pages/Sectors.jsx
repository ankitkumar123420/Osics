// this page contains the normal home page one

import { Link } from "react-router-dom";

import SectorCard from "../Components/Sectors/SectorCard";
import { sectorsData } from "../Data/sectorsData";

const Sectors = () => {
  return (
    <section className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">

        <nav
          aria-label="Breadcrumb"
          className="mb-6 text-sm text-slate-600"
        >
          <Link
            to="/"
            className="hover:text-blue-700"
          >
            Home
          </Link>

          <span aria-hidden="true"> / </span>

          <span aria-current="page">
            Sectors
          </span>
        </nav>

        <h1 className="text-4xl font-bold text-[#15334c] md:text-5xl">
          Our Infrastructure Sectors
        </h1>

        <p className="mt-5 max-w-2xl leading-relaxed text-slate-600">
          Explore the infrastructure sectors supported by
          OSICS engineering consultancy.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sectorsData.map((sector) => (
            <SectorCard
              key={sector.id}
              sector={sector}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Sectors;