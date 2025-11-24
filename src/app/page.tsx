import Link from "next/link";

import { CourtCard } from "@/components/ui/CourtCard";
import { RoundedButton } from "@/components/ui/RoundedButton";
import { BOOKING_STEPS, COURTS } from "@/data/courts";

const HERO_BADGE =
  "inline-flex items-center gap-2 rounded-full bg-brand-yellow px-4 py-2 text-xs font-bold uppercase tracking-[0.3em] text-brand-navy";

export default function Home() {
  const featuredCourt = COURTS[0];

  return (
    <div className="flex flex-col gap-12">
      <section className="rounded-[40px] bg-brand-white p-6 shadow-brand-card sm:p-10">
        <span className={HERO_BADGE}>Padel pour tous</span>
        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Réserve ton terrain de padel en 3 étapes
        </h1>
        <p className="mt-3 text-lg text-brand-navy/80 sm:max-w-2xl">
          Chantilly Booking est l’appli familiale et joyeuse du Chantilly Padel Academy. Choisis ton
          terrain, ton créneau, confirme — c’est fait. Gros boutons, couleurs vives, zéro stress.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <RoundedButton href="/booking" variant="primary" fullWidth>
            Je choisis mon terrain
          </RoundedButton>
          <RoundedButton href="/#etapes" variant="secondary" className="sm:w-auto">
            Comment ça marche ?
          </RoundedButton>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3" id="etapes">
          {BOOKING_STEPS.map((step) => (
            <div
              key={step.id}
              className="rounded-3xl border-2 border-brand-blue/15 bg-brand-sky/20 p-4 text-brand-navy"
            >
              <p className="text-sm font-semibold text-brand-blue">Étape {step.id}</p>
              <p className="text-lg font-semibold">{step.title}</p>
              <p className="text-sm text-brand-navy/75">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-blue">
            Terrains favoris
          </p>
          <h2 className="text-3xl font-semibold">Un aperçu de l’esprit Chantilly</h2>
          <p className="text-brand-navy/80">
            Des terrains pensés pour les familles, des couleurs vitaminées et des créneaux adaptés à
            tous les niveaux.
          </p>
        </div>
        <CourtCard court={featuredCourt} />
        <div className="text-center">
          <Link href="/booking" className="text-sm font-semibold text-brand-blue underline">
            Voir tous les terrains disponibles →
          </Link>
        </div>
      </section>
    </div>
  );
}
