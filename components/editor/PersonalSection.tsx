"use client";

import { useCvStore } from "@/store/cv-store";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Section } from "./Section";
import { PhotoUploader } from "./PhotoUploader";

export function PersonalSection() {
  const personal = useCvStore((s) => s.cv.personal);
  const updatePersonal = useCvStore((s) => s.updatePersonal);

  return (
    <Section title="Személyes adatok" description="Név, elérhetőség, linkek.">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="lastName">Vezetéknév</Label>
          <Input
            id="lastName"
            value={personal.lastName}
            onChange={(e) => updatePersonal({ lastName: e.target.value })}
            placeholder="Kovács"
          />
        </div>
        <div>
          <Label htmlFor="firstName">Keresztnév</Label>
          <Input
            id="firstName"
            value={personal.firstName}
            onChange={(e) => updatePersonal({ firstName: e.target.value })}
            placeholder="Anna"
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="title">Jelenlegi pozíció vagy szakterület</Label>
          <Input
            id="title"
            value={personal.title}
            onChange={(e) => updatePersonal({ title: e.target.value })}
            placeholder="Junior frontend fejlesztő"
          />
        </div>
        <div>
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            value={personal.email}
            onChange={(e) => updatePersonal({ email: e.target.value })}
            placeholder="anna@example.com"
          />
        </div>
        <div>
          <Label htmlFor="phone">Telefonszám</Label>
          <Input
            id="phone"
            type="tel"
            value={personal.phone}
            onChange={(e) => updatePersonal({ phone: e.target.value })}
            placeholder="+36 30 123 4567"
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="location">Lakhely</Label>
          <Input
            id="location"
            value={personal.location}
            onChange={(e) => updatePersonal({ location: e.target.value })}
            placeholder="Budapest, Magyarország"
          />
        </div>
        <div>
          <Label htmlFor="website">Weboldal / Portfólió</Label>
          <Input
            id="website"
            value={personal.website}
            onChange={(e) => updatePersonal({ website: e.target.value })}
            placeholder="annakovacs.dev"
          />
        </div>
        <div>
          <Label htmlFor="linkedin">LinkedIn</Label>
          <Input
            id="linkedin"
            value={personal.linkedin}
            onChange={(e) => updatePersonal({ linkedin: e.target.value })}
            placeholder="linkedin.com/in/annakovacs"
          />
        </div>
        <div className="sm:col-span-2">
          <PhotoUploader />
        </div>
      </div>
    </Section>
  );
}
