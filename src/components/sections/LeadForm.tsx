"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { interesses, validateLead } from "@/lib/lead";
import { readUtm } from "@/lib/utm";
import { maskPhone, whatsappUrl } from "@/lib/whatsapp";

type Props = {
  /** Pagina e bloco de origem, enviados junto com o lead. */
  origem: string;
  /** Assunto que ja vem escolhido. */
  interesse?: string;
  /** Sobre fundo azul. */
  tone?: "light" | "azul";
  submitLabel?: string;
  /** Esconde a escolha de assunto e envia sempre `interesse` (formulario de um empreendimento). */
  fixedInteresse?: boolean;
  /** So nome e WhatsApp, lado a lado (formulario curto do rodape). */
  mini?: boolean;
  /** Campos em uma coluna so, para caber em um card estreito. */
  compact?: boolean;
  /** Mostra o campo de mensagem. */
  withMessage?: boolean;
  successTitle?: string;
  successText?: string;
  /** Chamado quando o envio da certo (ex.: liberar o download das plantas). */
  onSuccess?: () => void;
};

const isStatic = process.env.NEXT_PUBLIC_STATIC === "1";

/**
 * Formulario de contato: nome, WhatsApp com mascara, e-mail opcional, interesse e aceite
 * LGPD. Envia para /api/lead com a origem e as UTMs da visita. Se a rota nao existir
 * (publicacao estatica) ou falhar, abre o WhatsApp com os dados ja escritos.
 */
export function LeadForm({ origem, interesse, tone = "light", submitLabel = "Quero falar com um consultor", withMessage = false, fixedInteresse = false, compact = false, mini = false, successTitle = "Recebemos seu contato.", successText = "Um consultor da Coli fala com você pelo WhatsApp informado.", onSuccess }: Props) {
  const id = useId();
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const azul = tone === "azul";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      nome: String(form.get("nome") ?? ""),
      whatsapp: phone,
      email: String(form.get("email") ?? ""),
      interesse: String(form.get("interesse") ?? ""),
      mensagem: String(form.get("mensagem") ?? ""),
      consentimento: form.get("consentimento") === "on",
      origem,
      utm: readUtm() as Record<string, string>,
      site: String(form.get("site") ?? ""),
    };
    const check = validateLead(payload);
    if (!check.ok) {
      setErrors(check.errors);
      return;
    }
    setErrors({});
    setState("sending");

    const openWhatsApp = () => {
      const lines = [`Olá! Sou ${payload.nome}.`, `Assunto: ${payload.interesse}.`, payload.mensagem, payload.email ? `E-mail: ${payload.email}` : "", `(enviado pelo site, ${origem})`];
      window.open(whatsappUrl(lines.filter(Boolean).join("\n")), "_blank", "noopener");
    };

    let sent = false;
    if (!isStatic) {
      try {
        const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        sent = res.ok;
      } catch {
        sent = false;
      }
    }
    if (!sent) openWhatsApp();
    setState("done");
    onSuccess?.();
  }

  if (state === "done") {
    return (
      <div role="status" className={`rounded-card border p-8 ${azul ? "border-line-light" : "border-line bg-branco"}`}>
        <p className="display text-display-md">{successTitle}</p>
        <p className={`mt-4 max-w-[40ch] ${azul ? "text-branco/85" : "text-mute"}`}>{successText}</p>
      </div>
    );
  }

  const labelCls = `label block ${azul ? "text-branco/80" : "text-mute"}`;
  const errCls = `mt-1.5 text-[0.8125rem] font-medium ${azul ? "text-[#ffd9a8]" : "text-[#a3341f]"}`;

  return (
    <form onSubmit={onSubmit} noValidate className={`grid gap-6 ${azul ? "on-azul" : ""}`}>
      <div className={`grid gap-6 ${compact ? "" : mini ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label htmlFor={`${id}-nome`} className={labelCls}>
            Nome
          </label>
          <input id={`${id}-nome`} name="nome" autoComplete="name" required className="field" placeholder="Como podemos te chamar" aria-invalid={!!errors.nome} aria-describedby={errors.nome ? `${id}-nome-e` : undefined} />
          {errors.nome && <p id={`${id}-nome-e`} className={errCls}>{errors.nome}</p>}
        </div>
        <div>
          <label htmlFor={`${id}-whats`} className={labelCls}>
            WhatsApp
          </label>
          <input id={`${id}-whats`} name="whatsapp" type="tel" inputMode="numeric" autoComplete="tel-national" required className="field" placeholder="(12) 90000-0000" value={phone} onChange={(e) => setPhone(maskPhone(e.target.value))} aria-invalid={!!errors.whatsapp} aria-describedby={errors.whatsapp ? `${id}-whats-e` : undefined} />
          {errors.whatsapp && <p id={`${id}-whats-e`} className={errCls}>{errors.whatsapp}</p>}
        </div>
        {!mini && (
        <div>
          <label htmlFor={`${id}-email`} className={labelCls}>
            E-mail <span className="normal-case tracking-normal opacity-80">(opcional)</span>
          </label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" className="field" placeholder="voce@email.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id}-email-e` : undefined} />
          {errors.email && <p id={`${id}-email-e`} className={errCls}>{errors.email}</p>}
        </div>
        )}
        {fixedInteresse && interesse ? <input type="hidden" name="interesse" value={interesse} /> : (
        <div>
          <label htmlFor={`${id}-int`} className={labelCls}>
            Interesse
          </label>
          <select id={`${id}-int`} name="interesse" defaultValue={interesse ?? ""} required className="field appearance-none bg-[length:0.7rem] bg-[right_0.2rem_center] bg-no-repeat pr-6" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='m1 1 4 4 4-4' fill='none' stroke='${azul ? "%23fff" : "%232a2c33"}' stroke-width='1.3'/%3E%3C/svg%3E")` }} aria-invalid={!!errors.interesse}>
            <option value="" disabled>
              Escolha um assunto
            </option>
            {interesses.map((i) => (
              <option key={i} value={i} className="text-grafite">
                {i}
              </option>
            ))}
          </select>
          {errors.interesse && <p className={errCls}>{errors.interesse}</p>}
        </div>
        )}
      </div>

      {withMessage && (
        <div>
          <label htmlFor={`${id}-msg`} className={labelCls}>
            Mensagem <span className="normal-case tracking-normal opacity-80">(opcional)</span>
          </label>
          <textarea id={`${id}-msg`} name="mensagem" rows={3} className="field resize-y" placeholder="Conte o que você procura" />
        </div>
      )}

      {/* Campo-isca contra robos: fica fora da tela e fora da navegacao por teclado. */}
      <div aria-hidden className="absolute left-[-200vw] h-0 w-0 overflow-hidden">
        <label>
          Site
          <input name="site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-small leading-snug">
          <input type="checkbox" name="consentimento" required className="mt-0.5 size-5 shrink-0 cursor-pointer accent-azul" aria-invalid={!!errors.consentimento} />
          <span className={azul ? "text-branco/90" : "text-mute"}>
            Autorizo a Coli a usar meus dados para entrar em contato sobre este assunto, conforme a{" "}
            <Link href="/privacidade" className={`font-medium underline underline-offset-4 ${azul ? "text-branco" : "text-azul"}`}>
              Política de Privacidade
            </Link>
            .
          </span>
        </label>
        {errors.consentimento && <p className={errCls}>{errors.consentimento}</p>}
      </div>

      <div>
        <Button type="submit" variant={azul ? "branco" : "azul"} size="lg" disabled={state === "sending"}>
          {state === "sending" ? "Enviando" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
