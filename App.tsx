import React from "react";
import {
  IonApp, IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, IonCard,
  IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonIcon, IonAvatar,
  IonList, IonItem, IonLabel
} from "@ionic/react";
import { downloadOutline, printOutline, mailOutline, callOutline, linkOutline } from 'ionicons/icons';

const profile = {
  fullName: "Ava Marie Santos",
  title: "Frontend Engineer — Ionic & React",
  email: "ava.santos@example.com",
  phone: "+63 917 555 0123",
  location: "Sto. Niño, Marikina City, Philippines",
  website: "ava.codes",
  linkedin: "linkedin.com/in/ava-santos",
  github: "github.com/ava-santos",
  dob: "March 14, 1996",
  nationality: "Filipino",
  summary: "Creative frontend engineer specializing in Ionic React apps.",
  skills: ["Ionic React", "React.js", "TypeScript", "HTML5", "CSS3", "TailwindCSS", "Responsive Design", "Accessibility"],
  languages: ["English (Fluent)", "Filipino (Native)", "Tagalog (Native)"] ,
  education: [{ school: "University of the Philippines Diliman", degree: "B.S. Computer Science", years: "2013 — 2017", notes: "Honors: Dean's List" }],
  experience: [
    { company: "PixelWave Studios", role: "Senior Frontend Engineer", years: "2022 — Present", bullets: ["Lead a team delivering Ionic React apps.", "Built component library."] },
    { company: "BrightWorks Digital", role: "Frontend Developer", years: "2018 — 2022", bullets: ["Built PWAs with improved performance.", "Worked with UX team."] }
  ],
  projects: [
    { name: "EventEase", desc: "Booking app with calendar sync.", link: "https://github.com/ava-santos/eventease" },
    { name: "ResumeCraft", desc: "Template-driven resume builder.", link: "https://github.com/ava-santos/resumecraft" }
  ],
  certifications: ["Ionic Certified Developer", "Google Mobile Web Specialist"],
  interests: ["UI Animation", "Sketching", "Trail Running"],
  maritalStatus: "Single",
  references: "Available upon request",
};

export default function IonicResumeApp(): JSX.Element {
  const handlePrint = () => window.print();
  const handleDownloadVCard = () => {
    const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${profile.fullName}\nTITLE:${profile.title}\nTEL:${profile.phone}\nEMAIL:${profile.email}\nADR:;;${profile.location};;;;\nURL:${profile.website}\nEND:VCARD`;
    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${profile.fullName.replace(/\s+/g, "_")}.vcf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <IonApp>
      <IonHeader translucent={true}>
        <IonToolbar>
          <IonTitle>{profile.fullName} — {profile.title}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding" fullscreen>
        <IonGrid>
          <IonRow>
            <IonCol sizeMd="4" sizeXs="12">
              <IonCard className="p-4">
                <div className="flex items-center gap-4">
                  <IonAvatar className="w-24 h-24">
                    <img src={`https://api.dicebear.com/6.x/fun-emoji/svg?seed=${encodeURIComponent(profile.fullName)}`} alt="avatar" />
                  </IonAvatar>
                  <div>
                    <h2>{profile.fullName}</h2>
                    <p>{profile.title}</p>
                  </div>
                </div>
                <IonCardHeader><IonCardTitle>Contact</IonCardTitle></IonCardHeader>
                <IonCardContent>
                  <IonList>
                    <IonItem><IonIcon icon={mailOutline} slot="start" /><IonLabel>{profile.email}</IonLabel></IonItem>
                    <IonItem><IonIcon icon={callOutline} slot="start" /><IonLabel>{profile.phone}</IonLabel></IonItem>
                    <IonItem><IonIcon icon={linkOutline} slot="start" /><IonLabel>{profile.website}</IonLabel></IonItem>
                  </IonList>
                  <IonButton onClick={handleDownloadVCard}><IonIcon icon={downloadOutline} slot="start"/>vCard</IonButton>
                  <IonButton color="light" onClick={handlePrint}><IonIcon icon={printOutline} slot="start"/>Print</IonButton>
                </IonCardContent>
              </IonCard>
            </IonCol>
            <IonCol sizeMd="8" sizeXs="12">
              <IonCard className="p-6">
                <IonCardHeader><IonCardTitle>Summary</IonCardTitle></IonCardHeader>
                <IonCardContent><p>{profile.summary}</p></IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonApp>
  );
}
