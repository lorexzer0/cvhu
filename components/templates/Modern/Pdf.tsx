import { Document, Page, View, Text, Image, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

const styles = StyleSheet.create({
  page: { fontFamily: "Inter", fontSize: 10, color: "#18181b", flexDirection: "row" },
  sidebar: {
    width: "34%",
    padding: 22,
    color: "#ffffff",
    height: "100%",
  },
  main: { width: "66%", padding: 28, lineHeight: 1.5, height: "100%" },
  photo: { width: 90, height: 90, borderRadius: 45, marginBottom: 14 },
  sidebarTitle: {
    fontSize: 9,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    color: "#ffffff",
    borderBottomWidth: 0.6,
    borderBottomColor: "rgba(255,255,255,0.4)",
    paddingBottom: 4,
    marginBottom: 6,
    marginTop: 12,
  },
  sidebarFirst: { marginTop: 0 },
  sidebarText: { fontSize: 9.5, color: "rgba(255,255,255,0.92)", marginBottom: 2 },
  skillRow: { marginBottom: 5 },
  skillBg: { height: 3, backgroundColor: "rgba(255,255,255,0.25)", borderRadius: 2, marginTop: 3 },
  skillFg: { height: 3, backgroundColor: "#ffffff", borderRadius: 2 },
  name: { fontSize: 22, fontWeight: "bold", color: "#09090b" },
  title: { fontSize: 12, fontWeight: 600, marginTop: 2 },
  sectionTitle: {
    fontSize: 9,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  section: { marginBottom: 14 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", marginBottom: 1 },
  positionText: { fontWeight: 600, color: "#09090b" },
  dates: { fontSize: 8.5, color: "#71717a" },
  companyText: { fontSize: 9.5, color: "#52525b" },
  bullet: { flexDirection: "row", marginTop: 1 },
  bulletDot: { width: 8, fontSize: 9 },
  bulletText: { flex: 1 },
  itemBlock: { marginBottom: 8 },
});

export function ModernPdf({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={[styles.sidebar, { backgroundColor: theme.accent }]}>
          {personal.photo ? <Image src={personal.photo} style={styles.photo} /> : null}

          <Text style={[styles.sidebarTitle, styles.sidebarFirst]}>Kapcsolat</Text>
          {personal.email ? <Text style={styles.sidebarText}>{personal.email}</Text> : null}
          {personal.phone ? <Text style={styles.sidebarText}>{personal.phone}</Text> : null}
          {personal.location ? <Text style={styles.sidebarText}>{personal.location}</Text> : null}
          {personal.website ? <Text style={styles.sidebarText}>{personal.website}</Text> : null}
          {personal.linkedin ? <Text style={styles.sidebarText}>{personal.linkedin}</Text> : null}

          {skills.length > 0 ? (
            <>
              <Text style={styles.sidebarTitle}>Készségek</Text>
              {skills.map((s) => (
                <View key={s.id} style={styles.skillRow}>
                  <Text style={styles.sidebarText}>{s.name}</Text>
                  {s.level > 0 ? (
                    <View style={styles.skillBg}>
                      <View style={[styles.skillFg, { width: `${s.level * 20}%` }]} />
                    </View>
                  ) : null}
                </View>
              ))}
            </>
          ) : null}

          {languages.length > 0 ? (
            <>
              <Text style={styles.sidebarTitle}>Nyelvek</Text>
              {languages.map((l) => (
                <Text key={l.id} style={styles.sidebarText}>
                  <Text style={{ fontWeight: 600 }}>{l.name}</Text>
                  {l.level ? ` — ${l.level}` : ""}
                </Text>
              ))}
            </>
          ) : null}

          {(other.hobbies || other.drivingLicense) && (
            <>
              <Text style={styles.sidebarTitle}>Egyéb</Text>
              {other.drivingLicense ? (
                <Text style={styles.sidebarText}>Jogosítvány: {other.drivingLicense}</Text>
              ) : null}
              {other.hobbies ? <Text style={styles.sidebarText}>{other.hobbies}</Text> : null}
            </>
          )}
        </View>

        <View style={styles.main}>
          <View style={{ marginBottom: 14 }}>
            <Text style={styles.name}>{name}</Text>
            {personal.title ? (
              <Text style={[styles.title, { color: theme.accent }]}>{personal.title}</Text>
            ) : null}
          </View>

          {summary ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>Bemutatkozás</Text>
              <Text>{summary}</Text>
            </View>
          ) : null}

          {experience.length > 0 ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>Szakmai tapasztalat</Text>
              {experience.map((e) => (
                <View key={e.id} style={styles.itemBlock} wrap={false}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.positionText}>{e.position || "Pozíció"}</Text>
                    <Text style={styles.dates}>{formatDateRange(e.startDate, e.endDate)}</Text>
                  </View>
                  <Text style={styles.companyText}>{joinNonEmpty([e.company, e.location])}</Text>
                  {bulletLines(e.description).map((line, i) => (
                    <View key={i} style={styles.bullet}>
                      <Text style={styles.bulletDot}>•</Text>
                      <Text style={styles.bulletText}>{line}</Text>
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
                  <View style={styles.rowBetween}>
                    <Text style={styles.positionText}>
                      {[e.degree, e.field].filter(Boolean).join(" · ") || "Végzettség"}
                    </Text>
                    <Text style={styles.dates}>{formatDateRange(e.startDate, e.endDate)}</Text>
                  </View>
                  <Text style={styles.companyText}>{e.institution}</Text>
                  {e.description ? <Text>{e.description}</Text> : null}
                </View>
              ))}
            </View>
          ) : null}

          {other.references ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>Ajánlók</Text>
              <Text>{other.references}</Text>
            </View>
          ) : null}
        </View>
      </Page>
    </Document>
  );
}

export default ModernPdf;
