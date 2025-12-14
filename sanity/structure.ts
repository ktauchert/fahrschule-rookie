import type { StructureResolver } from "sanity/structure";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      // Homepage Singleton (prominent at top)
      S.listItem()
        .title("🏠 Homepage")
        .icon(() => "🏠")
        .child(
          S.document()
            .schemaType("homePage")
            .documentId("homePage")
            .title("Homepage")
        ),
      S.divider(),
      // Singleton Settings
      S.listItem()
        .title("Einstellungen")
        .child(
          S.list()
            .title("Einstellungen")
            .items([
              S.listItem()
                .title("Website Metadaten")
                .child(
                  S.document()
                    .schemaType("siteMetadata")
                    .documentId("siteMetadata")
                ),
              S.listItem()
                .title("Cookie Einstellungen")
                .child(
                  S.document()
                    .schemaType("cookieConsent")
                    .documentId("cookieConsent")
                ),
            ])
        ),
      S.divider(),
      // All other document types
      ...S.documentTypeListItems().filter(
        (listItem) =>
          !["siteMetadata", "cookieConsent", "homePage"].includes(
            listItem.getId() || ""
          )
      ),
    ]);
