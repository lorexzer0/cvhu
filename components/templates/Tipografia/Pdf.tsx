import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

const styles = StyleSheet.create({
  page: { paddingHorizontal: 60, paddingVertical: 70, fontFamily: "Inter", fontSize: 10, color: "#18181b", lineHeight: 1.5 },
  header: { marginBottom: 28 },
  nameTop: { fontSize: 48, color: "#09090b", lineHeight: 1 },
  nameBottom: { fontSize: 48, lineHeight: 1 },
  bar: { width: 50, height: 3, marginTop: 14 },
  title: { fontSize: 11, fontWeight: 600, marginTop: 12, color: "#3f3f46" },
  contact: { fontSize: 9, color: "#71717a", marginTop: 2 },
  section: { marginBottom: 16 },
  sectionTitle: { fontSize: 8.5, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 3, color: "#a1a1aa", marginBottom: 6 },
  itemBlock: { marginBottom: 8 },
  meta: { fontSize: 8.5, textTransform: "uppercase", letterSpacing: 1.5, color: "#71717a" },
  position: { fontSize: 11, fontWeight: 500, color: "#09090b", marginTop: 1 },
  company: { color: "#52525b" },
  bullet: { flexDirection: "row", marginTop: 1 },
  bulletDot: { width: 8, fontSize: 9 },
  bulletText: { flex: 1 },
  twoCol: { flexDirection: "row", gap: 32, marginBottom: 16 },
  half: { width: "48%" },
});

export function TipografiaPdf({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const last = personal.lastName || "Vezetéknév";
  const first = personal.firstName || "Keresztnév";
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location, personal.website, personal.linkedin], " · ");

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.nameTop}>{last}</Text>
          <Text style={[styles.nameBottom, { color: theme.accent }]}>{first}.</Text>
          <View style={[styles.bar, { backgroundColor: theme.accent }]} />
          {personal.title ? <Text style={styles.title}>{personal.title}</Text> : null}
          {contact ? <Text style={styles.contact}>{contact}</Text> : null}
        </View>

        {summary ? (
          <View style={styles.section}>
            <Text>{summary}</Text>
          </View>
        ) : null}

        {experience.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tapasztalat</Text>
            {experience.map((e) => (
              <View key={e.id} style={styles.itemBlock} wrap={false}>
                <Text style={styles.meta}>{formatDateRange(e.startDate, e.endDate)}</Text>
                <Text style={styles.position}>{e.position}</Text>
                <Text style={styles.company}>{joinNonEmpty([e.company, e.location])}</Text>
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
            <Text style={styles.sectionTitle}>Tanulmányok</Text>
            {education.map((e) => (
              <View key={e.id} style={styles.itemBlock} wrap={false}>
                <Text style={styles.meta}>{formatDateRange(e.startDate, e.endDate)}</Text>
                <Text style={styles.position}>{[e.degree, e.field].filter(Boolean).join(" · ")}</Text>
                <Text style={styles.company}>{e.institution}</Text>
              </View>
            ))}
          </View>
        ) : null}

        <View style={styles.twoCol}>
          {skills.length > 0 ? (
            <View style={styles.half}>
              <Text style={styles.sectionTitle}>Készségek</Text>
              <Text>{skills.map((s) => s.name).join(", ")}</Text>
            </View>
          ) : <View style={styles.half} />}
          {languages.length > 0 ? (
            <View style={styles.half}>
              <Text style={styles.sectionTitle}>Nyelvek</Text>
              {languages.map((l) => (
                <Text key={l.id}>{l.name}{l.level ? ` (${l.level})` : ""}</Text>
              ))}
            </View>
          ) : null}
        </View>

        {(other.hobbies || other.drivingLicense || other.references) && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Egyéb</Text>
            {other.drivingLicense ? <Text>Jogosítvány — {other.drivingLicense}</Text> : null}
            {other.hobbies ? <Text>{other.hobbies}</Text> : null}
            {other.references ? <Text>Ajánlók: {other.references}</Text> : null}
          </View>
        )}
      </Page>
    </Document>
  );
}

export default TipografiaPdf;
