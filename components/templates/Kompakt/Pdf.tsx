import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

const styles = StyleSheet.create({
  page: { paddingHorizontal: 40, paddingVertical: 40, fontFamily: "Inter", fontSize: 9, color: "#18181b", lineHeight: 1.4 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", borderBottomWidth: 1, paddingBottom: 8, marginBottom: 14 },
  name: { fontSize: 20, fontWeight: "bold", color: "#09090b" },
  title: { fontSize: 9, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 1.5, marginTop: 2 },
  contactRight: { fontSize: 8.5, color: "#3f3f46", textAlign: "right" },
  summary: { marginBottom: 12 },
  twoCol: { flexDirection: "row" },
  left: { width: "60%", paddingRight: 16 },
  right: { width: "40%" },
  section: { marginBottom: 10 },
  sectionTitle: { fontSize: 8, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 4 },
  itemBlock: { marginBottom: 6 },
  position: { fontWeight: 600, color: "#09090b" },
  meta: { fontSize: 8.5, color: "#71717a" },
  bullet: { flexDirection: "row", marginTop: 1 },
  bulletDot: { width: 7, fontSize: 8.5 },
  bulletText: { flex: 1 },
  skillRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 1 },
  dotRow: { flexDirection: "row", gap: 2 },
  dot: { width: 3.5, height: 3.5, borderRadius: 2 },
});

export function KompaktPdf({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={[styles.header, { borderBottomColor: theme.accent }]}>
          <View>
            <Text style={styles.name}>{name}</Text>
            {personal.title ? <Text style={[styles.title, { color: theme.accent }]}>{personal.title}</Text> : null}
          </View>
          <View>
            {personal.email ? <Text style={styles.contactRight}>{personal.email}</Text> : null}
            {personal.phone ? <Text style={styles.contactRight}>{personal.phone}</Text> : null}
            {personal.location ? <Text style={styles.contactRight}>{personal.location}</Text> : null}
            {personal.linkedin ? <Text style={styles.contactRight}>{personal.linkedin}</Text> : null}
            {personal.website ? <Text style={styles.contactRight}>{personal.website}</Text> : null}
          </View>
        </View>

        {summary ? <Text style={styles.summary}>{summary}</Text> : null}

        <View style={styles.twoCol}>
          <View style={styles.left}>
            {experience.length > 0 ? (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Tapasztalat</Text>
                {experience.map((e) => (
                  <View key={e.id} style={styles.itemBlock} wrap={false}>
                    <Text style={styles.position}>{e.position}</Text>
                    <Text style={styles.meta}>{joinNonEmpty([e.company, e.location, formatDateRange(e.startDate, e.endDate)])}</Text>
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
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Tanulmányok</Text>
                {education.map((e) => (
                  <View key={e.id} style={styles.itemBlock} wrap={false}>
                    <Text style={styles.position}>{[e.degree, e.field].filter(Boolean).join(" · ")}</Text>
                    <Text style={styles.meta}>{joinNonEmpty([e.institution, formatDateRange(e.startDate, e.endDate)])}</Text>
                    {e.description ? <Text>{e.description}</Text> : null}
                  </View>
                ))}
              </View>
            ) : null}
          </View>
          <View style={styles.right}>
            {skills.length > 0 ? (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Készségek</Text>
                {skills.map((s) => (
                  <View key={s.id} style={styles.skillRow}>
                    <Text>{s.name}</Text>
                    {s.level > 0 ? (
                      <View style={styles.dotRow}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <View key={i} style={[styles.dot, { backgroundColor: i < s.level ? theme.accent : "#d4d4d8" }]} />
                        ))}
                      </View>
                    ) : null}
                  </View>
                ))}
              </View>
            ) : null}
            {languages.length > 0 ? (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Nyelvek</Text>
                {languages.map((l) => (
                  <Text key={l.id}>
                    <Text style={{ fontWeight: 600 }}>{l.name}</Text>
                    {l.level ? <Text style={{ color: "#52525b" }}> — {l.level}</Text> : null}
                  </Text>
                ))}
              </View>
            ) : null}
            {(other.hobbies || other.drivingLicense || other.references) && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Egyéb</Text>
                {other.drivingLicense ? <Text>Jogosítvány: {other.drivingLicense}</Text> : null}
                {other.hobbies ? <Text>Hobbi: {other.hobbies}</Text> : null}
                {other.references ? <Text>Ajánlók: {other.references}</Text> : null}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
}

export default KompaktPdf;
