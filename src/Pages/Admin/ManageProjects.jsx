import { useMemo, useState } from "react";

import ProjectsHeader from "../../Components/Admin/Projects/ProjectsHeader";
import ProjectFilters from "../../Components/Admin/Projects/ProjectFilters";
import ProjectsTable from "../../Components/Admin/Projects/ProjectsTable";
import DeleteProjectModal from "../../Components/Admin/Projects/DeleteProjectModal";

const PAGE_SIZE = 10;

const ManageProjects = () => {
  const [projects] = useState([
  // {
  //   id: 1,
  //   title: "Delhi–Mumbai Expressway Development",
  //   sector: "Expressways & Highways",
  //   location: "Rajasthan, India",
  //   status: "ongoing",
  //   image: "",
  // },
  // {
  //   id: 2,
  //   title: "Ganga River Bridge Construction",
  //   sector: "Bridges & Structures",
  //   location: "Bihar, India",
  //   status: "completed",
  //   image: "",
  // },
  // {
  //   id: 3,
  //   title: "Himalayan Road Tunnel Project",
  //   sector: "Tunnels",
  //   location: "Himachal Pradesh, India",
  //   status: "ongoing",
  //   image: "",
  // },
  // {
  //   id: 4,
  //   title: "Gurugram Commercial Complex",
  //   sector: "Building and Architecture",
  //   location: "Haryana, India",
  //   status: "completed",
  //   image: "",
  // },
  // {
  //   id: 5,
  //   title: "Regional Railway Corridor Development",
  //   sector: "Railways",
  //   location: "Uttar Pradesh, India",
  //   status: "draft",
  //   image: "",
  // },
  // {
  //   id: 6,
  //   title: "Jaipur Airport Infrastructure Expansion",
  //   sector: "Airports",
  //   location: "Rajasthan, India",
  //   status: "ongoing",
  //   image: "",
  // },
  // {
  //   id: 7,
  //   title: "Urban Water Supply Development",
  //   sector: "Water Resources",
  //   location: "Madhya Pradesh, India",
  //   status: "completed",
  //   image: "",
  // },
  // {
  //   id: 8,
  //   title: "Environmental Impact Assessment",
  //   sector: "Environment",
  //   location: "New Delhi, India",
  //   status: "draft",
  //   image: "",
  // },
]);

  const [filters, setFilters] = useState({
    search: "",
    sector: "",
    status: "",
  });

  const [page, setPage] = useState(1);

  // Store the project selected for deletion.
  const [selectedProject, setSelectedProject] = useState(null);

  const loading = false;
  const connected = false;

  // Reset pagination when filters change.
  const handleFilterChange = (nextFilters) => {
    setFilters(nextFilters);
    setPage(1);
  };

  const hasActiveFilters = Boolean(
    filters.search.trim() ||
    filters.sector ||
    filters.status
  );

  // Filter projects.
  const filteredProjects = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesSearch =
        !search ||
        (project.title || "").toLowerCase().includes(search) ||
        (project.location || "").toLowerCase().includes(search);

      const matchesSector =
        !filters.sector ||
        project.sector === filters.sector;

      const matchesStatus =
        !filters.status ||
        project.status?.toLowerCase() === filters.status;

      return (
        matchesSearch &&
        matchesSector &&
        matchesStatus
      );
    });
  }, [projects, filters]);

  // Pagination.
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return filteredProjects.slice(
      startIndex,
      startIndex + PAGE_SIZE
    );
  }, [filteredProjects, currentPage]);

  // Open delete confirmation.
  const handleDeleteClick = (project) => {
    setSelectedProject(project);
  };

  // Close delete confirmation.
  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  // Actual deletion will be connected to FastAPI later.
  const handleConfirmDelete = async (projectId) => {
    throw new Error(
      "Project deletion API is not connected yet."
    );
  };

  return (
    <div className="min-w-0 space-y-6">
      <ProjectsHeader />

      <ProjectFilters
        filters={filters}
        setFilters={handleFilterChange}
      />

      <ProjectsTable
        projects={paginatedProjects}
        loading={loading}
        connected={connected}
        page={currentPage}
        pageSize={PAGE_SIZE}
        totalProjects={filteredProjects.length}
        onPageChange={setPage}
        hasActiveFilters={hasActiveFilters}
        onDelete={handleDeleteClick}
      />

      {selectedProject && (
        <DeleteProjectModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={handleCloseModal}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
};

export default ManageProjects;