"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { FORMULES_PRIX } from "../lib/site";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const INCLUS = ["Barman professionnel", "Alcools & ingrédients", "Glaçons & garnitures", "Matériel de bar", "Installation & rangement"];

const SOFTS = [
  { qte: 50, individuel: "200 €", uI: "4 €/u", verse: "150 €", uV: "3 €/u" },
  { qte: 80, individuel: "280 €", uI: "3,50 €/u", verse: "220 €", uV: "2,75 €/u" },
  { qte: 120, individuel: "380 €", uI: "3,16 €/u", verse: "300 €", uV: "2,50 €/u" },
];

const BIERES = [
  { futs: 2, litres: 60, sans: "360 €", sansU: "6,00 €/L", avec: "dès 660 €", avecU: "5,50 €/pinte" },
  { futs: 4, litres: 120, sans: "696 €", sansU: "5,80 €/L", avec: "dès 1 200 €", avecU: "5,00 €/pinte" },
  { futs: 6, litres: 180, sans: "1 008 €", sansU: "5,60 €/L", avec: "dès 1 690 €", avecU: "~4,70 €/pinte" },
  { futs: 8, litres: 240, sans: "1 296 €", sansU: "5,40 €/L", avec: "dès 2 110 €", avecU: "~4,40 €/pinte" },
  { futs: 10, litres: 300, sans: "1 560 €", sansU: "5,20 €/L", avec: "Sur devis", avecU: "" },
];

const prix = (n: number) => n.toLocaleString("fr-FR").replace(/\u202f/g, " ") + " €";

