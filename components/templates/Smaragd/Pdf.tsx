import { Document, Page, View, Text, Image, StyleSheet } from "@react-pdf/renderer";
import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";
import { registerPdfFonts } from "../pdf-fonts";

registerPdfFonts();

const styles = StyleSheet.create({
  page: { fontFamily: "Inter", fontSize: 10, color: "#18181b", lineHeight: 1.5 },
  hero: { flexDirection: "row", alignItems: "center", gap: 18, paddingHorizontal: 48, paddingVertical: 40, color: "#ffffff" },
  photo: { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: "rgba(255,255,255,0.6)" },
  initials: { width: 90, height: 90, borderRadius: 45, backgroundColor: "rgba(255,255,255,0.15)", justifyContent: "center", alignItems: "center" },
  initialsText: { color: "#ffffff", fontSize: 28, fontWeight: "bold" },
  name: { fontSize: 28, fontWeight: 600 },
  title: { fontSize: 11, marginTop: 2, opacity: 0.92 },
  contact: { fontSize: 9, marginTop: 10, opacity: 0.88 },
  body: { paddingHorizontal: 48, paddingVertical: 30 },
  section: { marginBottom: 14 },
  sectionTitle: { fontSize: 8.5, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 2.5, marginBottom: 6 },
  row: { flexDirection: "row", marginBottom: 8 },
  dateCol: { width: 60, fontSize: 8.5, textTransform: "uppercase", letterSpacing: 1.2 },
  contentCol: { flex: 1 },
  position: { fontWeight: 600, color: "#09090b" },
  meta: { color: "#52525b" },
  bullet: { flexDirection: "row", marginTop: 1 },
  bulletDot: { width: 8, fontSize: 9 },
  bulletText: { flex: 1 },
  twoCol: { flexDirection: "row", gap: 24, marginBottom: 14 },
  half: { width: "48%" },
});

export function SmaragdPdf({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const initials = (personal.firstName?.[0] || "?") + (personal.lastName?.[0] || "");
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location], " · ");
  const links = joinNonEmpty([personal.website, personal.linkedin], " · ");

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={[styles.hero, { backgroundColor: theme.accent }]}>
          {personal.photo ? (
            <Image src={personal.photo} style={styles.photo} />
          ) : (
            <View style={styles.initials}><Text style={styles.initialsText}>{initials}</Text></View>
          )}
          <View>
            <Text style={styles.name}>{name}</Text>
            {personal.title ? <Text style={styles.title}>{personal.title}</Text> : null}
            {contact ? <Text style={styles.contact}>{contact}</Text> : null}
            {links ? <Text style={[styles.contact, { marginTop: 1 }]}>{links}</Text> : null}
          </View>
        </View>

        <View style={styles.body}>
          {summary ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>Profil</Text>
              <Text>{summary}</Text>
            </View>
          ) : null}

          {experience.length > 0 ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>Tapasztalat</Text>
              {experience.map((e) => (
                <View key={e.id} style={styles.row} wrap={false}>
                  <Text style={[styles.dateCol, { color: theme.accent }]}>{formatDateRange(e.startDate, e.endDate)}</Text>
                  <View style={styles.contentCol}>
                    <Text style={styles.position}>{e.position}</Text>
                    <Text style={styles.meta}>{joinNonEmpty([e.company, e.location])}</Text>
                    {bulletLines(e.description).map((l, i) => (
                      <View key={i} style={styles.bullet}>
                        <Text style={styles.bulletDot}>•</Text>
                        <Text style={styles.bulletText}>{l}</Text>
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
                <View key={e.id} style={styles.row} wrap={false}>
                  <Text style={[styles.dateCol, { color: theme.accent }]}>{formatDateRange(e.startDate, e.endDate)}</Text>
                  <View style={styles.contentCol}>
                    <Text style={styles.position}>{[e.degree, e.field].filter(Boolean).join(" · ")}</Text>
                    <Text style={styles.meta}>{e.institution}</Text>
                  </View>
                </View>
              ))}
            </View>
          ) : null}

          <View style={styles.twoCol}>
            {skills.length > 0 ? (
              <View style={styles.half}>
                <Text style={[styles.sectionTitle, { color: theme.accent }]}>Készségek</Text>
                <Text>{skills.map((s) => s.name).join(" · ")}</Text>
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

export default SmaragdPdf;
