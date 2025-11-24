import { CourtCard } from "@/components/ui/CourtCard";
import { RoundedButton } from "@/components/ui/RoundedButton";
import { COURTS } from "@/data/courts";

const FILTERS = [
  { id: "famille", label: "Famille" },
  { id: "amigos", label: "Entre amis" },
  { id: "solo", label: "Solo boost" },
];

export default function BookingPage() {
  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-[32px] bg-brand-white p-6 shadow-brand-card sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-blue">
          Étape 1 · Choisis ton terrain
        </p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Quel terrain te donne le sourire ?</h1>
        <p className="mt-2 text-brand-navy/80 sm:max-w-2xl">
          Chaque carte résume l’ambiance, le prix et les équipements. Gros boutons pour ne jamais
          rater le bon choix, même sur mobile.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {FILTERS.map((filter) => (
            <RoundedButton key={filter.id} variant="ghost" className="px-4 py-2 text-sm">
              {filter.label}
            </RoundedButton>
          ))}
        </div>
      </section>

      <section className="grid gap-6">
        {COURTS.map((court) => (
          <CourtCard key={court.id} court={court} />
        ))}
      </section>
    </div>
  );
}