export default function Accueil({ children }: { children?: React.ReactNode }) {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen pt-24 pb-12 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/fond-accueil-1280.webp"
            srcSet="/fond-accueil-768.webp 768w, /fond-accueil-1280.webp 1280w, /fond-accueil-1920.webp 1920w"
            sizes="100vw"
            width={1920}
            height={1280}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/40 to-charcoal"></div>
        </div>

        {/* Animation en CSS (sans opacité 0) : le titre s'affiche sans attendre le JavaScript. */}
        <div className="relative z-10 px-4 max-w-4xl mx-auto apparition">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-gold mb-6 leading-tight">
            VOTRE ÉVÉNEMENT.
            <br />
            NOTRE BAR.
            <br />
            VOS COCKTAILS.
          </h1>
          <p className="text-xl md:text-2xl text-offwhite mb-8 font-light tracking-wide">
            Le bar à cocktails éphémère qui vient directement à vous, <br className="hidden md:block" />
            à <span className="text-gold font-normal">Lyon et en Auvergne-Rhône-Alpes</span>.
          </p>

          <div className="max-w-3xl mx-auto space-y-6 mb-12">
            <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
              Que ce soit pour apporter une touche d&apos;élégance à votre <strong className="text-offwhite font-medium font-serif tracking-wide">mariage</strong>,
              dynamiser un <strong className="text-offwhite font-medium font-serif tracking-wide">événement d&apos;entreprise</strong> (séminaire, team building),
              ou célébrer un <strong className="text-offwhite font-medium font-serif tracking-wide">anniversaire privé</strong>, nous proposons une prestation clé en main.
            </p>
            <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
              Barman professionnel, maîtrise des grands classiques, matériel complet et service impeccable :
              nous gérons l&apos;intégralité de l&apos;animation bar pour faire de votre <strong className="text-offwhite font-medium font-serif tracking-wide">soirée événementielle</strong> une véritable réussite.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="#formules" className="bg-gold text-charcoal px-8 py-4 rounded-sm font-bold tracking-widest hover:bg-offwhite transition duration-300">
              DÉCOUVRIR NOS FORMULES
            </Link>
            <Link href="/contact" className="border border-gold text-gold px-8 py-4 rounded-sm font-bold tracking-widest hover:bg-gold/10 transition duration-300">
              PARLER DE MON ÉVÉNEMENT
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-24 px-6 bg-charcoal text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-5xl text-gold mb-8">LE BAR VIENT À VOUS.</h2>
          <p className="text-lg md:text-xl font-light mb-6">Et si votre événement avait son propre bar à cocktails ?</p>
          <p className="text-gray-300 font-light mb-6">
            FLOWERS EVENTS installe un bar éphémère directement sur le lieu de votre événement. Mariage, anniversaire,
            soirée privée ou événement d&apos;entreprise : nous apportons tout le nécessaire pour créer une véritable
            animation autour du cocktail.
          </p>
          <p className="text-gray-300 font-light">
            Barman professionnel, alcools, ingrédients, glaçons, garnitures et matériel : tout est prévu.
          </p>
        </motion.div>
      </section>

      {/* EXPÉRIENCE (4 blocs) */}
      <section className="py-24 bg-darkgreen px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="font-serif text-3xl md:text-5xl text-gold text-center mb-16">
            PLUS QU&apos;UN SERVICE. UNE EXPÉRIENCE.
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { id: "01", title: "UN BAR MOBILE", desc: "Notre bar s'installe directement sur votre lieu de réception." },
              { id: "02", title: "UN BARMAN PROFESSIONNEL", desc: "Un professionnel prend en charge la préparation et le service des cocktails." },
              { id: "03", title: "DES COCKTAILS POUR TOUS", desc: "Une carte pensée pour vos invités avec grands classiques et créations originales." },
              { id: "04", title: "VOUS PROFITEZ", desc: "Installation, service et rangement : nous nous occupons de tout." },
            ].map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="border-t border-gold/30 pt-6"
              >
                <span className="text-gold text-xl font-serif block mb-2" aria-hidden="true">{item.id}</span>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-300 font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FORMULES */}
      <section id="formules" className="pt-24 pb-16 px-6 bg-charcoal scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-gold mb-4">NOS FORMULES</h2>
            <p className="text-lg text-gray-300 font-light">Une formule adaptée à chaque événement.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {FORMULES_PRIX.map(f => {
              const vedette = f.id === "signature";
              return (
                <div
                  key={f.id}
                  className={
                    vedette
                      ? "border border-gold p-8 flex flex-col relative bg-gold/5 transform lg:-translate-y-4 shadow-2xl"
                      : "border border-gray-800 p-8 flex flex-col hover:border-gold/50 transition"
                  }
                >
                  {vedette && <div className="absolute top-0 right-0 bg-gold text-charcoal text-xs font-bold px-3 py-1">LA PLUS CHOISIE</div>}
                  <h3 className="text-2xl font-serif text-offwhite mb-2 uppercase">{f.nom}</h3>
                  <p className="text-gold mb-6">— {f.cocktails} COCKTAILS</p>
                  <p className="text-3xl mb-6">{prix(f.prix)}</p>
                  <p className="text-sm text-gray-300 mb-8 min-h-10">{f.accroche}</p>
                  <ul className="text-sm text-gray-300 space-y-3 mb-10 flex-grow">
                    <li>• {f.cocktails} cocktails</li>
                    <li>• {f.duree}</li>
                    {INCLUS.map(x => <li key={x}>• {x}</li>)}
                  </ul>
                  <p className="text-sm text-gray-300 font-light">Particuliers : prix TTC</p>
                  <p className="text-sm text-gray-300 font-light mb-8">Professionnels : prix HT</p>
                  <Link
                    href={`/contact?formule=${f.id}`}
                    className={
                      vedette
                        ? "block text-center w-full bg-gold text-charcoal py-3 hover:bg-offwhite transition"
                        : "block text-center w-full border border-gold text-gold py-3 hover:bg-gold hover:text-charcoal transition"
                    }
                  >
                    CHOISIR {f.nom.toUpperCase()}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OPTIONS ET SUPPLÉMENTS */}
      <section className="pb-24 px-6 bg-charcoal" aria-labelledby="options-titre">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-6 mb-12">
            <div className="h-px bg-gray-700 w-12 md:w-24"></div>
            <h2 id="options-titre" className="font-serif text-xl md:text-2xl text-gray-300 tracking-widest uppercase">
              Options & suppléments
            </h2>
            <div className="h-px bg-gray-700 w-12 md:w-24"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 1. SOFTS */}
            <div className="border border-gray-800 p-6 md:p-8 hover:border-gold/30 transition duration-300">
              <h3 className="text-lg font-serif text-gold mb-2 uppercase tracking-widest">1. Formules softs</h3>
              <p className="text-sm text-gray-300 font-light border-b border-gray-800 pb-4 mb-4">
                <span className="text-offwhite">Au réel : 4,50 €</span> (uniquement en soft individuel)
              </p>
              <div className="space-y-4">
                {SOFTS.map(s => (
                  <div key={s.qte} className="flex justify-between items-center bg-gray-900/30 p-3 rounded-sm">
                    <span className="text-offwhite font-bold text-sm">{s.qte} softs</span>
                    <div className="text-right text-xs">
                      <p className="text-offwhite">Individuel : {s.individuel} <span className="text-gray-400 font-light">({s.uI})</span></p>
                      <p className="text-gray-300">À la verse : {s.verse} <span className="text-gray-400 font-light">({s.uV})</span></p>
                    </div>
                  </div>
                ))}
                <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-gray-400 font-light space-y-1.5 leading-relaxed">
                  <p>* Particuliers : prix TTC</p>
                  <p>* Professionnels : prix HT</p>
                </div>
              </div>
            </div>

            {/* 2. BIÈRES */}
            <div className="border border-gray-800 p-6 md:p-8 flex flex-col hover:border-gold/30 transition duration-300">
              <h3 className="text-lg font-serif text-gold mb-2 uppercase tracking-widest">2. Formules bières</h3>
              <p className="text-xs text-gray-300 uppercase tracking-widest mb-6">Pression — sur mesure</p>
              <div className="flex justify-between border-b border-gray-600 pb-2 mb-4 text-xs text-gray-400 uppercase tracking-wider">
                <span>Fûts</span>
                <span className="text-right">Tarifs globaux</span>
              </div>
              <div className="space-y-4 flex-grow text-sm">
                {BIERES.map((b, i) => (
                  <div key={b.futs} className={`flex justify-between items-start ${i < BIERES.length - 1 ? "border-b border-gray-800/50 pb-4" : "pb-2"}`}>
                    <div className="text-offwhite font-medium mt-1">
                      {b.futs} fûts <span className="text-gray-400 text-xs font-light">({b.litres} L)</span>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="text-gray-300">Sans service : <strong className="text-offwhite">{b.sans}</strong> <span className="text-gray-400 text-xs">({b.sansU})</span></div>
                      <div className="text-gray-300">
                        Service : <strong className="text-gold">{b.avec}</strong> {b.avecU && <span className="text-gray-400 text-xs">({b.avecU})</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 space-y-2 text-xs text-gray-300 font-light">
                <p>✓ Location/livraison tireuses + CO₂ inclus.</p>
                <p>✓ Tarifs sur base Pils premium 4,5 % vol.</p>
                <div className="pt-4 mt-4 border-t border-gray-800/50 space-y-1 text-gray-400">
                  <p>* Particuliers : prix TTC</p>
                  <p>* Professionnels : prix HT</p>
                </div>
              </div>
            </div>

            {/* 3. DÉPLACEMENT */}
            <div className="border border-gray-800 p-6 md:p-8 hover:border-gold/30 transition duration-300">
              <h3 className="text-lg font-serif text-gold mb-2 uppercase tracking-widest">3. Déplacement</h3>
              <p className="text-sm text-gray-300 font-light border-b border-gray-800 pb-4 mb-6">
                Frais kilométriques applicables selon le lieu de votre événement.
              </p>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-gray-900/30 p-4 rounded-sm border-l-2 border-gold/50">
                  <span className="text-offwhite font-bold">De 20 à 40 km</span>
                  <span className="text-gold font-serif text-xl">+ 80 €</span>
                </div>
                <div className="flex justify-between items-center bg-gray-900/30 p-4 rounded-sm border-l-2 border-gold/50">
                  <span className="text-offwhite font-bold">De 40 à 60 km</span>
                  <span className="text-gold font-serif text-xl">+ 120 €</span>
                </div>
                <div className="flex justify-between items-center bg-gray-900/30 p-4 rounded-sm border-l-2 border-gray-700">
                  <span className="text-gray-300 font-light">Au-delà de 60 km</span>
                  <span className="text-gray-300 font-light italic text-sm">Sur devis</span>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center border-t border-gray-800/50 pt-12 max-w-3xl mx-auto"
          >
            <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed">
              Pour toutes autres demandes ou devis sur mesure, n&apos;hésitez pas à nous détailler votre projet depuis le{" "}
              <Link href="/contact" className="text-gold hover:text-offwhite transition underline underline-offset-4 decoration-gold/30 hover:decoration-offwhite">
                formulaire de contact
              </Link>
              .
            </p>
          </motion.div>
        </div>
      </section>

      {children}

      {/* TOUT EST PRÉVU */}
      <section className="relative py-32 text-center bg-charcoal overflow-hidden border-t border-b border-gray-900">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative z-10 max-w-4xl mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-6xl text-gold mb-6">TOUT EST PRÉVU.</h2>
          <p className="text-2xl md:text-4xl font-light mb-12">Vous profitez. Nous servons.</p>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 md:gap-x-6 text-sm md:text-lg text-gray-300 font-light mb-12 uppercase tracking-widest">
            {["Barman", "Alcools", "Ingrédients", "Softs", "Glaçons", "Garnitures", "Matériel", "Installation", "Service", "Rangement"].map((x, i) => (
              <li key={x} className="flex items-center gap-4 md:gap-6">
                {i > 0 && <span className="text-gold" aria-hidden="true">•</span>}
                {x}
              </li>
            ))}
          </ul>
          <Link href="/contact" className="inline-block bg-gold text-charcoal px-10 py-4 rounded-sm font-bold tracking-widest hover:bg-offwhite transition">
            ORGANISER MON ÉVÉNEMENT
          </Link>
        </motion.div>
      </section>
    </>
  );
}
