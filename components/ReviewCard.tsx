import { Star } from "lucide-react";

interface ReviewCardProps {
  name: string;
  rating: number;
  date: string;
  text: string;
}

export default function ReviewCard({ name, rating, date, text }: ReviewCardProps) {
  return (
    <div className="card-hover bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 flex flex-col gap-4">
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="w-4 h-4"
            fill={i < rating ? "#d4a017" : "none"}
            stroke={i < rating ? "#d4a017" : "#2a2a2a"}
          />
        ))}
      </div>
      <p className="text-[#9ca3af] text-sm leading-relaxed italic">&ldquo;{text}&rdquo;</p>
      <div className="flex items-center gap-3 mt-auto">
        <div className="w-8 h-8 rounded-full bg-[#2d6a4f]/30 flex items-center justify-center text-[#40916c] text-sm font-bold">
          {name.charAt(0)}
        </div>
        <div>
          <p className="text-[#f5f5f5] text-sm font-medium">{name}</p>
          <p className="text-[#9ca3af] text-xs">{date} · Google Review</p>
        </div>
      </div>
    </div>
  );
}
