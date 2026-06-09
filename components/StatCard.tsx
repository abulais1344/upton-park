interface StatCardProps {
  value: string;
  label: string;
}

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="text-center px-6 py-4">
      <div
        className="text-3xl md:text-4xl font-bold text-[#d4a017] mb-1"
        style={{ fontFamily: "Playfair Display, serif" }}
      >
        {value}
      </div>
      <div className="text-xs uppercase tracking-widest text-[#9ca3af]">
        {label}
      </div>
    </div>
  );
}
