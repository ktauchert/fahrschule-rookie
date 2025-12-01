import { defineType } from "sanity";

export default defineType({
  name: "cookieConsent",
  title: "Cookie Einstellungen",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Titel",
      type: "string",
      initialValue: "Cookie Einstellungen",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "googleAnalyticsId",
      title: "Google Analytics Measurement ID",
      type: "string",
      description: "Format: G-XXXXXXXXXX",
      placeholder: "G-XXXXXXXXXX",
      validation: (Rule) =>
        Rule.custom((value: string | undefined) => {
          if (!value) return true; // Optional field
          if (!/^G-[A-Z0-9]{10}$/.test(value)) {
            return "Bitte geben Sie eine gültige Google Analytics 4 Measurement ID ein (Format: G-XXXXXXXXXX)";
          }
          return true;
        }),
    },
    {
      name: "bannerTitle",
      title: "Banner Titel",
      type: "string",
      initialValue: "Wir respektieren Ihre Privatsphäre",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "bannerText",
      title: "Banner Text",
      type: "text",
      rows: 4,
      initialValue:
        "Wir verwenden Cookies und ähnliche Technologien, um Ihnen ein optimales Website-Erlebnis zu bieten. Dazu gehören Cookies, die für den Betrieb der Seite technisch notwendig sind, sowie solche, die zu Analysezwecken eingesetzt werden. Sie können selbst entscheiden, welche Kategorien Sie zulassen möchten.",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "necessaryCookiesTitle",
      title: "Notwendige Cookies - Titel",
      type: "string",
      initialValue: "Notwendige Cookies",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "necessaryCookiesDescription",
      title: "Notwendige Cookies - Beschreibung",
      type: "text",
      rows: 3,
      initialValue:
        "Diese Cookies sind für die Grundfunktionen der Website erforderlich und können nicht deaktiviert werden. Sie speichern keine personenbezogenen Daten.",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "analyticsCookiesTitle",
      title: "Analyse Cookies - Titel",
      type: "string",
      initialValue: "Analyse & Statistik",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "analyticsCookiesDescription",
      title: "Analyse Cookies - Beschreibung",
      type: "text",
      rows: 3,
      initialValue:
        "Diese Cookies helfen uns zu verstehen, wie Besucher mit unserer Website interagieren, indem Informationen anonym gesammelt und weitergegeben werden. Wir verwenden Google Analytics zur Analyse der Website-Nutzung.",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "privacyPolicyText",
      title: "Datenschutz Link Text",
      type: "string",
      initialValue: "Weitere Informationen finden Sie in unserer",
    },
    {
      name: "privacyPolicyLinkText",
      title: "Datenschutz Link",
      type: "string",
      initialValue: "Datenschutzerklärung",
    },
    {
      name: "privacyPolicyUrl",
      title: "Datenschutz URL",
      type: "string",
      initialValue: "/datenschutz",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "acceptAllButtonText",
      title: "Alle akzeptieren Button",
      type: "string",
      initialValue: "Alle akzeptieren",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "acceptNecessaryButtonText",
      title: "Nur notwendige Button",
      type: "string",
      initialValue: "Nur notwendige",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "savePreferencesButtonText",
      title: "Einstellungen speichern Button",
      type: "string",
      initialValue: "Einstellungen speichern",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "showDetailsText",
      title: "Details anzeigen Text",
      type: "string",
      initialValue: "Details anzeigen",
    },
    {
      name: "hideDetailsText",
      title: "Details ausblenden Text",
      type: "string",
      initialValue: "Details ausblenden",
    },
  ],
  preview: {
    select: {
      title: "title",
      gaId: "googleAnalyticsId",
    },
    prepare({ title, gaId }) {
      return {
        title,
        subtitle: gaId ? `GA ID: ${gaId}` : "Keine GA ID konfiguriert",
      };
    },
  },
});
