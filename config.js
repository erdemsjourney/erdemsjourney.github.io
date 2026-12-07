/*
 * ============================================================
 *  HIER PFLEGST DU DEINE SEITE
 *  Nur diese Datei musst du anpassen, um Texte & Links zu ändern.
 * ============================================================
 *
 *  Kachel-Felder:
 *    title     – Überschrift auf der Kachel
 *    subtitle  – kleine Zeile darunter (optional)
 *    url       – Ziel-Link
 *    icon      – "youtube" | "instagram" | "tiktok" | "twitch" | "mail" | "link"
 *    image     – optional: Pfad zu einem Bild, z. B. "assets/youtube.jpg"
 *                (wenn leer, wird der Farbverlauf "gradient" genutzt)
 *    gradient  – Platzhalter-Farbverlauf (CSS)
 *    size      – "large" (volle Breite) oder "small" (halbe Breite im Raster)
 */

const SITE = {
  name: "Erdem",
  handle: "@erdems.journey",
  tagline: "Hier findest du alle meine Kanäle an einem Ort ✨",
  avatar: "", // z. B. "assets/avatar.jpg" – leer = Initiale wird angezeigt

  links: [
    {
      title: "YouTube",
      subtitle: "@erdem7287",
      url: "https://www.youtube.com/@erdem7287",
      icon: "youtube",
      image: "",
      gradient: "linear-gradient(135deg, #ff4e50 0%, #c3142d 100%)",
      size: "large",
    },
    {
      title: "Instagram",
      subtitle: "@erdems.journey",
      url: "https://www.instagram.com/erdems.journey",
      icon: "instagram",
      image: "",
      gradient: "linear-gradient(135deg, #feda75 0%, #fa7e1e 30%, #d62976 60%, #4f5bd5 100%)",
      size: "small",
    },
    {
      title: "TikTok",
      subtitle: "@erdems.journey",
      url: "https://www.tiktok.com/@erdems.journey",
      icon: "tiktok",
      image: "",
      gradient: "linear-gradient(135deg, #25f4ee 0%, #1a1a2e 50%, #fe2c55 100%)",
      size: "small",
    },
    {
      title: "Twitch",
      subtitle: "erdemsjourney",
      url: "https://www.twitch.tv/erdemsjourney",
      icon: "twitch",
      image: "",
      gradient: "linear-gradient(135deg, #a970ff 0%, #6441a5 100%)",
      size: "large",
    },
  ],
};
