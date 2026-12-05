"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface SolarProject {
  slug: string;
  place: string;
  headline: string;
  note: string;
  /** [big figure, title, subtitle] rows — the "System Package". */
  system: [string, string, string][];
}

const SUB = "Solar by day, battery backup at night, worry-free during brownouts.";

// Completed hybrid solar + battery systems, from the company profile.
const PROJECTS: SolarProject[] = [
  {
    slug: "marikina",
    place: "Marikina City",
    headline: "Another system powered up in Marikina!",
    note: "Clean energy by day, backup storage for the night and for brownouts.",
    system: [
      ["24 pcs", "Seraphim 630W", "Solar Panels • 15.12 kWp"],
      ["12 kW", "Sungrow", "Hybrid Inverter"],
      ["32 kWh", "2 × 16kWh", "LiFePO4 Battery Storage"],
    ],
  },
  {
    slug: "nasugbu",
    place: "Nasugbu, Batangas",
    headline: "Another hybrid solar system, complete!",
    note: SUB,
    system: [
      ["16 pcs", "Seraphim 630W", "Solar Panels • 10.08 kWp"],
      ["8 kW", "Sungrow", "Hybrid Inverter"],
      ["16 kWh", "1 × 16kWh", "LiFePO4 Battery Storage"],
    ],
  },
  {
    slug: "caloocan",
    place: "Caloocan City",
    headline: "Another system powered up in Caloocan!",
    note: SUB,
    system: [
      ["16 pcs", "Seraphim 630W", "Solar Panels • 10.08 kWp"],
      ["8 kW", "Sungrow", "Hybrid Inverter"],
      ["16 kWh", "1 × 16kWh", "LiFePO4 Battery Storage"],
    ],
  },
  {
    slug: "mendez",
    place: "Mendez, Cavite",
    headline: "Another system powered up in Mendez!",
    note: SUB,
    system: [
      ["16 pcs", "Seraphim 630W", "Solar Panels • 10.08 kWp"],
      ["8 kW", "Hybrid Inverter", "Solar + Battery Ready"],
      ["32 kWh", "2 × 16kWh", "LiFePO4 Battery Storage"],
    ],
  },
  {
    slug: "alabang",
    place: "Ayala Alabang",
    headline: "Another system powered up in Ayala Alabang!",
    note: SUB,
    system: [
      ["16 pcs", "Seraphim 630W", "Solar Panels • 10.08 kWp"],
      ["12 kW", "Hybrid Inverter", "Solar + Battery Ready"],
      ["16 kWh", "1 × 16kWh", "LiFePO4 Battery Storage"],
    ],
  },
  {
    slug: "binangonan",
    place: "Binangonan, Rizal",
    headline: "Another system powered up in Binangonan!",
    note: SUB,
    system: [
      ["20 pcs", "Seraphim 630W", "Solar Panels • 12.6 kWp"],
      ["12 kW", "Hybrid Inverter", "Solar + Battery Ready"],
      ["16 kWh", "1 × 16kWh", "LiFePO4 Battery Storage"],
    ],
  },
  {
    slug: "calamba",
    place: "Calamba, Laguna",
    headline: "Another system powered up in Calamba!",
    note: SUB,
    system: [
      ["24 pcs", "Seraphim 630W", "Solar Panels • 15.12 kWp"],
      ["12 kW", "Sungrow", "Hybrid Inverter"],
      ["48 kWh", "3 × 16kWh", "LiFePO4 Battery Storage"],
    ],
  },
];

// Rooftop shots shown in the gallery row.
const GALLERY = ["marikina", "nasugbu", "caloocan", "binangonan"];

const img = (slug: string, n: number) => `/images/home/solar/${slug}-${n}.jpg`;

export function SolarProjects() {
  const [open, setOpen] = useState<SolarProject | null>(null);

  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {GALLERY.map((slug) => {
          const p = PROJECTS.find((x) => x.slug === slug)!;
          return (
            <button
              key={slug}
              type="button"
              onClick={() => setOpen(p)}
              className="group text-left"
            >
              <Image
                src={img(slug, 1)}
                alt={`Rooftop solar panel installation — ${p.place}`}
                width={972}
                height={1728}
                className="aspect-[3/4] w-full rounded-xl object-cover transition-opacity group-hover:opacity-90"
              />
              <span className="mt-2 block text-sm font-semibold text-white">
                {p.place}
              </span>
            </button>
          );
        })}
      </div>

      <h3 className="mt-9 text-lg font-bold text-white">
        Recent Solar Installations
      </h3>
      <p className="mt-1 text-xs text-white/60">
        Tap a location to see the system details and photos.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {PROJECTS.map((p) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => setOpen(p)}
            className="rounded-full border border-[#35d06a]/40 bg-[#35d06a]/15 px-3.5 py-1.5 text-xs font-semibold text-[#7ee0a0] transition-colors hover:bg-[#35d06a]/30 hover:text-white"
          >
            {p.place}
          </button>
        ))}
      </div>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          {open && (
            <>
              <DialogHeader>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#16923c]">
                  Project Completed · Hybrid Solar + Battery System
                </p>
                <DialogTitle className="text-xl text-[#132035]">
                  {open.place}
                </DialogTitle>
              </DialogHeader>
              <p className="font-semibold text-[#132035]">{open.headline}</p>
              <p className="-mt-2 text-sm text-muted-foreground">{open.note}</p>

              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((n) => (
                  <Image
                    key={n}
                    src={img(open.slug, n)}
                    alt={`${open.place} solar installation photo ${n}`}
                    width={972}
                    height={1728}
                    className="aspect-[3/4] w-full rounded-lg object-cover"
                  />
                ))}
              </div>

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#132035]">
                  System Package
                </p>
                <div className="space-y-2">
                  {open.system.map(([big, title, sub]) => (
                    <div
                      key={title + big}
                      className="flex items-center gap-4 rounded-md border-l-4 border-[#0a4da2] bg-[#eef3fa] px-4 py-3"
                    >
                      <span className="w-24 shrink-0 text-xl font-bold text-[#0a4da2]">
                        {big}
                      </span>
                      <span>
                        <b className="block text-sm text-[#132035]">{title}</b>
                        <span className="text-xs text-[#4a586e]">{sub}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
