import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Branch } from "@/lib/branches-data";

interface BranchCardProps {
  branch: Branch;
}

export function BranchCard({ branch }: BranchCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl border-2 border-red-600 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-red-100 to-red-50 transition-transform duration-300 group-hover:scale-105">
        <img src="/icon-light-32x32.png" alt="Redbox location" className="h-16 w-16 opacity-60" />
      </div>

      <div className="p-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">{branch.city}</p>
        <h3 className="mb-6 text-2xl font-bold text-gray-900 transition group-hover:text-red-600">{branch.name}</h3>

        <div className="mb-8 space-y-4">
          <div className="flex gap-3">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-red-100">
              <MapPin size={16} className="text-red-600" />
            </div>
            <p className="text-sm text-gray-600">{branch.address}</p>
          </div>

          <div className="flex gap-3">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100">
              <Phone size={16} className="text-blue-600" />
            </div>
            <a href={`tel:${branch.phone}`} className="text-sm font-medium text-gray-600 transition hover:text-red-600">
              {branch.phone}
            </a>
          </div>

          <div className="flex gap-3">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-purple-100">
              <Mail size={16} className="text-purple-600" />
            </div>
            <a href={`mailto:${branch.email}`} className="text-sm font-medium text-gray-600 transition hover:text-red-600">
              {branch.email}
            </a>
          </div>

          <div className="flex gap-3">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-amber-100">
              <Clock size={16} className="text-amber-600" />
            </div>
            <p className="text-sm font-medium text-gray-600">{branch.hours}</p>
          </div>
        </div>

        {branch.deliveryTime && (
          <div className="mb-8 border-t border-gray-200 pb-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-600">Food Delivery Partners</p>
            <div className="flex flex-wrap gap-2">
              {branch.deliveryApps.map((app) => {
                const href =
                  app === "Swiggy"
                    ? branch.deliveryLinks.swiggy
                    : app === "Zomato"
                      ? branch.deliveryLinks.zomato
                      : branch.deliveryLinks.whatsapp;

                if (!href) {
                  return null;
                }

                return (
                  <a
                    key={app}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-200"
                  >
                    {app}
                  </a>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-gray-600">Avg. delivery: {branch.deliveryTime}</p>
          </div>
        )}

        <div className="flex flex-col gap-3">
          <div className="flex gap-3">
            <a
              href={branch.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-full bg-red-600 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-red-700"
            >
              Directions
            </a>
            <a
              href={`tel:${branch.phone}`}
              className="flex-1 rounded-full border-2 border-red-600 px-4 py-3 text-center text-sm font-bold text-red-600 transition hover:bg-red-50"
            >
              Call
            </a>
          </div>
          <Link
            href={`/branches/${branch.id}`}
            className="w-full rounded-full bg-gray-900 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-gray-800"
          >
            Branch Details
          </Link>
        </div>
      </div>
    </div>
  );
}
