import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  FolderKanban,
  Building2,
  MapPin,
  UserRound,
  ImagePlus,
  UploadCloud,
  ChevronDown,
  FileText,
  X,
  Save,
  ArrowLeft,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

const sectors = [
  "Expressways & Highways",
  "Tunnels",
  "Bridges & Structures",
  "Building and Architecture",
  "Railways",
  "Airports",
  "Water Resources",
  "Environment",
  "Geotechnical",
];

const statuses = [
  { label: "Ongoing", value: "ongoing" },
  { label: "Completed", value: "completed" },
  { label: "Draft", value: "draft" },
];

const allowedImageTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const inputClasses = `
  w-full min-h-11 rounded-xl
  border border-slate-200
  bg-slate-50/80
  px-4 py-2.5
  text-sm text-[#063D4E]
  outline-none transition-all duration-300
  placeholder:text-slate-400
  hover:border-[#087F9C]/30
  focus:border-[#087F9C]
  focus:bg-white
  focus:ring-4 focus:ring-[#087F9C]/10
`;

const labelClasses = `
  mb-2 block text-sm font-semibold
  text-[#063D4E]
`;

const FieldError = ({ message }) => {
  if (!message) return null;

  return (
    <p
      role="alert"
      className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
    >
      <AlertCircle size={13} aria-hidden="true" />
      {message}
    </p>
  );
};

