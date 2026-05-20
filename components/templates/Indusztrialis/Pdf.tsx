import { Document, Page, View, Text, Image, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

const styles = StyleSheet.create({
  page: { fontFamily: "Inter", fontSize: 10, color: "#18181b", flexDirection: "row" },
  sidebar: { width: "32%", padding: 22, backgroundColor: "#18181b", color: "#e4e4e7", height: "100%" },
  topBar: { position: "absolute", top: 0, left: 0, right: 0, height: 4 },
  photo: { width: 80, height: 80, marginBottom: 12, marginTop: 12 },
  sbTitle: { fontSize: 8.5, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 2, marginTop: 14, marginBottom: 5 },
  sbText: { fontSize: 9, marginBottom: 1 },
  skillRow: { marginBottom: 4 },
  skillBg: { height: 1.5, backgroundColor: "rgba(255,255,255,0.18)", marginTop: 3 },
  skillFg: { height: 1.5 },
  main: { width: "68%", padding: 32, height: "100%", lineHeight: 1.5 },
  header: { borderBottomWidth: 0.5, borderBottomColor: "#d4d4d8", paddingBottom: 10 },
  name: { fontSize: 22, fontWeight: "bold", textTransform: "uppercase", letterSpacing: -0.5, color: "#09090b" },
  title: { fontSize: 9.5, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 2.5, marginTop: 2 },
  section: { marginTop: 14 },
  sectionRow: { flexDirection: "row", alignItems: "center", marginBottom: 5, gap: 5 },
  square: { width: 6, height: 6 },
  sectionTitle: { fontSize: 8.5, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 2 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", marginBottom: 1 },
  position: { fontWeight: "bold", color: "#09090b" },
  meta: { color: "#52525b" },
  dates: { fontSize: 8.5, color: "#71717a", fontFamily: "Inter" },
  itemBlock: { marginBottom: 6 },
  bullet: { flexDirection: "row", marginTop: 1 },
  bulletDot: { width: 8, fontSize: 9 },
  bulletText: { flex: 1 },
});

export function IndusztrialisPdf({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          <View style={[styles.topBar, { backgroundColor: theme.accent }]} />
          {personal.photo ? <Image src={personal.photo} style={styles.photo} /> : null}
          <Text style={[styles.sbTitle, { color: theme.accent }]}>Kapcsolat</Text>
          {personal.email ? <Text style={styles.sbText}>{personal.email}</Text> : null}
          {personal.phone ? <Text style={styles.sbText}>{personal.phone}</Text> : null}
          {personal.location ? <Text style={styles.sbText}>{personal.location}</Text> : null}
          {personal.linkedin ? <Text style={styles.sbText}>{personal.linkedin}</Text> : null}
          {personal.website ? <Text style={styles.sbText}>{personal.website}</Text> : null}
          {skills.length > 0 ? (
            <>
              <Text style={[styles.sbTitle, { color: theme.accent }]}>Készségek</Text>
              {skills.map((s) => (
                <View key={s.id} style={styles.skillRow}>
                  <Text style={styles.sbText}>{s.name}</Text>
                  {s.level > 0 ? (
                    <View style={styles.skillBg}>
                      <View style={[styles.skillFg, { width: `${s.level * 20}%`, backgroundColor: theme.accent }]} />
                    </View>
                  ) : null}
                </View>
              ))}
            </>
          ) : null}
          {languages.length > 0 ? (
            <>
              <Text style={[styles.sbTitle, { color: theme.accent }]}>Nyelvek</Text>
              {languages.map((l) => (
                <Text key={l.id} style={styles.sbText}>{l.name}{l.level ? ` — ${l.level}` : ""}</Text>
              ))}
            </>
          ) : null}
        </View>
        <View style={styles.main}>
          <View style={styles.header}>
            <Text style={styles.name}>{name}</Text>
            {personal.title ? <Text style={[styles.title, { color: theme.accent }]}>{personal.title}</Text> : null}
          </View>

          {summary ? (
            <View style={styles.section}>
              <View style={styles.sectionRow}>
                <View style={[styles.square, { backgroundColor: theme.accent }]} />
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Profil</Text>
              </View>
              <Text>{summary}</Text>
            </View>
          ) : null}

          {experience.length > 0 ? (
            <View style={styles.section}>
              <View style={styles.sectionRow}>
                <View style={[styles.square, { backgroundColor: theme.accent }]} />
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Tapasztalat</Text>
              </View>
              {experience.map((e) => (
                <View key={e.id} style={styles.itemBlock} wrap={false}>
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
              <View style={styles.sectionRow}>
                <View style={[styles.square, { backgroundColor: theme.accent }]} />
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Tanulmányok</Text>
              </View>
              {education.map((e) => (
                <View key={e.id} style={styles.itemBlock} wrap={false}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.position}>{[e.degree, e.field].filter(Boolean).join(" · ")}</Text>
                    <Text style={styles.dates}>{formatDateRange(e.startDate, e.endDate)}</Text>
                  </View>
                  <Text style={styles.meta}>{e.institution}</Text>
                </View>
              ))}
            </View>
          ) : null}

          {(other.hobbies || other.drivingLicense || other.references) && (
            <View style={styles.section}>
              <View style={styles.sectionRow}>
                <View style={[styles.square, { backgroundColor: theme.accent }]} />
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Egyéb</Text>
              </View>
              {other.drivingLicense ? <Text>Jogosítvány: {other.drivingLicense}</Text> : null}
              {other.hobbies ? <Text>Hobbi: {other.hobbies}</Text> : null}
              {other.references ? <Text>Ajánlók: {other.references}</Text> : null}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
}

export default IndusztrialisPdf;
