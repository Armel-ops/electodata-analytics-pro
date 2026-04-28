import Link from "next/link";
import { ArrowRight, BarChart3, BrainCircuit, DatabaseZap, LineChart, ShieldCheck, Vote } from "lucide-react";

const features = [
  { icon: DatabaseZap, title: "Collecte en ligne", description: "Formulaire sécurisé pour enregistrer les résultats par région, commune et bureau de vote." },
  { icon: BarChart3, title: "Analyse descriptive", description: "Moyennes, variances, écarts-types, fréquences, scores et tableaux de synthèse." },
  { icon: LineChart, title: "Régression", description: "Nuage de points, covariance, corrélation, droite de régression, résidus et R²." },
  { icon: BrainCircuit, title: "Classification", description: "Catégorisation supervisée et regroupement automatique K-Means des zones électorales." }
];

export default function HomePage() {
  return (
    <div className="grid gap-8">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-base-300 bg-base-100 p-8 shadow-soft lg:p-12">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="badge badge-primary badge-outline mb-5 gap-2 p-4 font-semibold">
              <Vote className="h-4 w-4" /> Projet TP INF 232 EC2
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">
              Plateforme professionnelle d’analyse des données électorales présidentielles.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-base-content/70">
              ElectoData Analytics collecte les résultats électoraux, présente les données avec des graphiques professionnels et applique les concepts du cours : statistique descriptive, série bivariée, corrélation, régression linéaire et classification.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard" className="btn btn-primary rounded-full px-8">
                Ouvrir le dashboard <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/collecte" className="btn btn-outline rounded-full px-8">
                Ajouter une donnée
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-base-300 bg-base-200/80 p-5 shadow-inner">
            <div className="mockup-window border bg-base-100">
              <div className="p-6">
                <div className="mb-4 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-primary/15 p-4"><p className="text-xs">Participation</p><p className="text-2xl font-black">72,4%</p></div>
                  <div className="rounded-2xl bg-secondary/15 p-4"><p className="text-xs">R²</p><p className="text-2xl font-black">0,68</p></div>
                  <div className="rounded-2xl bg-accent/15 p-4"><p className="text-xs">Zones</p><p className="text-2xl font-black">18</p></div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 rounded-full bg-primary/80" style={{ width: "88%" }} />
                  <div className="h-4 rounded-full bg-secondary/80" style={{ width: "74%" }} />
                  <div className="h-4 rounded-full bg-accent/80" style={{ width: "46%" }} />
                </div>
                <div className="mt-6 rounded-2xl bg-base-200 p-4 text-sm leading-6">
                  Modèle : Score candidat A = b0 + b1 × participation + b2 × urbanisation + b3 × population jeune.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {features.map(({ icon: Icon, title, description }) => (
          <article key={title} className="glass-card rounded-[2rem] p-6">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-content">
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-black">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-base-content/65">{description}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <article className="glass-card rounded-[2rem] p-6 lg:col-span-2">
          <h2 className="text-2xl font-black">Caractéristique du projet</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-base-200 p-4">
              <ShieldCheck className="mb-3 h-6 w-6 text-success" />
              <p className="font-bold">Robustesse</p>
              <p className="mt-1 text-sm text-base-content/65">Validation automatique des nombres, taux et contraintes électorales.</p>
            </div>
            <div className="rounded-2xl bg-base-200 p-4">
              <Vote className="mb-3 h-6 w-6 text-primary" />
              <p className="font-bold">Créativité</p>
              <p className="mt-1 text-sm text-base-content/65">Cas présidentiel avec variables sociales et électorales exploitables.</p>
            </div>
            <div className="rounded-2xl bg-base-200 p-4">
              <BarChart3 className="mb-3 h-6 w-6 text-secondary" />
              <p className="font-bold">Efficacité</p>
              <p className="mt-1 text-sm text-base-content/65">Dashboard clair, pages séparées et interprétations automatiques.</p>
            </div>
          </div>
        </article>
        <article className="glass-card rounded-[2rem] p-6">
          <h2 className="text-2xl font-black">Pages incluses</h2>
          <ul className="mt-4 space-y-2 text-sm text-base-content/70">
            <li>• Tableau de bord</li>
            <li>• Collecte des données</li>
            <li>• Données et export CSV</li>
            <li>• Analyse descriptive</li>
            <li>• Régression simple et multiple</li>
            <li>• Classification supervisée / non supervisée</li>
            <li>• Page À propos / TP</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
