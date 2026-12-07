/** Formato do lead e validacao, usados no formulario e na rota /api/lead. */
export type Lead = {
  nome: string;
  whatsapp: string;
  email?: string;
  interesse: string;
  mensagem?: string;
  consentimento: boolean;
  /** Pagina e bloco de onde o lead veio (ex.: "/empreendimentos/diamond#plantas"). */
  origem: string;
  utm?: Record<string, string>;
};

export const interesses = [
  "Diamond Residencial (Ubatuba)",
  "Âmbar (Ubatuba)",
  "Rembrandt (Taubaté)",
  "Investir com a Coli",
  "Sou corretor ou imobiliária",
  "Já sou cliente Coli",
  "Tenho um terreno",
  "Outro assunto",
] as const;

export function validateLead(input: unknown): { ok: true; lead: Lead } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const d = (input ?? {}) as Record<string, unknown>;
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

  const nome = str(d.nome, 120);
  const whatsapp = str(d.whatsapp, 20);
  const email = str(d.email, 160);
  const interesse = str(d.interesse, 80);
  const mensagem = str(d.mensagem, 1000);
  const origem = str(d.origem, 200);
  const digits = whatsapp.replace(/\D/g, "");

  if (nome.length < 2) errors.nome = "Informe seu nome.";
  if (digits.length < 10 || digits.length > 11) errors.whatsapp = "Informe um WhatsApp com DDD.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Confira o e-mail.";
  if (!interesse) errors.interesse = "Escolha um assunto.";
  if (d.consentimento !== true) errors.consentimento = "Precisamos do seu aceite para entrar em contato.";

  if (Object.keys(errors).length) return { ok: false, errors };

  const utm: Record<string, string> = {};
  if (d.utm && typeof d.utm === "object") {
    for (const [k, v] of Object.entries(d.utm as Record<string, unknown>).slice(0, 12)) {
      if (typeof v === "string" && v) utm[k.slice(0, 40)] = v.slice(0, 300);
    }
  }
  return { ok: true, lead: { nome, whatsapp, email: email || undefined, interesse, mensagem: mensagem || undefined, consentimento: true, origem, utm } };
}
