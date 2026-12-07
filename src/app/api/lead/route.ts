import { NextResponse } from "next/server";
import { validateLead } from "@/lib/lead";

/**
 * Recebe os leads dos formularios do site.
 *
 * TODO (integracao com o CRM): hoje a rota so valida e registra no log do servidor.
 * Para integrar, enviar `result.lead` para o CRM escolhido aqui (ex.: fetch para o webhook
 * do CRM com a chave em variavel de ambiente, nunca no codigo). O lead ja traz `origem`
 * (pagina e bloco) e `utm` (campanha), para o CRM saber de onde veio.
 * Enquanto isso nao existir, os contatos enviados pelo site NAO chegam a ninguem: o
 * caminho que funciona e o botao de WhatsApp.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { form: "Envio inválido." } }, { status: 400 });
  }

  // Campo-isca: pessoas nao veem nem preenchem. Robo que preencher recebe "ok" e e ignorado.
  if (typeof (body as Record<string, unknown>)?.site === "string" && (body as Record<string, string>).site) {
    return NextResponse.json({ ok: true });
  }

  const result = validateLead(body);
  if (!result.ok) return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });

  console.log("[lead]", JSON.stringify({ ...result.lead, recebidoEm: new Date().toISOString() }));
  return NextResponse.json({ ok: true });
}
