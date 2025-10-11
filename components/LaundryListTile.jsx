"use client";
import React from "react";
import { garmentList } from "@/lib/garmentList";
import GarmentDetailsModal from "./GarmentDetailsModal";

export default function LaundryListTile({ styles }) {
  const [selected, setSelected] = React.useState(null);

  // Only items in laundry; normalize id for key
//   const items = (garmentList || [])
//     .filter((g) => g.isInLaundry)
//     .map((g) => ({
//       id: g.id || g._id || g.tag || `${g.name}-${g.owner}`,
//       name: g.name,
//       brand: g.brand,
//       size: g.size,
//       owner: g.owner,
//       status: "LAUNDRY",
//       notes: g.notes,
//       // keep original too in case you want extra fields in modal
//       _raw: g,
//     }));

  return (
    <div className={styles}>
      <div className="absolute inset-0 rounded-lg bg-white drop-shadow-lg" />
      <div className="relative flex h-full flex-col overflow-hidden">
        <div className="lg:p-10 lg:pt-4 flex flex-col gap-4 p-4">
          <h3 className="text-sm/4 font-semibold text-cyan-600">Laundry List</h3>

          {garmentList.map((garment) => (
            <div
              key={garment.id}
              className="flex items-center justify-between gap-4 rounded-b-md bg-white p-4 text-sm font-semibold drop-shadow-lg"
            >
              <div className="flex gap-4">
                <p className="flex-1 text-start text-nowrap">{garment.name}</p>
                <p className="flex-1 text-start text-nowrap">{garment.brand}</p>
                <p className="hidden flex-1 text-start sm:block">{garment.size}</p>
                <p className="hidden flex-1 text-start sm:block">{garment.owner}</p>
              </div>

              <button
                className="rounded-md bg-cyan-600 px-2 py-1 text-white hover:bg-cyan-700"
                onClick={() => setSelected(garment._raw || garment)}
              >
                more
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <GarmentDetailsModal
        garment={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
