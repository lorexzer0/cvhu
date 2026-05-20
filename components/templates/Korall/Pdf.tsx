import { Document, Page, View, Text, Image, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

function withAlpha(hex: string, alpha: number) {
  const h = hex.replace("#", "");
  const a = Math.round(alpha * 255).toString(16).padStart(2, "0");
  return `#${h}${a}`;
}

const styles = StyleSheet.create({
  page: { fontFamily: "Inter", fontSize: 10, color: "#18181b", flexDirection: "row", lineHeight: 1.5 },
  sidebar: { width: "40%", paddingHorizontal: 28, paddingVertical: 36, height: "100%" },
  photo: { width: 100, height: 100, borderRadius: 50, marginBottom: 14, borderWidth: 3 },
  photoPlaceholder: { width: 100, height: 100, borderRadius: 50, marginBottom: 14 },
  name: { fontSize: 20, fontWeight: "bold", color: "#09090b", lineHeight: 1.1 },
  title: { fontSize: 11, fontWeight: 500, marginTop: 4 },
  sbSection: { marginTop: 16 },
  sbTitle: { fontSize: 8.5, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 2, marginBottom: 5 },
  sbText: { marginBottom: 1 },
  skillRow: { marginBottom: 5 },
  skillBg: { height: 2, backgroundColor: "#ffffff", borderRadius: 1, marginTop: 3 },
  skillFg: { height: 2, borderRadius: 1 },
  main: { width: "60%", paddingHorizontal: 28, paddingVertical: 36, height: "100%" },
  section: { marginBottom: 14 },
  sectionTitle: { fontSize: 12, fontWeight: "bold", marginBottom: 6, letterSpacing: 0.2 },
  itemBlock: { marginBottom: 7, position: "relative", paddingLeft: 12 },
  bullet: { width: 5, height: 5, borderRadius: 3, position: "absolute", left: 0, top: 5 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between" },
  position: { fontWeight: 600, color: "#09090b" },
  dates: { fontSize: 8.5, color: "#71717a" },
  meta: { color: "#52525b" },
  descBullet: { flexDirection: "row", marginTop: 1 },
  descBulletDot: { width: 7, fontSize: 9 },
  descBulletText: { flex: 1 },
});

export function KorallPdf({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={[styles.sidebar, { backgroundColor: withAlpha(theme.accent, 0.08) }]}>
          {personal.photo ? (
            <Image src={personal.photo} style={[styles.photo, { borderColor: theme.accent }]} />
          ) : (
            <View style={[styles.photoPlaceholder, { backgroundColor: theme.accent }]} />
          )}
          <Text style={styles.name}>{name}</Text>
          {personal.title ? <Text style={[styles.title, { color: theme.accent }]}>{personal.title}</Text> : null}

          <View style={styles.sbSection}>
            <Text style={[styles.sbTitle, { color: theme.accent }]}>Kapcsolat</Text>
            {personal.email ? <Text style={styles.sbText}>{personal.email}</Text> : null}
            {personal.phone ? <Text style={styles.sbText}>{personal.phone}</Text> : null}
            {personal.location ? <Text style={styles.sbText}>{personal.location}</Text> : null}
            {personal.linkedin ? <Text style={styles.sbText}>{personal.linkedin}</Text> : null}
            {personal.website ? <Text style={styles.sbText}>{personal.website}</Text> : null}
          </View>

          {skills.length > 0 ? (
            <View style={styles.sbSection}>
              <Text style={[styles.sbTitle, { color: theme.accent }]}>Készségek</Text>
              {skills.map((s) => (
                <View key={s.id} style={styles.skillRow}>
                  <Text>{s.name}</Text>
                  {s.level > 0 ? (
                    <View style={styles.skillBg}>
                      <View style={[styles.skillFg, { width: `${s.level * 20}%`, backgroundColor: theme.accent }]} />
                    </View>
                  ) : null}
                </View>
              ))}
            </View>
          ) : null}

          {languages.length > 0 ? (
            <View style={styles.sbSection}>
              <Text style={[styles.sbTitle, { color: theme.accent }]}>Nyelvek</Text>
              {languages.map((l) => (
                <Text key={l.id} style={styles.sbText}>
                  <Text style={{ fontWeight: 600 }}>{l.name}</Text>
                  {l.level ? <Text style={{ color: "#52525b" }}> · {l.level}</Text> : null}
                </Text>
              ))}
            </View>
          ) : null}
        </View>

        <View style={styles.main}>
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
                <View key={e.id} style={styles.itemBlock} wrap={false}>
                  <View style={[styles.bullet, { backgroundColor: theme.accent }]} />
                  <View style={styles.rowBetween}>
                    <Text style={styles.position}>{e.position}</Text>
                    <Text style={styles.dates}>{formatDateRange(e.startDate, e.endDate)}</Text>
                  </View>
                  <Text style={styles.meta}>{joinNonEmpty([e.company, e.location])}</Text>
                  {bulletLines(e.description).map((l, i) => (
                    <View key={i} style={styles.descBullet}>
                      <Text style={styles.descBulletDot}>•</Text>
                      <Text style={styles.descBulletText}>{l}</Text>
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
                  <View style={[styles.bullet, { backgroundColor: theme.accent }]} />
                  <Text style={styles.position}>{[e.degree, e.field].filter(Boolean).join(" · ")}</Text>
                  <Text style={styles.meta}>{joinNonEmpty([e.institution, formatDateRange(e.startDate, e.endDate)])}</Text>
                </View>
              ))}
            </View>
          ) : null}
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

export default KorallPdf;
