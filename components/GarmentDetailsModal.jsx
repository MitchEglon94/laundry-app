"use client";
import React, { useEffect } from "react";

export default function GarmentDetailsModal({ garment, open, onClose }) {
  // Close on ESC
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose?.();
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !garment) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="garment-title"
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* modal */}
      <div className="relative z-10 w-full max-w-lg rounded-xl bg-white p-6 shadow-xl ">
        <div className="flex items-start justify-between gap-4">
          <h2 id="garment-title" className="text-xl font-semibold">
            {garment.name}
          </h2>
          <button
            onClick={onClose}
            className="rounded-md bg-gray-100 px-2 py-1 text-sm hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="text-gray-500">Brand</div>
          <div className="font-medium ">{garment.brand ?? "—"}</div>

          <div className="text-gray-500">Size</div>
          <div className="font-medium ">{garment.size ?? "—"}</div>

          <div className="text-gray-500">Owner</div>
          <div className="font-medium ">{garment.owner ?? "—"}</div>

          <div className="text-gray-500">Status</div>
          <div className="font-medium ">{garment.isLaundry ? "LAUNDRY" : "Cabin"}</div>
        </div>

        {garment.notes && (
          <div className="mt-4 rounded-md bg-gray-50 p-3 text-sm dark:bg-gray-800/60">
            {garment.notes}
          </div>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-md bg-cyan-600 px-3 py-2 text-sm font-semibold text-white hover:bg-cyan-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
