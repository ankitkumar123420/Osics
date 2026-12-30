import { useEffect, useRef, useState } from "react";

import {
  Award,
  X,
  UploadCloud,
  ImagePlus,
  Save,
  LoaderCircle,
  AlertCircle,
  Pencil,
} from "lucide-react";

import gsap from "gsap";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const inputClasses = `
  w-full rounded-xl border border-slate-200
  bg-slate-50 px-4 py-3 text-sm
  text-[#063D4E] outline-none
  transition-all duration-300
  placeholder:text-slate-400
  hover:border-[#087F9C]/30
  focus:border-[#087F9C]
  focus:bg-white
  focus:ring-4 focus:ring-[#087F9C]/10
`;

const labelClasses = `
  mb-2 block text-sm font-semibold text-[#063D4E]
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

const CertificationFormModal = ({
  mode = "add",
  certification = null,
  onClose,
  onSubmit,
}) => {
  const dialogRef = useRef(null);
  const contentRef = useRef(null);
  const fileInputRef = useRef(null);

  const isEdit = mode === "edit";

  const [formData, setFormData] = useState(() => ({
    title: certification?.title || "",
    category: certification?.category || "",
    description: certification?.description || "",
  }));

  const [existingImage, setExistingImage] = useState(
    certification?.image || ""
  );

  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [saving, setSaving] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const imagePreview = previewUrl || existingImage;

  // Open modal and animate entrance.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const context = gsap.context(() => {
      if (
        !window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        gsap.fromTo(
          contentRef.current,
          {
            opacity: 0,
            scale: 0.96,
            y: 20,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.4,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }
    }, dialog);

    return () => {
      context.revert();

      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  // Generate temporary image preview.
  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);

    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  // Handle form input changes.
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

  // Validate uploaded image.
  const handleImage = (file) => {
    if (!file || saving) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        image: "Please select a JPG, PNG or WebP image.",
      }));

      return;
    }

    if (file.size === 0 || file.size > MAX_IMAGE_SIZE) {
      setErrors((prev) => ({
        ...prev,
        image: "Select a non-empty image smaller than 5 MB.",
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

  // Remove selected image.
  const removeImage = () => {
    setImageFile(null);
    setExistingImage("");
    setPreviewUrl("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Handle drag-and-drop.
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    if (saving) return;

    handleImage(e.dataTransfer.files?.[0]);
  };

  // Validate complete form.
  const validateForm = () => {
    const newErrors = {};

    if (formData.title.trim().length < 3) {
      newErrors.title =
        "Enter a title with at least 3 characters.";
    }

    if (formData.category.trim().length < 2) {
      newErrors.category =
        "Please enter a valid category.";
    }

    if (!imageFile && !existingImage) {
      newErrors.image =
        "Please upload a certificate image.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Close modal.
  const handleClose = () => {
    if (saving) return;

    onClose();
  };

  // Submit certification.
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    setSubmitError("");

    if (!validateForm()) return;

    if (!onSubmit) {
      setSubmitError(
        "Certification API is not connected yet."
      );

      return;
    }

    const certificationData = {
      title: formData.title.trim(),
      category: formData.category.trim(),
      description: formData.description.trim(),
      imageFile,
      existingImage,
    };

    try {
      setSaving(true);

      await onSubmit(certificationData);

      onClose();
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to save certification. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="certification-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      className="
        fixed inset-0 m-auto
        max-h-[calc(100dvh-2rem)]
        w-[calc(100%-2rem)] max-w-[620px]
        overflow-y-auto rounded-2xl
        border-0 bg-transparent p-0
        shadow-2xl
        backdrop:bg-[#032F40]/45
        backdrop:backdrop-blur-sm
      "
    >
      <div
        ref={contentRef}
        className="overflow-hidden rounded-2xl bg-white"
      >
        {/* =====================================
            MODAL HEADER
        ===================================== */}

        <header
          className="
            relative border-b border-slate-100
            bg-linear-to-br
            from-white to-[#E5F4F7]
            p-5 sm:p-6
          "
        >
          <button
            type="button"
            onClick={handleClose}
            disabled={saving}
            aria-label="Close certification form"
            className="
              absolute top-4 right-4
              flex h-9 w-9 items-center
              justify-center rounded-lg
              text-slate-500 transition-colors
              enabled:cursor-pointer
              enabled:hover:bg-white
              enabled:hover:text-[#07566B]
              disabled:opacity-40
              focus-visible:outline-2
              focus-visible:outline-[#087F9C]
            "
          >
            <X size={20} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3 pr-9">
            <div
              className="
                flex h-12 w-12 shrink-0
                items-center justify-center
                rounded-xl bg-[#087F9C]/10
                text-[#087F9C]
              "
            >
              {isEdit ? (
                <Pencil size={23} aria-hidden="true" />
              ) : (
                <Award size={25} aria-hidden="true" />
              )}
            </div>

            <div>
              <h2
                id="certification-modal-title"
                className="text-xl font-bold text-[#063D4E]"
              >
                {isEdit
                  ? "Edit Certification"
                  : "Add Certification"}
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                {isEdit
                  ? "Update your certification details."
                  : "Upload a new company certification."}
              </p>
            </div>
          </div>
        </header>

        {/* =====================================
            CERTIFICATION FORM
        ===================================== */}

        <form onSubmit={handleSubmit} noValidate>
          <fieldset
            disabled={saving}
            className="min-w-0 space-y-5 p-5 sm:p-6"
          >
            {/* Certification title */}
            <div>
              <label
                htmlFor="certification-title"
                className={labelClasses}
              >
                Certification Title
                <span className="ml-1 text-red-500">*</span>
              </label>

              <input
                id="certification-title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter certification title"
                maxLength={200}
                required
                autoFocus
                aria-invalid={Boolean(errors.title)}
                className={inputClasses}
              />

              <FieldError message={errors.title} />
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="certification-category"
                className={labelClasses}
              >
                Category
                <span className="ml-1 text-red-500">*</span>
              </label>

              <input
                id="certification-category"
                name="category"
                type="text"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g. Quality Management"
                maxLength={100}
                required
                aria-invalid={Boolean(errors.category)}
                className={inputClasses}
              />

              <FieldError message={errors.category} />
            </div>

            {/* Certificate image */}
            <div>
              <label className={labelClasses}>
                Certificate Image
                <span className="ml-1 text-red-500">*</span>
              </label>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                aria-label="Upload certificate image"
                onChange={(e) => {
                  handleImage(e.target.files?.[0]);
                  e.target.value = "";
                }}
                className="hidden"
              />

              {imagePreview ? (
                <div>
                  {/* Image preview */}
                  <div
                    className="
                      relative flex h-[220px]
                      items-center justify-center
                      overflow-hidden rounded-xl
                      border border-slate-200
                      bg-slate-50 p-3
                    "
                  >
                    <img
                      src={imagePreview}
                      alt="Certificate image preview"
                      className="h-full w-full object-contain"
                    />

                    <button
                      type="button"
                      onClick={removeImage}
                      aria-label="Remove certificate image"
                      className="
                        absolute top-3 right-3
                        flex h-9 w-9 cursor-pointer
                        items-center justify-center
                        rounded-lg bg-white
                        text-red-600 shadow-sm
                        transition-colors hover:bg-red-50
                        focus-visible:outline-2
                        focus-visible:outline-red-500
                      "
                    >
                      <X size={18} aria-hidden="true" />
                    </button>
                  </div>

                  {imageFile && (
                    <div className="mt-2 min-w-0">
                      <p className="truncate text-xs font-semibold text-[#063D4E]">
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
                      mt-3 flex w-full cursor-pointer
                      items-center justify-center gap-2
                      rounded-xl border border-slate-200
                      px-4 py-2.5 text-sm font-semibold
                      text-[#07566B] transition-colors
                      hover:bg-[#087F9C]/5
                      focus-visible:outline-2
                      focus-visible:outline-[#087F9C]
                    "
                  >
                    <ImagePlus size={17} aria-hidden="true" />
                    Replace Image
                  </button>
                </div>
              ) : (
                /* Upload area */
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
                    group flex min-h-[170px] w-full
                    cursor-pointer flex-col
                    items-center justify-center
                    rounded-xl border-2 border-dashed
                    px-4 py-5 text-center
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
                      mb-3 flex h-12 w-12
                      items-center justify-center
                      rounded-xl bg-[#087F9C]/10
                      text-[#087F9C]
                      transition-transform duration-300
                      motion-safe:group-hover:scale-110
                    "
                  >
                    <UploadCloud size={25} aria-hidden="true" />
                  </div>

                  <span className="text-sm font-semibold text-[#07566B]">
                    Click to upload certificate
                  </span>

                  <span className="mt-1 text-xs text-slate-500">
                    or drag and drop your image
                  </span>

                  <span className="mt-2 text-[11px] text-slate-400">
                    JPG, PNG or WebP · Maximum 5 MB
                  </span>
                </button>
              )}

              <FieldError message={errors.image} />
            </div>

            {/* Description */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="certification-description"
                  className={labelClasses}
                >
                  Description

                  <span className="ml-2 text-xs font-normal text-slate-400">
                    Optional
                  </span>
                </label>

                <span className="text-xs text-slate-400">
                  {formData.description.length}/1000
                </span>
              </div>

              <textarea
                id="certification-description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter a short description..."
                rows={3}
                maxLength={1000}
                className={`${inputClasses} resize-y`}
              />
            </div>

            {/* Submission error */}
            {submitError && (
              <div
                role="alert"
                className="
                  flex items-start gap-2
                  rounded-xl border border-red-100
                  bg-red-50 p-3 text-xs text-red-600
                "
              >
                <AlertCircle size={17} className="shrink-0" />
                {submitError}
              </div>
            )}
          </fieldset>

          {/* =====================================
              MODAL FOOTER
          ===================================== */}

          <footer
            className="
              flex flex-col-reverse gap-3
              border-t border-slate-100
              bg-slate-50/80 p-4
              sm:flex-row sm:justify-end sm:px-6
            "
          >
            <button
              type="button"
              onClick={handleClose}
              disabled={saving}
              className="
                rounded-xl border border-slate-200
                bg-white px-5 py-3
                text-sm font-semibold text-slate-600
                transition-colors
                enabled:cursor-pointer
                enabled:hover:bg-slate-100
                disabled:opacity-50
                focus-visible:outline-2
                focus-visible:outline-[#087F9C]
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="
                inline-flex items-center justify-center
                gap-2 rounded-xl bg-linear-to-r
                from-[#07566B] to-[#087F9C]
                px-5 py-3 text-sm font-semibold
                text-white shadow-sm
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
              {saving ? (
                <LoaderCircle
                  size={17}
                  aria-hidden="true"
                  className="motion-safe:animate-spin"
                />
              ) : (
                <Save size={17} aria-hidden="true" />
              )}

              {saving
                ? "Saving..."
                : isEdit
                  ? "Update Certification"
                  : "Save Certification"}
            </button>
          </footer>
        </form>
      </div>
    </dialog>
  );
};

export default CertificationFormModal;