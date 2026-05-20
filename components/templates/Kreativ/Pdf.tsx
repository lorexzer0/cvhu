import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

const styles = StyleSheet.create({
  page: { fontFamily: "Inter", fontSize: 10, color: "#18181b", lineHeight: 1.5 },
  hero: { paddingHorizontal: 48, paddingVertical: 36, color: "#ffffff" },
  heroLabel: { fontSize: 8, textTransform: "uppercase", letterSpacing: 3, opacity: 0.85 },
  heroName: { fontSize: 32, fontWeight: "bold", marginTop: 8 },
  heroContact: { fontSize: 9, marginTop: 16, opacity: 0.92 },
  body: { paddingHorizontal: 48, paddingVertical: 32 },
  section: { marginBottom: 14 },
  sectionTitle: { fontSize: 11, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 6 },
  item: { borderLeftWidth: 2, paddingLeft: 10, marginBottom: 7 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between" },
  position: { fontWeight: "bold", color: "#09090b" },
  meta: { color: "#52525b" },
  dates: { fontSize: 8.5, color: "#71717a" },
  bullet: { flexDirection: "row", marginTop: 1 },
  bulletDot: { width: 8, fontSize: 9 },
  bulletText: { flex: 1 },
  pillRow: { flexDirection: "row", flexWrap: "wrap", gap: 4 },
  pill: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 12, color: "#ffffff", fontSize: 8.5, marginRight: 4, marginBottom: 4 },
  twoCol: { flexDirection: "row", gap: 24, marginBottom: 14 },
  half: { width: "48%" },
});

export function KreativPdf({ cv, theme }: TemplateProps) {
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
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>Rólam</Text>
              <Text>{summary}</Text>
            </View>
          ) : null}

          {experience.length > 0 ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>Tapasztalat</Text>
              {experience.map((e) => (
                <View key={e.id} style={[styles.item, { borderLeftColor: theme.accent }]} wrap={false}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.position}>{e.position}</Text>
                    <Text style={styles.dates}>{formatDateRange(e.startDate, e.endDate)}</Text>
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
                <View key={e.id} style={[styles.item, { borderLeftColor: theme.accent }]} wrap={false}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.position}>{[e.degree, e.field].filter(Boolean).join(" · ")}</Text>
                    <Text style={styles.dates}>{formatDateRange(e.startDate, e.endDate)}</Text>
                  </View>
                  <Text style={styles.meta}>{e.institution}</Text>
                  {e.description ? <Text>{e.description}</Text> : null}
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
                    <Text key={s.id} style={[styles.pill, { backgroundColor: theme.accent }]}>{s.name}</Text>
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
              {other.hobbies ? <Text><Text style={{ fontWeight: 600 }}>Hobbi: </Text>{other.hobbies}</Text> : null}
              {other.drivingLicense ? <Text><Text style={{ fontWeight: 600 }}>Jogosítvány: </Text>{other.drivingLicense}</Text> : null}
              {other.references ? <Text><Text style={{ fontWeight: 600 }}>Ajánlók: </Text>{other.references}</Text> : null}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
}

export default KreativPdf;
