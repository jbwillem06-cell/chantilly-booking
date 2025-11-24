import Link from "next/link";

import { RoundedButton } from "@/components/ui/RoundedButton";
import { getCourtById } from "@/data/courts";

type ConfirmationPageProps = {
  searchParams: {
    court?: string;
    slot?: string;
  };
};

export default function ConfirmationPage({ searchParams }: ConfirmationPageProps) {
  const selectedCourt = searchParams.court ? getCourtById(searchParams.court) : undefined;
  const slot = searchParams.slot;

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-[32px] bg-brand-white p-6 text-center shadow-brand-card sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-blue">
          Étape 3 · Confirmation
        </p>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
          Youpi ! Ta partie est presque prête 🎉
        </h1>
        <p className="mt-2 text-brand-navy/80">
          Nous t’envoyons la confirmation par SMS et e-mail. Ton QR code d’accès est prêt dans
          l’application Chantilly Booking.
        </p>

        {selectedCourt && slot ? (
          <div className="mx-auto mt-6 max-w-md rounded-3xl border border-brand-blue/15 bg-brand-sky/20 p-6 text-left">
            <p className="text-sm font-semibold text-brand-blue">Récapitulatif</p>
            <p className="mt-2 text-2xl font-semibold">{selectedCourt.title}</p>
            <p className="text-brand-navy/70">{selectedCourt.description}</p>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-brand-navy/70">Créneau</dt>
                <dd className="font-semibold">{slot}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-brand-navy/70">Tarif</dt>
                <dd className="font-semibold">{selectedCourt.price}</dd>
              </div>
            </dl>
          </div>
        ) : (
          <p className="mt-6 text-brand-navy/70">
            Choisis d’abord un terrain et un créneau pour voir le récapitulatif.
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <RoundedButton href="/booking" variant="primary">
            Réserver un autre terrain
          </RoundedButton>
          <RoundedButton href="/" variant="ghost">
            Retour à l’accueil
          </RoundedButton>
        </div>
      </section>

      <section className="rounded-[24px] border border-brand-blue/10 bg-brand-white/70 p-6 sm:p-8">
        <h2 className="text-2xl font-semibold">Astuce famille</h2>
        <p className="mt-2 text-brand-navy/75">
          Ajoute ta famille ou tes amis depuis la confirmation pour qu’ils reçoivent la convocation
          automatiquement. Ils peuvent aussi payer leur part directement.
        </p>
        <Link href="/booking" className="mt-4 inline-block text-sm font-semibold text-brand-blue">
          Modifier ma réservation →
        </Link>
      </section>
    </div>
  );
}
