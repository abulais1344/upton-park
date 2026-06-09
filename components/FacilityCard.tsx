import type { LucideIcon } from "lucide-react";

interface FacilityCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  detail?: string;
  image?: string;
}

export default function FacilityCard({
  icon: Icon,
  title,
  description,
  detail,
  image,
}: FacilityCardProps) {
  return (
    <div className="card-hover bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden flex flex-col">
      {image && (
        <div className="bg-[#111111] h-48 overflow-hidden shrink-0">
          {/* REPLACE WITH REAL FACILITY PHOTO when available */}
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      )}
      <div className="p-8 flex flex-col gap-4">
        <div className="w-12 h-12 rounded-lg bg-[#2d6a4f]/20 flex items-center justify-center">
          <Icon className="w-6 h-6 text-[#40916c]" />
        </div>
        <div>
          <h3
            className="text-xl font-bold text-[#f5f5f5] mb-2"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            {title}
          </h3>
          <p className="text-[#9ca3af] text-sm leading-relaxed">{description}</p>
          {detail && (
            <p className="mt-3 text-xs uppercase tracking-widest text-[#d4a017]">
              {detail}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
