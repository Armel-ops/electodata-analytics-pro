import { BookOpenCheck, Cloud, Database, Italic, Mail, Rocket, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/page-header";

const checklist = [
  "Collecte des données en ligne par formulaire",
  "Analyse descriptive : moyenne, variance, écart-type, fréquences",
  "Série statistique bivariée : nuage de points entre deux variables",
  "Covariance et corrélation avec interprétation automatique",
  "Régression linéaire simple : b0, b1, droite, R²",
  "Régression multiple : plusieurs variables explicatives",
  "Tableau de contingence pour variables qualitatives",
  "Classification supervisée et non supervisée",
  "Base de données Supabase PostgreSQL optionnelle",
];

export default function AProposPage() {
  return (
    <div>
      <PageHeader
        badge="Projet INF 232 EC2"
        title="À propos de la plateforme"
        description="Cette page explique la relation entre ElectoData Analytics, les exigences du TP et les notions du cours d’analyse de données."
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="glass-card rounded-[2rem] p-6">
          <h2 className="flex items-center gap-3 text-2xl font-black"><BookOpenCheck className="h-6 w-6 text-primary" /> Objectif pédagogique</h2>
          <p className="mt-4 leading-7 text-base-content/70">
            ElectoData Analytics est une plateforme de collecte et d’analyse descriptive des données électorales d’une élection présidentielle. Elle permet de relier la pratique du développement web aux notions statistiques du programme 232.
          </p>
          <div className="mt-6 grid gap-3">
            {checklist.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-2xl bg-base-200 p-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                <span className="text-sm text-base-content/75">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6">
          <article className="glass-card rounded-[2rem] p-6">
            <h2 className="flex items-center gap-3 text-2xl font-black"><Database className="h-6 w-6 text-secondary" /> Base de données</h2>
            <p className="mt-4 text-sm leading-6 text-base-content/70">
              La plateforme ElectoData Analytics utilise Supabase comme système de base de données en ligne. Supabase permet de stocker de manière fiable toutes les données collectées sur les résultats de l’élection présidentielle.
            </p>
          </article>

          <article className="glass-card rounded-[2rem] p-6">
            <h2 className="flex items-center gap-3 text-2xl font-black"><Cloud className="h-6 w-6 text-info" /> Déploiement</h2>
            <p className="mt-4 text-sm leading-6 text-base-content/70">
              La plateforme ElectoData Analytics est déployée sur Vercel, une plateforme cloud spécialisée dans l’hébergement des applications web modernes, notamment celles développées avec Next.js.
            </p>
          </article>

          <article className="glass-card rounded-[2rem] p-6">
            <h2 className="flex items-center gap-3 text-2xl font-black"><Mail className="h-6 w-6 text-accent" />Pour plus de Details</h2>
            <div className="mockup-code mt-4 text-sm">
              <pre data-prefix=">"><code>Bonjour Monsieur,</code></pre>
              <pre data-prefix=">"><code>Contactez moi au : (+237) 658 137 926</code></pre>
              <pre data-prefix=">"><code><i>armelessama807@gmail.com</i></code></pre>
              <pre data-prefix=">"><code>Cordialement, Essama Belinga</code></pre>
            </div>
          </article>
        </section>
      </div>

      <section className="glass-card mt-6 rounded-[2rem] p-6">
        <h2 className="flex items-center gap-3 text-2xl font-black"><Rocket className="h-6 w-6 text-primary" /> Technologies utilisées</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl bg-base-200 p-4"><p className="font-bold">Next.js</p><p className="text-sm text-base-content/60">routing et interface</p></div>
          <div className="rounded-2xl bg-base-200 p-4"><p className="font-bold">TypeScript</p><p className="text-sm text-base-content/60">code robuste</p></div>
          <div className="rounded-2xl bg-base-200 p-4"><p className="font-bold">Tailwind + DaisyUI</p><p className="text-sm text-base-content/60">design professionnel</p></div>
          <div className="rounded-2xl bg-base-200 p-4"><p className="font-bold">Supabase</p><p className="text-sm text-base-content/60">PostgreSQL en ligne</p></div>
        </div>
      </section>
    </div>
  );
}
