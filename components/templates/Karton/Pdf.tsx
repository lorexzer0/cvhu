import { Document, Page, View, Text, Image, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

const styles = StyleSheet.create({
  page: { paddingHorizontal: 36, paddingVertical: 36, fontFamily: "Inter", fontSize: 10, color: "#18181b", backgroundColor: "#fafafa", lineHeight: 1.5 },
  card: { backgroundColor: "#ffffff", borderWidth: 0.5, borderColor: "#e4e4e7", borderRadius: 8, padding: 16, marginBottom: 10 },
  headerCard: { backgroundColor: "#ffffff", borderWidth: 0.5, borderColor: "#e4e4e7", borderRadius: 8, padding: 20, marginBottom: 12 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  headerText: { flex: 1, paddingRight: 12 },
  name: { fontSize: 22, fontWeight: "bold", color: "#09090b", lineHeight: 1.2, marginBottom: 4 },
  title: { fontSize: 11, fontWeight: 600, lineHeight: 1.3 },
  photo: { width: 70, height: 70, borderRadius: 6 },
  contact: { fontSize: 9, color: "#52525b", marginTop: 10 },
  cardTitle: { fontSize: 8.5, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 2.5, marginBottom: 6 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between" },
  position: { fontWeight: 600, color: "#09090b" },
  dates: { fontSize: 8.5, color: "#71717a" },
  meta: { color: "#52525b" },
  bullet: { flexDirection: "row", marginTop: 1 },
  bulletDot: { width: 7, fontSize: 9 },
  bulletText: { flex: 1 },
  itemBlock: { marginBottom: 6 },
  pillRow: { flexDirection: "row", flexWrap: "wrap" },
  pill: { paddingHorizontal: 6, paddingVertical: 1.5, borderRadius: 3, backgroundColor: "#f4f4f5", fontSize: 8.5, marginRight: 4, marginBottom: 3 },
  twoCol: { flexDirection: "row", gap: 10 },
  half: { width: "48%" },
});

export function KartonPdf({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location, personal.website, personal.linkedin], " · ");

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.headerCard}>
          <View style={styles.headerRow}>
            <View style={styles.headerText}>
              <Text style={styles.name}>{name}</Text>
              {personal.title ? <Text style={[styles.title, { color: theme.accent }]}>{personal.title}</Text> : null}
            </View>
            {personal.photo ? <Image src={personal.photo} style={styles.photo} /> : null}
          </View>
          {contact ? <Text style={styles.contact}>{contact}</Text> : null}
        </View>

        {summary ? (
          <View style={styles.card}>
            <Text style={[styles.cardTitle, { color: theme.accent }]}>Bemutatkozás</Text>
            <Text>{summary}</Text>
          </View>
        ) : null}

        {experience.length > 0 ? (
          <View style={styles.card}>
            <Text style={[styles.cardTitle, { color: theme.accent }]}>Tapasztalat</Text>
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
          <View style={styles.card}>
            <Text style={[styles.cardTitle, { color: theme.accent }]}>Tanulmányok</Text>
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

        <View style={styles.twoCol}>
          {skills.length > 0 ? (
            <View style={[styles.card, styles.half]}>
              <Text style={[styles.cardTitle, { color: theme.accent }]}>Készségek</Text>
              <View style={styles.pillRow}>
                {skills.map((s) => (
                  <Text key={s.id} style={styles.pill}>{s.name}</Text>
                ))}
              </View>
            </View>
          ) : <View style={styles.half} />}
          {languages.length > 0 ? (
            <View style={[styles.card, styles.half]}>
              <Text style={[styles.cardTitle, { color: theme.accent }]}>Nyelvek</Text>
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
          <View style={styles.card}>
            <Text style={[styles.cardTitle, { color: theme.accent }]}>Egyéb</Text>
            {other.drivingLicense ? <Text>Jogosítvány: {other.drivingLicense}</Text> : null}
            {other.hobbies ? <Text>{other.hobbies}</Text> : null}
            {other.references ? <Text>Ajánlók: {other.references}</Text> : null}
          </View>
        )}
      </Page>
    </Document>
  );
}

export default KartonPdf;