const ProjectForm = ({
  mode = "add",
  initialData = {},
  onSubmit,
  submitting = false,
}) => {
  const isEdit = mode === "edit";
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState(() => ({
    title: initialData.title || "",
    sector: initialData.sector || "",
    location: initialData.location || "",
    client: initialData.client || "",
    status: initialData.status || "ongoing",
    description: initialData.description || "",
  }));

  const [imageFile, setImageFile] = useState(null);

  const [existingImage, setExistingImage] = useState(
    initialData.image || ""
  );

  const [previewUrl, setPreviewUrl] = useState("");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [saving, setSaving] = useState(false);

  const busy = submitting || saving;

  const imagePreview = previewUrl || existingImage;

  // Create and clean up the temporary image preview.
  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);

    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  // Update individual form fields.
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSubmitError("");
  };

  // Validate and select an image.
  const handleImage = (file) => {
    if (!file || busy) return;

    if (!allowedImageTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        image: "Please select a JPG, PNG or WebP image.",
      }));

      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setErrors((prev) => ({
        ...prev,
        image: "Image size must not exceed 5 MB.",
      }));

      return;
    }

    setImageFile(file);

    setErrors((prev) => ({
      ...prev,
      image: "",
    }));

    setSubmitError("");
  };

  // Remove the selected or existing image.
  const removeImage = () => {
    setImageFile(null);
    setExistingImage("");
    setPreviewUrl("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Drag-and-drop image upload.
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    if (busy) return;

    const file = e.dataTransfer.files?.[0];

    handleImage(file);
  };

  // Validate the complete form.
  const validateForm = () => {
    const newErrors = {};

    if (formData.title.trim().length < 3) {
      newErrors.title =
        "Enter a project name with at least 3 characters.";
    }

    if (!sectors.includes(formData.sector)) {
      newErrors.sector = "Please select a sector.";
    }

    if (formData.location.trim().length < 2) {
      newErrors.location = "Please enter a valid location.";
    }

    if (!statuses.some((item) => item.value === formData.status)) {
      newErrors.status = "Please select a valid status.";
    }

    if (formData.description.trim().length < 20) {
      newErrors.description =
        "Description must contain at least 20 characters.";
    }

    if (!imageFile && !existingImage) {
      newErrors.image = "Please upload a project image.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit project details.
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (busy) return;

    setSubmitError("");

    if (!validateForm()) return;

    if (!onSubmit) {
      setSubmitError(
        "Project management API is not connected yet."
      );

      return;
    }

    const projectData = {
      ...formData,
      title: formData.title.trim(),
      location: formData.location.trim(),
      client: formData.client.trim(),
      description: formData.description.trim(),
      imageFile,
      existingImage,
    };

    try {
      setSaving(true);

      await onSubmit(projectData);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to save the project. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="min-w-0 space-y-5"
    >
      <fieldset disabled={busy} className="min-w-0 space-y-5">
        <div
          className="
            grid min-w-0 grid-cols-1 items-start gap-5
            xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]
          "
        >
          {/* =====================================
              PROJECT DETAILS
          ===================================== */}

          <section
            aria-labelledby="project-details-title"
            className="
              min-w-0 rounded-2xl
              border border-slate-200/80
              bg-white p-4 sm:p-6
              shadow-[0_4px_20px_rgba(3,47,64,0.04)]
            "
          >
            {/* Section heading */}
            <div className="mb-6 flex items-center gap-3">
              <div
                className="
                  flex h-11 w-11 shrink-0
                  items-center justify-center
                  rounded-xl bg-[#087F9C]/10
                  text-[#087F9C]
                "
              >
                <FolderKanban size={22} aria-hidden="true" />
              </div>

              <div>
                <h2
                  id="project-details-title"
                  className="text-lg font-bold text-[#063D4E]"
                >
                  Project Details
                </h2>

                <p className="mt-0.5 text-xs text-slate-500">
                  Enter the basic information about the project.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {/* Project name */}
              <div>
                <label
                  htmlFor="project-title"
                  className={labelClasses}
                >
                  Project Name
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <input
                  id="project-title"
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter project name"
                  required
                  maxLength={200}
                  aria-invalid={Boolean(errors.title)}
                  className={inputClasses}
                />

                <FieldError message={errors.title} />
              </div>

              {/* Sector and status */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="form-project-sector"
                    className={labelClasses}
                  >
                    Sector
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <select
                      id="form-project-sector"
                      name="sector"
                      value={formData.sector}
                      onChange={handleChange}
                      required
                      aria-invalid={Boolean(errors.sector)}
                      className={`${inputClasses} appearance-none pr-10`}
                    >
                      <option value="">Select Sector</option>

                      {sectors.map((sector) => (
                        <option key={sector} value={sector}>
                          {sector}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={17}
                      aria-hidden="true"
                      className="
                        pointer-events-none absolute
                        top-1/2 right-3 -translate-y-1/2
                        text-slate-400
                      "
                    />
                  </div>

                  <FieldError message={errors.sector} />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="form-project-status"
                    className={labelClasses}
                  >
                    Project Status
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <select
                      id="form-project-status"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      required
                      aria-invalid={Boolean(errors.status)}
                      className={`${inputClasses} appearance-none pr-10`}
                    >
                      {statuses.map((status) => (
                        <option
                          key={status.value}
                          value={status.value}
                        >
                          {status.label}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={17}
                      aria-hidden="true"
                      className="
                        pointer-events-none absolute
                        top-1/2 right-3 -translate-y-1/2
                        text-slate-400
                      "
                    />
                  </div>

                  <FieldError message={errors.status} />
                </div>
              </div>

              {/* Location */}
              <div>
                <label
                  htmlFor="project-location"
                  className={labelClasses}
                >
                  Project Location
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <div className="relative">
                  <MapPin
                    size={18}
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute
                      top-1/2 left-3.5 -translate-y-1/2
                      text-slate-400
                    "
                  />

                  <input
                    id="project-location"
                    name="location"
                    type="text"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, State, Country"
                    required
                    maxLength={200}
                    aria-invalid={Boolean(errors.location)}
                    className={`${inputClasses} pl-10`}
                  />
                </div>

                <FieldError message={errors.location} />
              </div>

              {/* Client name */}
              <div>
                <label
                  htmlFor="project-client"
                  className={labelClasses}
                >
                  Client Name

                  <span className="ml-2 text-xs font-normal text-slate-400">
                    Optional
                  </span>
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute
                      top-1/2 left-3.5 -translate-y-1/2
                      text-slate-400
                    "
                  />

                  <input
                    id="project-client"
                    name="client"
                    type="text"
                    value={formData.client}
                    onChange={handleChange}
                    placeholder="Enter client or organization name"
                    maxLength={200}
                    className={`${inputClasses} pl-10`}
                  />
                </div>
              </div>

              {/* Project description */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="project-description"
                    className={labelClasses}
                  >
                    Project Description
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <span className="text-xs tabular-nums text-slate-400">
                    {formData.description.length}/3000
                  </span>
                </div>

                <textarea
                  id="project-description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the project, its scope and key details..."
                  rows={6}
                  maxLength={3000}
                  required
                  aria-invalid={Boolean(errors.description)}
                  className={`${inputClasses} resize-y leading-relaxed`}
                />

                <FieldError message={errors.description} />
              </div>
            </div>
          </section>

          {/* =====================================
              PROJECT IMAGE
          ===================================== */}

          <div className="min-w-0 space-y-5">
            <section
              aria-labelledby="project-image-title"
              className="
                rounded-2xl border border-slate-200/80
                bg-white p-4 sm:p-6
                shadow-[0_4px_20px_rgba(3,47,64,0.04)]
              "
            >
              <div className="mb-5 flex items-center gap-3">
                <div
                  className="
                    flex h-11 w-11 shrink-0
                    items-center justify-center
                    rounded-xl bg-[#087F9C]/10
                    text-[#087F9C]
                  "
                >
                  <ImagePlus size={22} aria-hidden="true" />
                </div>

                <div>
                  <h2
                    id="project-image-title"
                    className="text-lg font-bold text-[#063D4E]"
                  >
                    Project Image
                  </h2>

                  <p className="mt-0.5 text-xs text-slate-500">
                    Upload the main project photograph.
                  </p>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                aria-label="Upload project image"
                onChange={(e) => {
                  handleImage(e.target.files?.[0]);
                  e.target.value = "";
                }}
                className="hidden"
              />

              {imagePreview ? (
                /* Image preview */
                <div>
                  <div
                    className="
                      relative aspect-video overflow-hidden
                      rounded-xl border border-slate-200
                      bg-slate-100
                    "
                  >
                    <img
                      src={imagePreview}
                      alt="Selected project image preview"
                      className="h-full w-full object-contain"
                    />

                    <button
                      type="button"
                      onClick={removeImage}
                      aria-label="Remove project image"
                      className="
                        absolute top-3 right-3
                        flex h-9 w-9 cursor-pointer
                        items-center justify-center
                        rounded-lg bg-white/90
                        text-red-600 shadow-md
                        transition-colors hover:bg-red-50
                        focus-visible:outline-2
                        focus-visible:outline-red-500
                      "
                    >
                      <X size={18} aria-hidden="true" />
                    </button>
                  </div>

                  {imageFile && (
                    <div className="mt-3 min-w-0">
                      <p className="truncate text-sm font-medium text-[#063D4E]">
                        {imageFile.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {(imageFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="
                      mt-4 flex w-full cursor-pointer
                      items-center justify-center gap-2
                      rounded-xl border border-slate-200
                      px-4 py-2.5 text-sm font-semibold
                      text-[#07566B] transition-colors
                      hover:bg-[#087F9C]/5
                      focus-visible:outline-2
                      focus-visible:outline-[#087F9C]
                    "
                  >
                    <UploadCloud size={17} aria-hidden="true" />
                    Replace Image
                  </button>
                </div>
              ) : (
                /* Drag and drop upload area */
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`
                    group flex min-h-[220px] w-full
                    cursor-pointer flex-col
                    items-center justify-center
                    rounded-xl border-2 border-dashed
                    px-4 py-8 text-center
                    transition-all duration-300
                    focus-visible:outline-2
                    focus-visible:outline-[#087F9C]
                    ${
                      isDragging
                        ? "border-[#087F9C] bg-[#087F9C]/10"
                        : "border-slate-200 bg-slate-50 hover:border-[#087F9C]/40 hover:bg-[#087F9C]/5"
                    }
                  `}
                >
                  <div
                    className="
                      mb-4 flex h-14 w-14
                      items-center justify-center
                      rounded-2xl bg-[#087F9C]/10
                      text-[#087F9C]
                      transition-transform duration-300
                      motion-safe:group-hover:scale-110
                    "
                  >
                    <UploadCloud size={28} aria-hidden="true" />
                  </div>

                  <span className="text-sm font-semibold text-[#07566B]">
                    Click to upload
                  </span>

                  <span className="mt-1 text-xs text-slate-500">
                    or drag and drop your image
                  </span>

                  <span className="mt-3 text-[11px] text-slate-400">
                    JPG, PNG or WebP · Maximum 5 MB
                  </span>
                </button>
              )}

              <FieldError message={errors.image} />
            </section>

            {/* Image guidelines */}
            <section
              className="
                rounded-2xl border border-[#087F9C]/10
                bg-[#087F9C]/5 p-5
              "
            >
              <div className="flex items-center gap-2">
                <FileText
                  size={18}
                  className="text-[#087F9C]"
                  aria-hidden="true"
                />

                <h3 className="text-sm font-semibold text-[#063D4E]">
                  Image Guidelines
                </h3>
              </div>

              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-slate-600">
                <li>Use clear, high-quality project photographs.</li>
                <li>Landscape images are recommended.</li>
                <li>Recommended resolution: 1600 × 900 pixels.</li>
                <li>WebP format is preferred for website performance.</li>
                <li>Avoid unnecessary watermarks and text overlays.</li>
              </ul>
            </section>
          </div>
        </div>
      </fieldset>

      {/* Submission error */}
      {submitError && (
        <div
          role="alert"
          className="
            flex items-center gap-2 rounded-xl
            border border-red-200 bg-red-50
            p-4 text-sm text-red-700
          "
        >
          <AlertCircle size={18} className="shrink-0" />
          {submitError}
        </div>
      )}

      {/* =====================================
          FORM ACTIONS
      ===================================== */}

      <div
        className="
          flex flex-col-reverse gap-3
          rounded-2xl border border-slate-200
          bg-white p-4
          sm:flex-row sm:items-center sm:justify-between
        "
      >
        <Link
          to="/admin/projects"
          className="
            inline-flex items-center justify-center gap-2
            rounded-xl border border-slate-200
            px-5 py-3 text-sm font-semibold
            text-slate-600 transition-colors
            hover:bg-slate-50
            focus-visible:outline-2
            focus-visible:outline-[#087F9C]
          "
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Cancel
        </Link>

        <button
          type="submit"
          disabled={busy}
          className="
            inline-flex items-center justify-center gap-2
            rounded-xl bg-linear-to-r
            from-[#07566B] to-[#087F9C]
            px-6 py-3 text-sm font-semibold text-white
            shadow-[0_5px_20px_rgba(8,127,156,0.20)]
            transition-all duration-300
            enabled:cursor-pointer
            enabled:hover:shadow-lg
            disabled:cursor-not-allowed
            disabled:opacity-60
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[#087F9C]
          "
        >
          {busy ? (
            <LoaderCircle
              size={18}
              aria-hidden="true"
              className="motion-safe:animate-spin"
            />
          ) : (
            <Save size={18} aria-hidden="true" />
          )}

          {busy
            ? "Saving Project..."
            : isEdit
              ? "Update Project"
              : "Save Project"}
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;