import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { Confirm } from "@/components/ui/Confirm";
import { privacidade } from "@/content/paginas";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ ...privacidade.seo, path: "/privacidade" });

export default function Privacidade() {
  return (
    <main>
      <PageIntro label="Privacidade" lines={["Privacidade", "e cookies."]} lead="Como a Coli trata os dados enviados por este site." />
      <section className="container-page pb-[var(--spacing-section)]">
        <p className="mb-12 max-w-[70ch] text-body-lg">
          <Confirm text={privacidade.aviso} />
        </p>
        <div className="max-w-[70ch]">
          {privacidade.sections.map((s, i) => (
            <section key={s.title} className="border-t border-line py-9">
              <h2 className="display text-display-md text-azul">
                {i + 1}. {s.title}
              </h2>
              <div className="mt-4 space-y-3 text-body-lg text-grafite">
                {s.text.map((t) => (
                  <p key={t}>
                    <Confirm text={t} />
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
