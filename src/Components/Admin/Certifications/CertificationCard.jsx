import { useState } from "react";

import {
  Award,
  Eye,
  Pencil,
  Trash2,
  ShieldCheck,
  ImageOff,
} from "lucide-react";

const CertificationCard = ({
  certification,
  onView,
  onEdit,
  onDelete,
}) => {
  const [failedImage, setFailedImage] = useState(null);

  const {
    title,
    category,
    image,
  } = certification;

  const hasImage = Boolean(image && failedImage !== image);

  const actionClasses = `
    inline-flex min-h-10 items-center
    justify-center gap-1.5 rounded-lg
    px-3 py-2 text-xs font-semibold
    transition-all duration-300
    enabled:cursor-pointer
    disabled:cursor-not-allowed
    disabled:opacity-40
    focus-visible:outline-2
    focus-visible:outline-offset-2
  `;

  return (
    <article
      className="
        certification-card group min-w-0
        overflow-hidden rounded-2xl
        border border-slate-200/80
        bg-white
        shadow-[0_4px_20px_rgba(3,47,64,0.04)]
        transition-all duration-300
        hover:border-[#087F9C]/25
        hover:shadow-[0_8px_30px_rgba(3,47,64,0.08)]
      "
    >
      {/* =====================================
          CERTIFICATE IMAGE
      ===================================== */}

      <div
        className="
          relative flex h-[250px]
          items-center justify-center
          overflow-hidden border-b
          border-slate-100 bg-[#F3F7F8]
          p-5 sm:h-[280px]
        "
      >
        {hasImage ? (
          <img
            src={image}
            alt={`${title} certificate`}
            loading="lazy"
            decoding="async"
            onError={() => setFailedImage(image)}
            className="
              h-full w-full object-contain
              transition-transform duration-500
              motion-safe:group-hover:scale-105
            "
          />
        ) : (
          <div
            className="
              flex flex-col items-center
              justify-center gap-3
              text-slate-400
            "
          >
            <div
              className="
                flex h-16 w-16
                items-center justify-center
                rounded-2xl bg-[#087F9C]/5
                text-[#087F9C]/60
              "
            >
              <ImageOff
                size={30}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            <span className="text-xs">
              Certificate image unavailable
            </span>
          </div>
        )}

        {/* Certificate badge */}
        <div
          className="
            absolute top-3 left-3
            inline-flex items-center gap-1.5
            rounded-lg border border-white/80
            bg-white/95 px-2.5 py-1.5
            text-[10px] font-semibold
            text-[#948035] shadow-sm
          "
        >
          <ShieldCheck size={14} aria-hidden="true" />
          Certification
        </div>

        {/* Quick preview button */}
        <button
          type="button"
          onClick={() => onView?.(certification)}
          disabled={!onView || !hasImage}
          aria-label={`Preview ${title}`}
          className="
            absolute top-3 right-3
            flex h-9 w-9 items-center
            justify-center rounded-lg
            bg-white text-[#07566B]
            shadow-sm transition-all duration-300
            enabled:cursor-pointer
            enabled:hover:bg-[#07566B]
            enabled:hover:text-white
            disabled:opacity-40
            focus-visible:outline-2
            focus-visible:outline-[#087F9C]
          "
        >
          <Eye size={18} aria-hidden="true" />
        </button>
      </div>

      {/* =====================================
          CERTIFICATE INFORMATION
      ===================================== */}

      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl bg-[#B5A04C]/10
              text-[#948035]
            "
          >
            <Award size={21} aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <h3
              className="
                break-words text-base font-bold
                leading-snug text-[#063D4E]
              "
            >
              {title || "Untitled Certification"}
            </h3>

            <p
              className="
                mt-1 break-words
                text-xs text-slate-500
              "
            >
              {category || "Company Certification"}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="my-4 h-px bg-slate-100" />

        {/* =====================================
            ACTION BUTTONS
        ===================================== */}

        <div className="grid grid-cols-3 gap-2">
          {/* View */}
          <button
            type="button"
            onClick={() => onView?.(certification)}
            disabled={!onView || !hasImage}
            aria-label={`View ${title}`}
            className={`
              ${actionClasses}
              bg-[#087F9C]/5 text-[#07566B]
              enabled:hover:bg-[#087F9C]/15
              focus-visible:outline-[#087F9C]
            `}
          >
            <Eye size={15} aria-hidden="true" />
            View
          </button>

          {/* Edit */}
          <button
            type="button"
            onClick={() => onEdit?.(certification)}
            disabled={!onEdit}
            aria-label={`Edit ${title}`}
            className={`
              ${actionClasses}
              bg-blue-50 text-blue-600
              enabled:hover:bg-blue-100
              focus-visible:outline-blue-500
            `}
          >
            <Pencil size={14} aria-hidden="true" />
            Edit
          </button>

          {/* Delete */}
          <button
            type="button"
            onClick={() => onDelete?.(certification)}
            disabled={!onDelete}
            aria-label={`Delete ${title}`}
            className={`
              ${actionClasses}
              bg-red-50 text-red-600
              enabled:hover:bg-red-100
              focus-visible:outline-red-500
            `}
          >
            <Trash2 size={15} aria-hidden="true" />
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default CertificationCard;