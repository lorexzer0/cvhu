import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

const styles = StyleSheet.create({
  page: {
    paddingTop: 48,
    paddingHorizontal: 48,
    paddingBottom: 48,
    fontFamily: "Inter",
    fontSize: 10,
    color: "#18181b",
    lineHeight: 1.5,
  },
  header: { borderBottomWidth: 2, paddingBottom: 12, marginBottom: 18 },
  name: { fontSize: 22, fontWeight: "bold", color: "#09090b" },
  title: { fontSize: 12, fontWeight: 600, marginTop: 2 },
  contact: { fontSize: 9.5, color: "#3f3f46", marginTop: 8 },
  sectionTitle: {
    fontSize: 9,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  section: { marginBottom: 14 },
  itemBlock: { marginBottom: 8 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", marginBottom: 1 },
  position: { fontWeight: 600, color: "#09090b" },
  companyText: { color: "#52525b" },
  dates: { fontSize: 8.5, color: "#71717a" },
  italic: { fontSize: 8.5, color: "#71717a", fontStyle: "italic" },
  bullet: { flexDirection: "row", marginTop: 1 },
  bulletDot: { width: 8, fontSize: 9 },
  bulletText: { flex: 1 },
  twoCol: { flexDirection: "row", flexWrap: "wrap" },
  colItem: { width: "50%", paddingRight: 8, marginBottom: 2, flexDirection: "row", justifyContent: "space-between" },
  dotRow: { flexDirection: "row", gap: 2, marginLeft: 6 },
  dot: { width: 4, height: 4, borderRadius: 2 },
  whitespace: { color: "#27272a" },
});

export function KlasszikusPdf({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location]);
  const links = joinNonEmpty([personal.website, personal.linkedin]);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={[styles.header, { borderBottomColor: theme.accent }]}>
          <Text style={styles.name}>{name}</Text>
          {personal.title ? (
            <Text style={[styles.title, { color: theme.accent }]}>{personal.title}</Text>
          ) : null}
          {contact ? <Text style={styles.contact}>{contact}</Text> : null}
          {links ? <Text style={[styles.contact, { marginTop: 1 }]}>{links}</Text> : null}
        </View>

        {summary ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent }]}>Bemutatkozás</Text>
            <Text style={styles.whitespace}>{summary}</Text>
          </View>
        ) : null}

        {experience.length > 0 ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent }]}>Szakmai tapasztalat</Text>
            {experience.map((e) => (
              <View key={e.id} style={styles.itemBlock} wrap={false}>
                <View style={styles.rowBetween}>
                  <Text>
                    <Text style={styles.position}>{e.position || "Pozíció"}</Text>
                    {e.company ? <Text style={styles.companyText}> · {e.company}</Text> : null}
                  </Text>
                  <Text style={styles.dates}>{formatDateRange(e.startDate, e.endDate)}</Text>
                </View>
                {e.location ? <Text style={styles.italic}>{e.location}</Text> : null}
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
                  <Text style={styles.position}>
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

        {skills.length > 0 ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent }]}>Készségek</Text>
            <View style={styles.twoCol}>
              {skills.map((s) => (
                <View key={s.id} style={styles.colItem}>
                  <Text>{s.name}</Text>
                  {s.level > 0 ? (
                    <View style={styles.dotRow}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <View
                          key={i}
                          style={[
                            styles.dot,
                            { backgroundColor: i < s.level ? theme.accent : "#d4d4d8" },
                          ]}
                        />
                      ))}
                    </View>
                  ) : null}
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {languages.length > 0 ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.accent }]}>Nyelvek</Text>
            <View style={styles.twoCol}>
              {languages.map((l) => (
                <View key={l.id} style={styles.colItem}>
                  <Text>
                    <Text style={{ fontWeight: 600 }}>{l.name}</Text>
                    {l.level ? <Text style={{ color: "#52525b" }}> — {l.level}</Text> : null}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {(other.hobbies || other.drivingLicense || other.references) && (
          <View style={styles.section}>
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

export default KlasszikusPdf;
