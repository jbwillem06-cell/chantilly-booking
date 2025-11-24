import { notFound } from "next/navigation";

import { RoundedButton } from "@/components/ui/RoundedButton";
import { COURTS, getCourtById } from "@/data/courts";

type BookingByCourtPageProps = {
  params: {
    terrainId: string;
  };
};

export function generateStaticParams() {
  return COURTS.map((court) => ({ terrainId: court.id }));
}

export default function BookingByCourtPage({ params }: BookingByCourtPageProps) {
  const court = getCourtById(params.terrainId);

  if (!court) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-[32px] bg-brand-white p-6 shadow-brand-card sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-blue">
          Étape 2 · Choisis ton créneau
        </p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{court.title}</h1>
        <p className="mt-2 text-brand-navy/80">{court.description}</p>
        <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div className="rounded-2xl bg-brand-sky/30 p-4">
            <p className="text-brand-blue font-semibold uppercase tracking-wide text-xs">Surface</p>
            <p className="text-lg font-semibold text-brand-navy">{court.surface}</p>
          </div>
          <div className="rounded-2xl bg-brand-lime/30 p-4">
            <p className="text-brand-blue font-semibold uppercase tracking-wide text-xs">Ambiance</p>
            <p className="text-lg font-semibold text-brand-navy">{court.mood}</p>
          </div>
          <div className="rounded-2xl bg-brand-yellow/40 p-4">
            <p className="text-brand-blue font-semibold uppercase tracking-wide text-xs">Tarif</p>
            <p className="text-lg font-semibold text-brand-navy">{court.price}</p>
          </div>
        </div>
      </section>

      <section className="rounded-[28px] border border-brand-blue/10 bg-brand-white/80 p-6 shadow-brand-card">
        <h2 className="text-2xl font-semibold">Créneaux disponibles aujourd’hui</h2>
        <p className="mt-1 text-brand-navy/70">
          45 min pour Solo Boost, 60 min pour les autres terrains. Les horaires sont mis à jour en
          direct.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {court.slots.map((slot) => (
            <RoundedButton
              key={slot}
              href={`/confirmation?court=${court.id}&slot=${slot}`}
              variant="primary"
              className="justify-between"
              fullWidth
            >
              <span className="text-lg">{slot}</span>
              <span className="text-sm font-normal text-brand-white/90">Je réserve</span>
            </RoundedButton>
          ))}
        </div>
      </section>
    </div>
  );
}
