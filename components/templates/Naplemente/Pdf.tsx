import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

const styles = StyleSheet.create({
  page: { fontFamily: "Inter", fontSize: 10, color: "#18181b", lineHeight: 1.5 },
  hero: { paddingHorizontal: 48, paddingVertical: 44, color: "#ffffff" },
  heroLabel: { fontSize: 8.5, textTransform: "uppercase", letterSpacing: 3, opacity: 0.9 },
  heroName: { fontSize: 36, fontWeight: "bold", marginTop: 8, lineHeight: 1 },
  heroContact: { fontSize: 9.5, marginTop: 16, opacity: 0.95 },
  body: { paddingHorizontal: 48, paddingTop: 28, paddingBottom: 40 },
  section: { marginBottom: 14 },
  sectionTitle: { fontSize: 12, fontWeight: "bold", marginBottom: 7 },
  card: { borderWidth: 0.5, borderColor: "#e4e4e7", borderRadius: 4, paddingHorizontal: 10, paddingVertical: 7, marginBottom: 6 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  position: { fontWeight: 600, color: "#09090b" },
  dateBadge: { paddingHorizontal: 7, paddingVertical: 1.5, borderRadius: 8, fontSize: 8, fontWeight: 500, color: "#ffffff" },
  meta: { color: "#52525b" },
  bullet: { flexDirection: "row", marginTop: 1 },
  bulletDot: { width: 7, fontSize: 9 },
  bulletText: { flex: 1 },
  twoCol: { flexDirection: "row", gap: 24, marginBottom: 14 },
  half: { width: "48%" },
  pillRow: { flexDirection: "row", flexWrap: "wrap" },
  pill: { paddingHorizontal: 6, paddingVertical: 1.5, borderRadius: 9, borderWidth: 0.5, fontSize: 8.5, marginRight: 4, marginBottom: 4 },
});

export function NaplementePdf({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location, personal.website, personal.linkedin], " · ");

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={[styles.hero, { backgroundColor: theme.accent }]}>
          <Text style={styles.heroLabel}>{personal.title || "Önéletrajz"}</Text>
          <Text style={styles.heroName}>{name}</Text>
          {contact ? <Text style={styles.heroContact}>{contact}</Text> : null}
        </View>
        <View style={styles.body}>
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
                <View key={e.id} style={styles.card} wrap={false}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.position}>{e.position}</Text>
                    <Text style={[styles.dateBadge, { backgroundColor: theme.accent }]}>{formatDateRange(e.startDate, e.endDate)}</Text>
                  </View>
                  <Text style={styles.meta}>{joinNonEmpty([e.company, e.location])}</Text>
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
                <View key={e.id} style={styles.card} wrap={false}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.position}>{[e.degree, e.field].filter(Boolean).join(" · ")}</Text>
                    <Text style={{ fontSize: 8.5, color: "#71717a" }}>{formatDateRange(e.startDate, e.endDate)}</Text>
                  </View>
                  <Text style={styles.meta}>{e.institution}</Text>
                </View>
              ))}
            </View>
          ) : null}

          <View style={styles.twoCol}>
            {skills.length > 0 ? (
              <View style={styles.half}>
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Készségek</Text>
                <View style={styles.pillRow}>
                  {skills.map((s) => (
                    <Text key={s.id} style={[styles.pill, { borderColor: theme.accent, color: theme.accent }]}>{s.name}</Text>
                  ))}
                </View>
              </View>
            ) : <View style={styles.half} />}
            {languages.length > 0 ? (
              <View style={styles.half}>
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Nyelvek</Text>
                {languages.map((l) => (
                  <Text key={l.id}>
                    <Text style={{ fontWeight: 600 }}>{l.name}</Text>
                    {l.level ? <Text style={{ color: "#52525b" }}> · {l.level}</Text> : null}
                  </Text>
                ))}
              </View>
            ) : null}
          </View>

          {(other.hobbies || other.drivingLicense || other.references) && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>Egyéb</Text>
              {other.drivingLicense ? <Text>Jogosítvány: {other.drivingLicense}</Text> : null}
              {other.hobbies ? <Text>{other.hobbies}</Text> : null}
              {other.references ? <Text>Ajánlók: {other.references}</Text> : null}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
}

export default NaplementePdf;
