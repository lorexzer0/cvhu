import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

const styles = StyleSheet.create({
  page: { paddingTop: 48, paddingHorizontal: 56, paddingBottom: 48, fontFamily: "Inter", fontSize: 10, color: "#18181b", lineHeight: 1.5 },
  header: { borderBottomWidth: 3, paddingBottom: 16, marginBottom: 18, textAlign: "center" },
  name: { fontSize: 20, fontWeight: "bold", letterSpacing: 1.4, color: "#09090b" },
  title: { fontSize: 10.5, color: "#52525b", marginTop: 3 },
  contact: { fontSize: 9, color: "#3f3f46", marginTop: 8 },
  section: { marginBottom: 14 },
  sectionTitle: { fontSize: 9, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 2.5, borderBottomWidth: 0.6, paddingBottom: 1, marginBottom: 6 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between" },
  position: { fontWeight: 600, color: "#09090b" },
  dates: { fontSize: 8.5, color: "#71717a" },
  meta: { fontSize: 8.5, color: "#52525b" },
  bullet: { flexDirection: "row", marginTop: 1 },
  bulletDot: { width: 8, fontSize: 9 },
  bulletText: { flex: 1 },
  itemBlock: { marginBottom: 6 },
});

export function AkademiaiPdf({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location], " · ");
  const links = joinNonEmpty([personal.website, personal.linkedin], " · ");

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={[styles.header, { borderBottomColor: theme.accent }]}>
          <Text style={styles.name}>{name.toUpperCase()}</Text>
          {personal.title ? <Text style={styles.title}>{personal.title}</Text> : null}
          {contact ? <Text style={styles.contact}>{contact}</Text> : null}
          {links ? <Text style={[styles.contact, { marginTop: 1 }]}>{links}</Text> : null}
        </View>

        {summary ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent, borderBottomColor: theme.accent }]}>Összefoglaló</Text>
            <Text>{summary}</Text>
          </View>
        ) : null}

        {experience.length > 0 ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent, borderBottomColor: theme.accent }]}>Szakmai tapasztalat</Text>
            {experience.map((e) => (
              <View key={e.id} style={styles.itemBlock} wrap={false}>
                <View style={styles.rowBetween}>
                  <Text>
                    <Text style={styles.position}>{e.position}</Text>
                    {e.company ? <Text> — {e.company}</Text> : null}
                  </Text>
                  <Text style={styles.dates}>{formatDateRange(e.startDate, e.endDate)}</Text>
                </View>
                {e.location ? <Text style={styles.meta}>{e.location}</Text> : null}
                {bulletLines(e.description).map((l, i) => (
                  <View key={i} style={styles.bullet}>
                    <Text style={styles.bulletDot}>•</Text>
                    <Text style={styles.bulletText}>{l}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        ) : null}

        {education.length > 0 ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent, borderBottomColor: theme.accent }]}>Tudományos végzettség</Text>
            {education.map((e) => (
              <View key={e.id} style={styles.itemBlock} wrap={false}>
                <View style={styles.rowBetween}>
                  <Text style={styles.position}>{[e.degree, e.field].filter(Boolean).join(", ")}</Text>
                  <Text style={styles.dates}>{formatDateRange(e.startDate, e.endDate)}</Text>
                </View>
                <Text style={styles.meta}>{e.institution}</Text>
                {e.description ? <Text>{e.description}</Text> : null}
              </View>
            ))}
          </View>
        ) : null}

        {skills.length > 0 ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent, borderBottomColor: theme.accent }]}>Kompetenciák</Text>
            <Text>{skills.map((s) => s.name).join(", ")}</Text>
          </View>
        ) : null}

        {languages.length > 0 ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent, borderBottomColor: theme.accent }]}>Nyelvtudás</Text>
            <Text>{languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ""}`).join(", ")}</Text>
          </View>
        ) : null}

        {(other.hobbies || other.drivingLicense || other.references) && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent, borderBottomColor: theme.accent }]}>Kiegészítő információk</Text>
            {other.hobbies ? <Text><Text style={{ fontWeight: 600 }}>Érdeklődés: </Text>{other.hobbies}</Text> : null}
            {other.drivingLicense ? <Text><Text style={{ fontWeight: 600 }}>Jogosítvány: </Text>{other.drivingLicense}</Text> : null}
            {other.references ? <Text><Text style={{ fontWeight: 600 }}>Ajánlók: </Text>{other.references}</Text> : null}
          </View>
        )}
      </Page>
    </Document>
  );
}

export default AkademiaiPdf;
