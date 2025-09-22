import BlurText from "@/components/BlurText";

export default function HomePage() {
  return (
    <main className="min-h-[140vh] px-6 md:px-10 pt-32">
      <section className="max-w-4xl mx-auto space-y-8">
        <BlurText
          as="h1"
          text="Bienvenue sur Finalfantsay"
          className="text-5xl md:text-7xl leading-tight"
        />
        <p className="text-lg/relaxed opacity-80">
          Scrollez vers le bas pour voir l&apos;animation de texte flouté à l&apos;apparition,
          l&apos;effet de flou graduel en haut de page et l&apos;arrière-plan &ldquo;Gradient Blinds&rdquo;.
        </p>
      </section>

      <section className="max-w-4xl mx-auto mt-24 space-y-6">
        <BlurText
          as="h2"
          text="Sections élégantes avec Garamond"
          className="text-3xl md:text-5xl"
        />
        <p className="opacity-80">
          Les titres utilisent “ITC Garamond Std Book Italic”. Vous pouvez remplacer vos &lt;h1&gt; / &lt;h2&gt; par le composant &lt;BlurText&gt; pour l&apos;animation à l&apos;apparition.
        </p>
      </section>

      <section className="max-w-4xl mx-auto mt-24 space-y-6">
        <BlurText
          as="h2"
          text="Prêt pour Vercel"
          className="text-3xl md:text-5xl"
        />
        <p className="opacity-80">
          Ce kit est prêt pour Next.js App Router et Tailwind. Mettez simplement la police en /public/fonts et déployez.
        </p>
      </section>
    </main>
  );
}
