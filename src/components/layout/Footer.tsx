import Link from "next/link";
import { CoMark } from "@/components/ui/CoPattern";
import { Confirm } from "@/components/ui/Confirm";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { empreendimentos } from "@/content/empreendimentos";
import { mainNav, secondaryNav, site } from "@/content/site";
import { FooterCta } from "./FooterCta";

const socialIcons = { Instagram: InstagramIcon, Facebook: FacebookIcon } as const;

const linkClass = "inline-block py-1 text-branco/80 underline-offset-4 transition-colors hover:text-branco hover:underline";

/** Rodape de todas as paginas: Grupo Coli, CRECI, redes, privacidade. */
export function Footer() {
  const item = (href: string) => [...mainNav, ...secondaryNav].find((n) => n.href === href)!;
  /** Mapa do site enxuto: tres colunas curtas, sem repetir o que ja esta no menu de cima em uma lista so. */
  const colunas = [
    { title: "À venda", links: empreendimentos.map((e) => ({ label: e.name, href: `/empreendimentos/${e.slug}` })) },
    { title: "Sobre a Construtora", links: ["/a-coli", "/obras-entregues", "/investir", "/blog"].map(item) },
    { title: "Atendimento", links: ["/contato", "/corretores", "/cliente", "/terrenos"].map(item) },
  ];
  return (
    <footer className="relative overflow-hidden bg-azul text-branco">
      <CoMark className="absolute -bottom-[18%] -right-[8%] w-[60%] max-w-[52rem] text-azul-claro" />
      <div className="container-page relative pb-7 pt-12 md:pb-8 md:pt-[clamp(3.5rem,6vw,5.5rem)]">
        <FooterCta />
        <div className="grid gap-9 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <div>
            <Logo className="h-12 w-auto md:h-16" title="Coli" />
            <p className="display mt-4 text-[1.25rem] font-light leading-tight md:mt-5 md:text-[1.5rem]">{site.slogan}</p>

            <ul className="mt-6 flex flex-wrap items-center gap-2 min-[360px]:gap-3">
              <li>
                <a
                  href={`https://wa.me/${site.whatsapp.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${site.whatsapp.display}`}
                  className="flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-branco/35 pl-3.5 pr-4 text-small font-medium transition-colors hover:bg-branco hover:text-azul"
                >
                  <WhatsAppIcon className="size-5 shrink-0" />
                  {site.whatsapp.display}
                </a>
              </li>
              {site.social.map((s) => {
                const SocialIcon = socialIcons[s.label];
                return (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} ${s.handle}`}
                      className="flex size-11 items-center justify-center rounded-full border border-branco/35 transition-colors hover:bg-branco hover:text-azul"
                    >
                      <SocialIcon className="size-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="hidden gap-x-6 gap-y-8 border-t border-line-light pt-8 text-small sm:grid sm:grid-cols-3 lg:border-t-0 lg:pt-1">
            {colunas.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h2 className="display mb-3 border-b border-line-light pb-3 text-[1.0625rem] font-normal tracking-[-0.01em] text-branco md:text-[1.125rem]">{c.title}</h2>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={linkClass}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* No celular a ultima linha deixa livre o canto do botao fixo de WhatsApp. */}
        <div className="mt-8 flex flex-col gap-3 border-t border-line-light pt-6 text-[0.8125rem] text-branco/85 md:mt-12 md:flex-row md:items-center md:justify-between md:gap-4">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-2">
            <span>
              {site.group} · {site.legalName}
            </span>
            <span className="whitespace-nowrap">
              <Confirm text={site.creci} />
            </span>
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1 pr-20 md:pr-24">
            <Link href="/privacidade" className="py-1 underline-offset-4 hover:underline">
              Privacidade e cookies
            </Link>
            <span className="py-1">® {new Date().getFullYear()} Coli</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
