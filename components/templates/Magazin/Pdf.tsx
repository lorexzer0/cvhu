import { Document, Page, View, Text, Image, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

const styles = StyleSheet.create({
  page: { paddingHorizontal: 40, paddingVertical: 40, fontFamily: "Inter", fontSize: 10, color: "#18181b", lineHeight: 1.5 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", borderBottomWidth: 3, paddingBottom: 12, marginBottom: 14 },
  label: { fontSize: 8, textTransform: "uppercase", letterSpacing: 3, color: "#71717a" },
  name: { fontSize: 32, fontWeight: 900, color: "#09090b", lineHeight: 0.95, marginTop: 4 },
  title: { fontSize: 11, fontWeight: 600, marginTop: 6 },
  photo: { width: 70, height: 70 },
  contact: { fontSize: 9, color: "#52525b", textAlign: "right", marginBottom: 14 },
  pullquote: { fontSize: 12, color: "#3f3f46", borderLeftWidth: 3, paddingLeft: 12, paddingVertical: 2, marginBottom: 14 },
  twoCol: { flexDirection: "row", gap: 28 },
  col: { width: "48%" },
  section: { marginBottom: 14 },
  sectionTitle: { fontSize: 8.5, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 2.5, borderBottomWidth: 0.5, paddingBottom: 2, marginBottom: 6 },
  itemBlock: { marginBottom: 7 },
  position: { fontWeight: "bold", color: "#09090b" },
  meta: { fontSize: 8.5, color: "#71717a" },
  bullet: { flexDirection: "row", marginTop: 1 },
  bulletDot: { width: 7, fontSize: 9 },
  bulletText: { flex: 1 },
});

export function MagazinPdf({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location, personal.website, personal.linkedin], " · ");

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={[styles.header, { borderBottomColor: theme.accent }]}>
          <View>
            <Text style={styles.label}>Önéletrajz · {new Date().getFullYear()}</Text>
            <Text style={styles.name}>{name}</Text>
            {personal.title ? <Text style={[styles.title, { color: theme.accent }]}>{personal.title}</Text> : null}
          </View>
          {personal.photo ? <Image src={personal.photo} style={styles.photo} /> : null}
        </View>

        {contact ? <Text style={styles.contact}>{contact}</Text> : null}

        {summary ? (
          <Text style={[styles.pullquote, { borderLeftColor: theme.accent }]}>„{summary}"</Text>
        ) : null}

        <View style={styles.twoCol}>
          <View style={styles.col}>
            {experience.length > 0 ? (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.accent, borderBottomColor: theme.accent }]}>Tapasztalat</Text>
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
          </View>
          <View style={styles.col}>
            {education.length > 0 ? (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.accent, borderBottomColor: theme.accent }]}>Tanulmányok</Text>
                {education.map((e) => (
                  <View key={e.id} style={styles.itemBlock} wrap={false}>
                    <Text style={styles.position}>{[e.degree, e.field].filter(Boolean).join(" · ")}</Text>
                    <Text style={styles.meta}>{joinNonEmpty([e.institution, formatDateRange(e.startDate, e.endDate)])}</Text>
                  </View>
                ))}
              </View>
            ) : null}
            {skills.length > 0 ? (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.accent, borderBottomColor: theme.accent }]}>Készségek</Text>
                <Text>{skills.map((s) => s.name).join(" · ")}</Text>
              </View>
            ) : null}
            {languages.length > 0 ? (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.accent, borderBottomColor: theme.accent }]}>Nyelvek</Text>
                {languages.map((l) => (
                  <Text key={l.id}>{l.name}{l.level ? ` (${l.level})` : ""}</Text>
                ))}
              </View>
            ) : null}
            {(other.hobbies || other.drivingLicense || other.references) && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.accent, borderBottomColor: theme.accent }]}>Egyéb</Text>
                {other.drivingLicense ? <Text>Jogosítvány: {other.drivingLicense}</Text> : null}
                {other.hobbies ? <Text>{other.hobbies}</Text> : null}
                {other.references ? <Text>Ajánlók: {other.references}</Text> : null}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
}

export default MagazinPdf;
