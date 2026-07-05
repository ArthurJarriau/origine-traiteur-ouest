import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Row,
  Column,
  Section,
  Text,
} from "@react-email/components";
import { DevisState } from "@/lib/devis";

function formatDate(date: string) {
  if (!date) return "À préciser";
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function DevisEmail({ data }: { data: DevisState }) {
  const lieu =
    [data.venue, data.city, data.postalCode].filter(Boolean).join(", ") ||
    "À préciser";

  const fields: [string, string][] = [
    ["Type d'événement", data.eventType],
    ["Nombre de convives", `${data.guests} personnes`],
    ["Date souhaitée", formatDate(data.date)],
    ["Lieu", lieu],
    ["Nom complet", data.fullName || "—"],
    ["Email", data.email || "—"],
    ["Téléphone", data.phone || "—"],
    ["Consentement RGPD", data.consent ? "Oui ✓" : "Non"],
  ];

  return (
    <Html lang="fr">
      <Head />
      <Preview>
        {`Nouvelle demande de devis — ${data.eventType} (${data.guests} pers.)`}
      </Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Text style={brand}>ORIGINE TRAITEUR OUEST</Text>
            <Text style={brandTagline}>Cuisine minute au feu de bois · Grand Ouest</Text>
          </Section>

          {/* Title */}
          <Section style={titleSection}>
            <Heading style={h1}>Nouvelle demande de devis</Heading>
            <Text style={subtitle}>
              Reçue le{" "}
              {new Date().toLocaleDateString("fr-FR", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Fields */}
          <Section style={fieldsSection}>
            {fields.map(([label, value]) => (
              <Row key={label} style={fieldRow}>
                <Column style={labelCol}>
                  <Text style={labelText}>{label}</Text>
                </Column>
                <Column style={valueCol}>
                  <Text style={valueText}>{value}</Text>
                </Column>
              </Row>
            ))}
          </Section>

          {/* Details block */}
          {data.details && (
            <>
              <Hr style={divider} />
              <Section style={detailsSection}>
                <Text style={labelText}>Informations complémentaires</Text>
                <Text style={detailsText}>{data.details}</Text>
              </Section>
            </>
          )}

          <Hr style={divider} />

          {/* Footer */}
          <Section>
            <Text style={footer}>
              Cet email a été généré automatiquement depuis le formulaire de
              devis du site Origine Traiteur Ouest.{data.email ? ` Répondre directement à cet email contactera ${data.email}.` : ""}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

// Styles
const body: React.CSSProperties = {
  backgroundColor: "#f5efe4",
  fontFamily: "'Georgia', 'Times New Roman', serif",
  margin: 0,
  padding: "32px 0",
};

const container: React.CSSProperties = {
  backgroundColor: "#ffffff",
  borderRadius: "4px",
  maxWidth: "580px",
  margin: "0 auto",
  overflow: "hidden",
  boxShadow: "0 4px 24px rgba(34,28,24,0.10)",
};

const header: React.CSSProperties = {
  backgroundColor: "#221c18",
  padding: "28px 40px 24px",
  textAlign: "center",
};

const brand: React.CSSProperties = {
  color: "#c9a96e",
  fontSize: "13px",
  fontFamily: "'Arial', sans-serif",
  fontWeight: "700",
  letterSpacing: "0.28em",
  margin: "0 0 4px",
};

const brandTagline: React.CSSProperties = {
  color: "rgba(245,239,228,0.45)",
  fontSize: "11px",
  fontFamily: "'Arial', sans-serif",
  letterSpacing: "0.06em",
  margin: 0,
};

const titleSection: React.CSSProperties = {
  padding: "32px 40px 8px",
};

const h1: React.CSSProperties = {
  color: "#221c18",
  fontSize: "26px",
  fontWeight: "600",
  margin: "0 0 6px",
  letterSpacing: "-0.01em",
};

const subtitle: React.CSSProperties = {
  color: "#9c8b7a",
  fontSize: "13px",
  fontFamily: "'Arial', sans-serif",
  margin: 0,
};

const divider: React.CSSProperties = {
  borderColor: "rgba(34,28,24,0.08)",
  margin: "20px 40px",
};

const fieldsSection: React.CSSProperties = {
  padding: "0 40px",
};

const fieldRow: React.CSSProperties = {
  marginBottom: "2px",
};

const labelCol: React.CSSProperties = {
  width: "42%",
  verticalAlign: "top",
  paddingRight: "12px",
};

const valueCol: React.CSSProperties = {
  width: "58%",
  verticalAlign: "top",
};

const labelText: React.CSSProperties = {
  color: "#9c8b7a",
  fontSize: "11.5px",
  fontFamily: "'Arial', sans-serif",
  fontWeight: "600",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  margin: "0 0 2px",
};

const valueText: React.CSSProperties = {
  color: "#221c18",
  fontSize: "14.5px",
  margin: "0 0 12px",
};

const detailsSection: React.CSSProperties = {
  padding: "0 40px",
};

const detailsText: React.CSSProperties = {
  color: "#3d3129",
  fontSize: "14px",
  lineHeight: "1.65",
  backgroundColor: "#f9f5ee",
  borderLeft: "3px solid #b5562f",
  padding: "12px 16px",
  borderRadius: "0 3px 3px 0",
  margin: "8px 0 0",
};

const footer: React.CSSProperties = {
  color: "#b0a090",
  fontSize: "11.5px",
  fontFamily: "'Arial', sans-serif",
  lineHeight: "1.6",
  padding: "0 40px 28px",
  margin: 0,
};
