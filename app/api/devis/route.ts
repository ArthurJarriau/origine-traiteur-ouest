import { NextResponse } from "next/server";
import { Resend } from "resend";
import { DevisState } from "@/lib/devis";

const FORMULE_LABELS: Record<string, string> = {
  degustation: "Formule Dégustation",
  privilege: "Formule Privilège",
  surmesure: "Sur-mesure",
};

function formatDate(date: string) {
  if (!date) return "À préciser";
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function buildEmailHtml(data: DevisState): string {
  const lieu =
    [data.venue, data.city, data.postalCode].filter(Boolean).join(", ") ||
    "À préciser";

  const fields: [string, string][] = [
    ["Type d'événement", data.eventType],
    ["Formule", (FORMULE_LABELS[data.formule] ?? data.formule) || "—"],
    ["Nombre de convives", `${data.guests} personnes`],
    ["Date souhaitée", formatDate(data.date)],
    ["Lieu", lieu],
    ["Nom complet", data.fullName || "—"],
    ["Email", data.email || "—"],
    ["Téléphone", data.phone || "—"],
  ];

  const rows = fields
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 16px;font-family:Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#9c8b7a;vertical-align:top;width:40%;border-bottom:1px solid #f0e8d8;">${label}</td>
        <td style="padding:10px 16px;font-family:Georgia,serif;font-size:14.5px;color:#221c18;vertical-align:top;border-bottom:1px solid #f0e8d8;">${value}</td>
      </tr>`
    )
    .join("");

  const detailsBlock = data.details
    ? `
    <tr>
      <td colspan="2" style="padding:10px 16px;border-bottom:1px solid #f0e8d8;">
        <div style="font-family:Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#9c8b7a;margin-bottom:8px;">Informations complémentaires</div>
        <div style="font-family:Georgia,serif;font-size:14px;color:#3d3129;line-height:1.65;background:#f9f5ee;border-left:3px solid #b5562f;padding:12px 16px;border-radius:0 3px 3px 0;">${data.details.replace(/\n/g, "<br>")}</div>
      </td>
    </tr>`
    : "";

  const date = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:32px 0;background-color:#f5efe4;font-family:Georgia,serif;">
  <div style="max-width:580px;margin:0 auto;background:#ffffff;border-radius:4px;overflow:hidden;box-shadow:0 4px 24px rgba(34,28,24,0.10);">

    <!-- Header -->
    <div style="background-color:#221c18;padding:28px 40px 24px;text-align:center;">
      <div style="font-family:Arial,sans-serif;font-size:13px;font-weight:700;letter-spacing:0.28em;color:#c9a96e;margin:0 0 4px;">ORIGINE TRAITEUR OUEST</div>
      <div style="font-family:Arial,sans-serif;font-size:11px;color:rgba(245,239,228,0.45);letter-spacing:0.06em;">Cuisine minute au feu de bois · Grand Ouest</div>
    </div>

    <!-- Title -->
    <div style="padding:32px 40px 8px;">
      <h1 style="font-family:Georgia,serif;font-size:26px;font-weight:600;color:#221c18;margin:0 0 6px;letter-spacing:-0.01em;">Nouvelle demande de devis</h1>
      <p style="font-family:Arial,sans-serif;font-size:13px;color:#9c8b7a;margin:0;">Reçue le ${date}</p>
    </div>

    <hr style="border:none;border-top:1px solid rgba(34,28,24,0.08);margin:20px 40px;">

    <!-- Fields -->
    <div style="padding:0 24px;">
      <table style="width:100%;border-collapse:collapse;">
        ${rows}
        ${detailsBlock}
      </table>
    </div>

    <hr style="border:none;border-top:1px solid rgba(34,28,24,0.08);margin:20px 40px;">

    <!-- Footer -->
    <div style="padding:0 40px 28px;">
      <p style="font-family:Arial,sans-serif;font-size:11.5px;color:#b0a090;line-height:1.6;margin:0;">
        Cet email a été généré automatiquement depuis le formulaire de devis du site Origine Traiteur Ouest.${data.email ? ` Répondre à cet email contactera directement ${data.email}.` : ""}
      </p>
    </div>

  </div>
</body>
</html>`;
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "RESEND_API_KEY n'est pas configurée." },
      { status: 500 }
    );
  }

  const recipient = process.env.QUOTE_RECIPIENT_EMAIL;
  if (!recipient) {
    return NextResponse.json(
      { error: "QUOTE_RECIPIENT_EMAIL n'est pas configurée." },
      { status: 500 }
    );
  }

  const data: DevisState = await request.json();

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from:
      process.env.RESEND_FROM_EMAIL ||
      "Origine Traiteur Ouest <onboarding@resend.dev>",
    to: recipient,
    replyTo: data.email || undefined,
    subject: `Nouvelle demande de devis — ${data.eventType} · ${FORMULE_LABELS[data.formule] ?? data.formule} (${data.guests} pers.)`,
    html: buildEmailHtml(data),
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
