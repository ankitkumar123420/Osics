import { useMemo, useState } from "react";

import ApplicationsHeader from "../../Components/Admin/Applications/ApplicationsHeader";
import ApplicationStats from "../../Components/Admin/Applications/ApplicationStats";
import ApplicationFilters from "../../Components/Admin/Applications/ApplicationFilters";
import ApplicationsTable from "../../Components/Admin/Applications/ApplicationsTable";
import ApplicationDetailsModal from "../../Components/Admin/Applications/ApplicationDetailsModal";
import ApplicationStatusModal from "../../Components/Admin/Applications/ApplicationStatusModal";
import DeleteApplicationModal from "../../Components/Admin/Applications/DeleteApplicationModal";

import {
  APPLICATION_STATUS,
  canUpdateApplicationStatus,
  canDeleteApplication,
  canReviewAgain,
} from "../../Data/applicationWorkflow";

const PAGE_SIZE = 10;

const initialFilters = {
  search: "",
  position: "",
  experience: "",
  status: "",
};

const ManageApplications = () => {
  // APPLICATION DATA
  // Will be populated from the backend during API integration.
  const [applications] = useState([]);

  // API CONNECTION STATES
  const loading = false;
  const connected = false;
  const error = "";

  // FILTERS AND PAGINATION
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);

  // MODAL STATES
  const [selectedApplication, setSelectedApplication] =
    useState(null);

  const [statusApplication, setStatusApplication] =
    useState(null);

  const [deleteApplication, setDeleteApplication] =
    useState(null);

  // APPLICATION STATISTICS
  const stats = useMemo(() => {
    // Do not display misleading zero counts
    // when the backend is not connected.
    if (!connected) return {};

    const result = {
      total: applications.length,
      new: 0,
      shortlisted: 0,
      rejected: 0,
      hired: 0,
    };

    applications.forEach((application) => {
      const status = String(
        application.status ?? ""
      ).toLowerCase();

      if (Object.values(APPLICATION_STATUS).includes(status)) {
        result[status] += 1;
      }
    });

    return result;
  }, [applications, connected]);

  // AVAILABLE JOB POSITIONS
  const positions = useMemo(() => {
    return [
      ...new Set(
        applications
          .map((application) => application.position)
          .filter(Boolean)
      ),
    ].sort();
  }, [applications]);

  // HANDLE FILTER CHANGES
  const handleFilterChange = (nextFilters) => {
    setFilters(nextFilters);
    setPage(1);
  };

  // FILTER APPLICATIONS
  const filteredApplications = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    return applications.filter((application) => {
      const matchesSearch =
        !search ||
        [
          application.fullName,
          application.email,
          application.phone,
        ].some((value) =>
          String(value ?? "")
            .toLowerCase()
            .includes(search)
        );

      const matchesPosition =
        !filters.position ||
        application.position === filters.position;

      const matchesExperience =
        !filters.experience ||
        application.experience === filters.experience;

      const matchesStatus =
        !filters.status ||
        String(application.status ?? "").toLowerCase() ===
          filters.status;

      return (
        matchesSearch &&
        matchesPosition &&
        matchesExperience &&
        matchesStatus
      );
    });
  }, [applications, filters]);

  // PAGINATION
  const totalApplications = filteredApplications.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalApplications / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedApplications = filteredApplications.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const hasActiveFilters =
    Object.values(filters).some(Boolean);

  // VIEW APPLICATION DETAILS
  const handleViewApplication = (application) => {
    setStatusApplication(null);
    setDeleteApplication(null);
    setSelectedApplication(application);
  };

  const handleCloseDetails = () => {
    setSelectedApplication(null);
  };

  // OPEN UPDATE STATUS MODAL
  const handleUpdateStatus = (application) => {
    const status = String(
      application.status ?? ""
    ).toLowerCase();

    if (
      status !== APPLICATION_STATUS.NEW &&
      status !== APPLICATION_STATUS.SHORTLISTED
    ) {
      return;
    }

    setSelectedApplication(null);
    setDeleteApplication(null);
    setStatusApplication(application);
  };

  const handleCloseStatus = () => {
    setStatusApplication(null);
  };

  // REVIEW REJECTED APPLICATION AGAIN
  const handleReviewAgain = (application) => {
    if (!canReviewAgain(application.status)) {
      return;
    }

    setSelectedApplication(null);
    setDeleteApplication(null);
    setStatusApplication(application);
  };

  // CONFIRM STATUS CHANGE
  const handleConfirmStatus = async (
    applicationId,
    newStatus
  ) => {
    if (!connected) {
      throw new Error(
        "Application status API is not connected yet."
      );
    }

    const application = applications.find(
      (item) => item.id === applicationId
    );

    if (!application) {
      throw new Error("Application not found.");
    }

    if (
      !canUpdateApplicationStatus(
        application.status,
        newStatus
      )
    ) {
      throw new Error(
        "This recruitment status change is not permitted."
      );
    }

    // TODO: Connect the actual status update API.
    throw new Error(
      "Application status update API is not implemented yet."
    );
  };

  // OPEN DELETE CONFIRMATION
  const handleDeleteApplication = (application) => {
    if (!canDeleteApplication(application.status)) {
      return;
    }

    setSelectedApplication(null);
    setStatusApplication(null);
    setDeleteApplication(application);
  };

  const handleCloseDelete = () => {
    setDeleteApplication(null);
  };

  // CONFIRM APPLICATION DELETION
  const handleConfirmDelete = async (applicationId) => {
    if (!connected) {
      throw new Error(
        "Application deletion API is not connected yet."
      );
    }

    const application = applications.find(
      (item) => item.id === applicationId
    );

    if (!application) {
      throw new Error("Application not found.");
    }

    if (!canDeleteApplication(application.status)) {
      throw new Error(
        "Only rejected applications can be deleted."
      );
    }

    // TODO: Connect the actual deletion API.
    throw new Error(
      "Application deletion API is not implemented yet."
    );
  };

  return (
    <div className="min-w-0 space-y-6">
      {/* PAGE HEADER */}
      <ApplicationsHeader loading={loading} />

      {/* RECRUITMENT STATISTICS */}
      <ApplicationStats
        stats={stats}
        loading={loading}
      />

      {/* SEARCH AND FILTERS */}
      <ApplicationFilters
        filters={filters}
        setFilters={handleFilterChange}
        positions={positions}
      />

      {/* APPLICATIONS TABLE */}
      <ApplicationsTable
        applications={paginatedApplications}
        loading={loading}
        connected={connected}
        error={error}
        page={currentPage}
        pageSize={PAGE_SIZE}
        totalApplications={totalApplications}
        hasActiveFilters={hasActiveFilters}
        onPageChange={setPage}
        onView={handleViewApplication}
        onUpdateStatus={handleUpdateStatus}
        onReviewAgain={handleReviewAgain}
        onDelete={handleDeleteApplication}
      />

      {/* APPLICATION DETAILS MODAL */}
      {selectedApplication && (
        <ApplicationDetailsModal
          key={selectedApplication.id}
          application={selectedApplication}
          onClose={handleCloseDetails}
          onUpdateStatus={handleUpdateStatus}
          onReviewAgain={handleReviewAgain}
          onDelete={handleDeleteApplication}
        />
      )}

      {/* STATUS UPDATE / REVIEW AGAIN MODAL */}
      {statusApplication && (
        <ApplicationStatusModal
          key={statusApplication.id}
          application={statusApplication}
          onClose={handleCloseStatus}
          onConfirm={handleConfirmStatus}
        />
      )}

      {/* DELETE APPLICATION MODAL */}
      {deleteApplication && (
        <DeleteApplicationModal
          key={deleteApplication.id}
          application={deleteApplication}
          onClose={handleCloseDelete}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
};

export default ManageApplications;