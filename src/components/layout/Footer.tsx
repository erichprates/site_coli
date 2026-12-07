import Link from "next/link";
import { CoMark } from "@/components/ui/CoPattern";
import { Confirm } from "@/components/ui/Confirm";
import { Logo } from "@/components/ui/Logo";
import { empreendimentos } from "@/content/empreendimentos";
import { mainNav, secondaryNav, site } from "@/content/site";

/** Rodape de todas as paginas: Grupo Coli, CRECI, redes, privacidade. */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-azul text-branco">
      <CoMark className="absolute -bottom-[12%] -right-[8%] w-[78%] max-w-[70rem] text-azul-claro" />
      <div className="container-page relative pb-10 pt-[clamp(4.5rem,9vw,8rem)]">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo className="h-20 w-auto md:h-24" title="Coli" />
            <p className="display mt-10 max-w-[12ch] text-display-md font-light">{site.slogan}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3">
            <nav aria-label="Empreendimentos">
              <h2 className="label mb-5 text-branco/75">Empreendimentos</h2>
              <ul className="space-y-3">
                {empreendimentos.map((e) => (
                  <li key={e.slug}>
                    <Link href={`/empreendimentos/${e.slug}`} className="underline-offset-4 hover:underline">
                      {e.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/obras-entregues" className="underline-offset-4 hover:underline">
                    Obras entregues
                  </Link>
                </li>
              </ul>
            </nav>
            <nav aria-label="Institucional">
              <h2 className="label mb-5 text-branco/75">A Coli</h2>
              <ul className="space-y-3">
                {[...mainNav.slice(2), ...secondaryNav].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="underline-offset-4 hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="label mb-5 text-branco/75">Canais</h2>
              <ul className="space-y-3">
                <li>
                  <a href={`https://wa.me/${site.whatsapp.number}`} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    WhatsApp {site.whatsapp.display}
                  </a>
                </li>
                {site.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                      {s.label} <span className="text-branco/75">{s.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-line-light pt-7 text-small text-branco/85 md:flex-row md:items-center md:justify-between">
          <p>
            {site.group} · {site.legalName} · <Confirm text={site.creci} />
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacidade" className="underline-offset-4 hover:underline">
              Privacidade e cookies
            </Link>
            <span>© {new Date().getFullYear()} Coli</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
