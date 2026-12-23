/*! © 2026 Erdem Güller – Alle Rechte vorbehalten. Kopieren oder Weiterverwenden nur mit schriftlicher Erlaubnis. */
/*
 * ============================================================
 *  HIER PFLEGST DU DEINE SEITE
 *  Nur diese Datei musst du anpassen, um Texte & Links zu ändern.
 * ============================================================
 *
 *  Reihenfolge auf der Seite:
 *    1. Profil (Bild, Name, Spruch)            -> name, tagline, avatar
 *    2. Über mich                              -> about
 *    3. Abschnitte mit Links                   -> sections
 *       (dazwischen: "Neuestes Video"          -> latestVideo)
 *    4. Streamplan                             -> schedule
 *
 *  Link-Felder (in "sections"):
 *    title     – Text auf dem Button / der Karte
 *    subtitle  – kleine Zeile (nur bei "featured")
 *    url       – Ziel-Link
 *    icon      – "youtube" | "instagram" | "tiktok" | "twitch" | "discord" | "mail" | "link"
 *    image     – optional: Pfad zu einem Bild, z. B. "assets/tiktok.jpg"
 *                (leer = Platzhalter-Farbverlauf aus "gradient")
 *    gradient  – Platzhalter-Farbverlauf (CSS)
 *    style     – "button"   = klassischer Linktree-Button (Standard)
 *                "featured" = große Karte mit Bild (zum Hervorheben)
 *    badge     – optional: kleines Abzeichen, z. B. "Neu" oder "Live"
 *                (leer lassen oder Zeile löschen = kein Abzeichen)
 *    glow      – optional: eigene Leuchtfarbe beim Darüberfahren, z. B. "#ff0050"
 *                (leer = passende Plattformfarbe wird automatisch genommen)
 */

const SITE = {
  name: "Erdem",
  tagline: "Hier findest du alle meine Kanäle an einem Ort ✨",

  // Akzentfarbe der Seite (Rahmen, Überschriften, Hervorhebungen). Twitch-Lila = "#9146FF"
  accent: "#9146FF",

  // Profilbild: Lege dein Bild als "avatar.jpeg" in den Ordner "assets".
  // Fehlt die Datei, wird automatisch die Initiale angezeigt.
  avatar: "assets/avatar.jpeg",
  // Bildausschnitt für das runde Profilbild:
  //   x / y = Mittelpunkt des Ausschnitts in % des Bildes (0 = links/oben, 100 = rechts/unten)
  //   zoom  = Vergrößerung (1 = ganzes Bild, größer = näher heran)
  avatarFocus: { x: 49, y: 42, zoom: 2.15 },

  // "Über mich" – leer lassen ("") zum Ausblenden
  about:
    "Hi, ich bin Erdem 👋 In meinen Livestreams und Videos nehme ich dich mit auf meine Journey. " +
    "Abseits der Kamera packt mich das Fernweh und ich entdecke gerne neue Orte ✈️",

  // Kleine Icons direkt unter dem Profil (aktuell aus, damit jeder Kanal nur 1x vorkommt).
  // Zum Einblenden einfach die "//" vor den Zeilen entfernen.
  socials: [
    // { icon: "tiktok", url: "https://www.tiktok.com/@erdems.journey", label: "TikTok" },
    // { icon: "instagram", url: "https://www.instagram.com/erdems.journey", label: "Instagram" },
    // { icon: "youtube", url: "https://www.youtube.com/@erdem7287", label: "YouTube" },
    // { icon: "twitch", url: "https://www.twitch.tv/erdemsjourney", label: "Twitch" },
  ],

  // ---------- Neuestes Video ----------
  // Einfach "url" und "title" austauschen, wenn du ein neues Video hast.
  //   platform – "tiktok" oder "youtube" (bestimmt Symbol & Farben)
  //   image    – Vorschaubild, z. B. "assets/latest.jpg" (leer = Farbverlauf mit Play-Symbol)
  //   badge    – z. B. "Neu" (leer = kein Abzeichen)
  //   show     – false = Karte ausblenden
  latestVideo: {
    show: true,
    title: "Mein neuestes TikTok",
    url: "https://www.tiktok.com/@erdems.journey/video/7721034662084168993",
    platform: "tiktok",
    image: "",
    badge: "Neu",
  },

  sections: [
    {
      heading: "", // leer = ohne Überschrift
      links: [
        {
          title: "Mein TikTok",
          subtitle: "@erdems.journey",
          url: "https://www.tiktok.com/@erdems.journey",
          icon: "tiktok",
          image: "",
          gradient: "linear-gradient(135deg, #25f4ee 0%, #1a1a2e 50%, #fe2c55 100%)",
          style: "featured",
        },
      ],
      showLatestVideoAfter: true, // "Neuestes Video" direkt unter diesem Abschnitt anzeigen
    },
    {
      heading: "Folge mir",
      links: [
        {
          title: "Instagram",
          url: "https://www.instagram.com/erdems.journey",
          icon: "instagram",
          gradient: "linear-gradient(135deg, #feda75 0%, #fa7e1e 30%, #d62976 60%, #4f5bd5 100%)",
          badge: "",
        },
        {
          title: "Twitch",
          url: "https://www.twitch.tv/erdemsjourney",
          icon: "twitch",
          gradient: "linear-gradient(135deg, #a970ff 0%, #6441a5 100%)",
          badge: "",
        },
        {
          title: "YouTube",
          url: "https://www.youtube.com/@erdem7287",
          icon: "youtube",
          gradient: "linear-gradient(135deg, #ff4e50 0%, #c3142d 100%)",
          badge: "",
        },
        {
          title: "Discord-Server",
          url: "https://discord.gg/dVdvDJ9eHJ",
          icon: "discord",
          gradient: "linear-gradient(135deg, #7984f5 0%, #5865f2 100%)",
          badge: "",
        },
      ],
    },
  ],

  // ---------- Streamplan ----------
  //   days    – Wochentage: 1 = Montag … 6 = Samstag, 0 = Sonntag (mehrere möglich, z. B. [6, 0])
  //   times   – Liste der Uhrzeiten (leer [] = keine feste Zeit)
  //   label   – optionales Schild, z. B. "Blockbuster"
  //   note    – kleine Zusatzinfo
  //   off     – true = Pause-Tag (wird gedimmt angezeigt)
  // Der heutige Tag wird automatisch hervorgehoben.
  schedule: {
    show: true,
    heading: "Streamplan",
    intro: "Live auf Twitch – Änderungen kündige ich in meiner Story an.",
    url: "https://www.twitch.tv/erdemsjourney",
    plan: [
      { name: "Montag", days: [1], times: ["ca. 20:00 – 22:00 Uhr"] },
      { name: "Dienstag", days: [2], times: [], off: true, note: "Außer es ist in meiner Story angekündigt" },
      { name: "Mittwoch", days: [3], times: ["12:20 – 12:50 Uhr", "20:30 – 22:30 Uhr"] },
      { name: "Donnerstag", days: [4], times: ["12:20 – 12:50 Uhr"] },
      { name: "Freitag", days: [5], times: ["20:15 – ca. 22:00 Uhr"], label: "Blockbuster" },
      {
        name: "Samstag & Sonntag",
        days: [6, 0],
        times: [],
        note: "Keine feste Uhrzeit – Ankündigung in meiner Story (z. B. bei Volleyball-Turnieren oder Familienzeit)",
      },
    ],
  },
};
