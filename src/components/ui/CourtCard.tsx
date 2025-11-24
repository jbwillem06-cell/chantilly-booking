import { Court } from "@/data/courts";
import { cn } from "@/lib/utils";
import { ClockIcon, CourtIcon, PadelIcon } from "../icons";
import { RoundedButton } from "./RoundedButton";

const iconMap = {
  padel: PadelIcon,
  clock: ClockIcon,
  court: CourtIcon,
};

type CourtCardProps = {
  court: Court;
};

export function CourtCard({ court }: CourtCardProps) {
  const Icon = iconMap[court.icon];

  return (
    <div
      className={cn(
        "rounded-[32px] p-6 sm:p-8 text-brand-navy shadow-brand-card bg-gradient-to-br text-balance flex flex-col gap-5",
        court.coverGradient,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-brand-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-navy">
            {court.badge}
          </span>
          <h3 className="mt-3 text-2xl font-semibold">{court.title}</h3>
          <p className="mt-1 text-brand-navy/80">{court.description}</p>
        </div>
        <span className="hidden sm:block rounded-full bg-brand-white/80 p-3 text-brand-blue">
          <Icon size={36} />
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-white/60 p-3">
          <dt className="text-brand-navy/60 text-xs uppercase">Surface</dt>
          <dd className="font-semibold">{court.surface}</dd>
        </div>
        <div className="rounded-2xl bg-white/60 p-3">
          <dt className="text-brand-navy/60 text-xs uppercase">Capacité</dt>
          <dd className="font-semibold">{court.capacity}</dd>
        </div>
        <div className="rounded-2xl bg-white/60 p-3">
          <dt className="text-brand-navy/60 text-xs uppercase">Ambiance</dt>
          <dd className="font-semibold">{court.mood}</dd>
        </div>
        <div className="rounded-2xl bg-white/60 p-3">
          <dt className="text-brand-navy/60 text-xs uppercase">Tarif</dt>
          <dd className="font-semibold">{court.price}</dd>
        </div>
      </dl>

      <ul className="flex flex-wrap gap-2 text-sm">
        {court.perks.map((perk) => (
          <li
            key={perk}
            className="rounded-full bg-brand-white/80 px-4 py-2 font-medium text-brand-navy/80"
          >
            {perk}
          </li>
        ))}
      </ul>

      <RoundedButton href={`/booking/${court.id}`} variant="ghost" className="bg-brand-white">
        Choisir ce terrain
      </RoundedButton>
    </div>
  );
}
