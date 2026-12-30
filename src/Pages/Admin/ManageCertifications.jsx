import { useState } from "react";

import CertificationsHeader from "../../Components/Admin/Certifications/CertificationsHeader";
import CertificationGrid from "../../Components/Admin/Certifications/CertificationGrid";
import CertificationFormModal from "../../Components/Admin/Certifications/CertificationFormModal";
import CertificationPreviewModal from "../../Components/Admin/Certifications/CertificationPreviewModal";
import DeleteCertificationModal from "../../Components/Admin/Certifications/DeleteCertificationModal";

const ManageCertifications = () => {
  // Certification data will come from the backend.
  const [certifications] = useState([]);

  // Add and edit modal states.
  const [formOpen, setFormOpen] = useState(false);

  const [selectedCertification, setSelectedCertification] =
    useState(null);

  // Preview modal state.
  const [previewCertification, setPreviewCertification] =
    useState(null);

  // Delete modal state.
  const [deleteCertification, setDeleteCertification] =
    useState(null);

  // Backend connection states.
  const loading = false;
  const connected = false;
  const error = "";

  // Open add modal.
  const handleAdd = () => {
    setSelectedCertification(null);
    setFormOpen(true);
  };

  // Open edit modal.
  const handleEdit = (certification) => {
    setSelectedCertification(certification);
    setFormOpen(true);
  };

  // Open preview modal.
  const handleView = (certification) => {
    setPreviewCertification(certification);
  };

  // Open delete modal.
  const handleDelete = (certification) => {
    setDeleteCertification(certification);
  };

  // Close add/edit modal.
  const handleCloseForm = () => {
    setFormOpen(false);
    setSelectedCertification(null);
  };

  // Close preview modal.
  const handleClosePreview = () => {
    setPreviewCertification(null);
  };

  // Close delete modal.
  const handleCloseDelete = () => {
    setDeleteCertification(null);
  };

  // Save certification - backend integration pending.
  const handleSaveCertification = async (certificationData) => {
    throw new Error(
      "Certification API is not connected yet."
    );
  };

  // Delete certification - backend integration pending.
  const handleConfirmDelete = async (certificationId) => {
    throw new Error(
      "Certification deletion API is not connected yet."
    );
  };

  return (
    <div className="min-w-0 space-y-6">
      {/* Page header */}
      <CertificationsHeader onAdd={handleAdd} />

      {/* Certification cards */}
      <CertificationGrid
        certifications={certifications}
        loading={loading}
        connected={connected}
        error={error}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onView={handleView}
        onDelete={handleDelete}
      />

      {/* Add and edit certification modal */}
      {formOpen && (
        <CertificationFormModal
          key={selectedCertification?.id ?? "new"}
          mode={selectedCertification ? "edit" : "add"}
          certification={selectedCertification}
          onClose={handleCloseForm}
          onSubmit={handleSaveCertification}
        />
      )}

      {/* Preview certification modal */}
      {previewCertification && (
        <CertificationPreviewModal
          key={previewCertification.id}
          certification={previewCertification}
          onClose={handleClosePreview}
        />
      )}

      {/* Delete certification modal */}
      {deleteCertification && (
        <DeleteCertificationModal
          key={deleteCertification.id}
          certification={deleteCertification}
          onClose={handleCloseDelete}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
};

export default ManageCertifications;