import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

const styles = StyleSheet.create({
  page: {
    paddingHorizontal: 56,
    paddingVertical: 64,
    fontFamily: "Inter",
    fontSize: 10,
    color: "#18181b",
    lineHeight: 1.55,
  },
  header: { textAlign: "center" },
  name: { fontSize: 28, fontWeight: "normal", letterSpacing: -0.5 },
  title: { marginTop: 4, fontSize: 11, fontWeight: 500, color: "#3f3f46" },
  contact: { marginTop: 6, fontSize: 9, color: "#71717a" },
  hr: { borderBottomWidth: 0.5, borderBottomColor: "#e4e4e7", marginVertical: 18 },
  section: { marginBottom: 18 },
  sectionTitle: {
    fontSize: 9,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 2,
    marginBottom: 8,
  },
  itemRow: { flexDirection: "row", marginBottom: 8 },
  itemDate: { width: 64, fontSize: 9, color: "#71717a", paddingTop: 1 },
  itemBody: { flex: 1 },
  position: { fontWeight: 600, color: "#09090b" },
  meta: { fontSize: 9.5, color: "#52525b" },
  bullet: { flexDirection: "row", marginTop: 2 },
  bulletDot: { width: 8, fontSize: 9 },
  bulletText: { flex: 1 },
  twoCol: { flexDirection: "row", gap: 24 },
  half: { width: "48%" },
});

export function MinimalPdf({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const contactLine = joinNonEmpty(
    [personal.email, personal.phone, personal.location, personal.website, personal.linkedin],
    " · ",
  );

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={[styles.name, { color: theme.accent }]}>{name}</Text>
          {personal.title ? <Text style={styles.title}>{personal.title}</Text> : null}
          {contactLine ? <Text style={styles.contact}>{contactLine}</Text> : null}
        </View>

        <View style={styles.hr} />

        {summary ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent }]}>Bemutatkozás</Text>
            <Text>{summary}</Text>
          </View>
        ) : null}

        {experience.length > 0 ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent }]}>Tapasztalat</Text>
            {experience.map((e) => (
              <View key={e.id} style={styles.itemRow} wrap={false}>
                <Text style={styles.itemDate}>{formatDateRange(e.startDate, e.endDate)}</Text>
                <View style={styles.itemBody}>
                  <Text style={styles.position}>{e.position || "Pozíció"}</Text>
                  <Text style={styles.meta}>{joinNonEmpty([e.company, e.location])}</Text>
                  {bulletLines(e.description).map((line, i) => (
                    <View key={i} style={styles.bullet}>
                      <Text style={styles.bulletDot}>•</Text>
                      <Text style={styles.bulletText}>{line}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        ) : null}

        {education.length > 0 ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent }]}>Tanulmányok</Text>
            {education.map((e) => (
              <View key={e.id} style={styles.itemRow} wrap={false}>
                <Text style={styles.itemDate}>{formatDateRange(e.startDate, e.endDate)}</Text>
                <View style={styles.itemBody}>
                  <Text style={styles.position}>
                    {[e.degree, e.field].filter(Boolean).join(" · ") || "Végzettség"}
                  </Text>
                  <Text style={styles.meta}>{e.institution}</Text>
                  {e.description ? <Text>{e.description}</Text> : null}
                </View>
              </View>
            ))}
          </View>
        ) : null}

        {(skills.length > 0 || languages.length > 0) && (
          <View style={styles.twoCol}>
            {skills.length > 0 ? (
              <View style={styles.half}>
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Készségek</Text>
                <Text>{skills.map((s) => s.name).join(" · ")}</Text>
              </View>
            ) : (
              <View style={styles.half} />
            )}
            {languages.length > 0 ? (
              <View style={styles.half}>
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Nyelvek</Text>
                {languages.map((l) => (
                  <Text key={l.id}>
                    <Text style={{ fontWeight: 600 }}>{l.name}</Text>
                    {l.level ? <Text style={{ color: "#52525b" }}> — {l.level}</Text> : null}
                  </Text>
                ))}
              </View>
            ) : null}
          </View>
        )}

        {(other.hobbies || other.drivingLicense || other.references) && (
          <View style={[styles.section, { marginTop: 18 }]}>
            <Text style={[styles.sectionTitle, { color: theme.accent }]}>Egyéb</Text>
            {other.hobbies ? (
              <Text>
                <Text style={{ fontWeight: 600 }}>Hobbi: </Text>
                {other.hobbies}
              </Text>
            ) : null}
            {other.drivingLicense ? (
              <Text>
                <Text style={{ fontWeight: 600 }}>Jogosítvány: </Text>
                {other.drivingLicense}
              </Text>
            ) : null}
            {other.references ? (
              <Text>
                <Text style={{ fontWeight: 600 }}>Ajánlók: </Text>
                {other.references}
              </Text>
            ) : null}
          </View>
        )}
      </Page>
    </Document>
  );
}

export default MinimalPdf;
