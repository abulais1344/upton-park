interface PlayerCardProps {
  name: string;
  title: string;
  description?: string;
}

export default function PlayerCard({ name, title, description }: PlayerCardProps) {
  return (
    <div className="card-hover bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 flex flex-col gap-3 min-w-[220px]">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2d6a4f] to-[#1a3d2b] flex items-center justify-center text-[#d4a017] font-bold text-lg" style={{ fontFamily: "Playfair Display, serif" }}>
        {name.charAt(0)}
      </div>
      <div>
        <h3 className="text-[#f5f5f5] font-bold text-lg leading-tight" style={{ fontFamily: "Playfair Display, serif" }}>
          {name}
        </h3>
        <p className="text-[#d4a017] text-xs uppercase tracking-widest mt-1">{title}</p>
        {description && (
          <p className="text-[#9ca3af] text-sm mt-2 leading-relaxed">{description}</p>
        )}
      </div>
    </div>
  );
}
