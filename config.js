/*
 * ============================================================
 *  HIER PFLEGST DU DEINE SEITE
 *  Nur diese Datei musst du anpassen, um Texte & Links zu ändern.
 * ============================================================
 *
 *  Aufbau wie bei Linktree:
 *    1. Profil (Bild, Name, Bio)
 *    2. Icon-Leiste mit deinen Social-Media-Kanälen   -> "socials"
 *    3. Abschnitte mit Überschrift und Links          -> "sections"
 *
 *  Link-Felder:
 *    title     – Text auf dem Button / der Karte
 *    subtitle  – kleine Zeile (nur bei "featured")
 *    url       – Ziel-Link
 *    icon      – "youtube" | "instagram" | "tiktok" | "twitch" | "discord" | "mail" | "link"
 *    image     – optional: Pfad zu einem Bild, z. B. "assets/youtube.jpg"
 *                (leer = Platzhalter-Farbverlauf aus "gradient")
 *    gradient  – Platzhalter-Farbverlauf (CSS)
 *    style     – "button"   = klassischer Linktree-Button (Standard)
 *                "featured" = große Karte mit Bild (zum Hervorheben)
 */

const SITE = {
  name: "Erdem",
  tagline: "Hier findest du alle meine Kanäle an einem Ort ✨",
  // Profilbild: Lege dein Bild als "avatar.jpeg" in den Ordner "assets".
  // Fehlt die Datei, wird automatisch die Initiale angezeigt.
  avatar: "assets/avatar.jpeg",
  // Bildausschnitt für das runde Profilbild:
  //   x / y = Mittelpunkt des Ausschnitts in % des Bildes (0 = links/oben, 100 = rechts/unten)
  //   zoom  = Vergrößerung (1 = ganzes Bild, größer = näher heran)
  avatarFocus: { x: 49, y: 42, zoom: 2.15 },

  // Kleine Icons direkt unter dem Profil (aktuell aus, damit jeder Kanal nur 1x vorkommt).
  // Zum Einblenden einfach die "//" vor den Zeilen entfernen.
  socials: [
    // { icon: "tiktok", url: "https://www.tiktok.com/@erdems.journey", label: "TikTok" },
    // { icon: "instagram", url: "https://www.instagram.com/erdems.journey", label: "Instagram" },
    // { icon: "youtube", url: "https://www.youtube.com/@erdem7287", label: "YouTube" },
    // { icon: "twitch", url: "https://www.twitch.tv/erdemsjourney", label: "Twitch" },
  ],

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
    },
    {
      heading: "Folge mir",
      links: [
        {
          title: "Instagram",
          url: "https://www.instagram.com/erdems.journey",
          icon: "instagram",
          gradient: "linear-gradient(135deg, #feda75 0%, #fa7e1e 30%, #d62976 60%, #4f5bd5 100%)",
        },
        {
          title: "Twitch",
          url: "https://www.twitch.tv/erdemsjourney",
          icon: "twitch",
          gradient: "linear-gradient(135deg, #a970ff 0%, #6441a5 100%)",
        },
        {
          title: "YouTube",
          url: "https://www.youtube.com/@erdem7287",
          icon: "youtube",
          gradient: "linear-gradient(135deg, #ff4e50 0%, #c3142d 100%)",
        },
        {
          title: "Discord-Server",
          url: "https://discord.gg/dVdvDJ9eHJ",
          icon: "discord",
          gradient: "linear-gradient(135deg, #7984f5 0%, #5865f2 100%)",
        },
      ],
    },
  ],
};
