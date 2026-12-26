// ⚠ PRE-COMMIT GUARD - STOP before editing this file.
//   It holds every UI string, in every language. Do NOT hand-edit it: no empty
//   {} blocks, no copying values from another app, no pasting translations, no
//   "I'll fill the others later" - all of those are bugs. The only correct path
//   is the i18n key workflow: add keys in EN, then translate, sort and audit
//   across every language. Full procedure and exact commands: see CLAUDE-i18n.md.
// ██████████████████████████████████████████████████████████████████████████████
// ██                                                                        ██
// ██  TRANSLATION RULES - no exceptions:                                    ██
// ██    - NEVER copy an English value into a non-English language block.     ██
// ██    - Every language MUST have its OWN translation of every key.         ██
// ██    - Using replace_all to stamp English across all blocks is FORBIDDEN. ██
// ██    - Translate each language individually. There is no shortcut.        ██
// ██                                                                        ██
// ██████████████████████████████████████████████████████████████████████████████

import { useMemo } from 'react';

const TRANSLATIONS = {
  en: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Cancel",
    lblStgBackup:                           "Settings",
    msgStgBackupHint:                       "Saves your settings and lists in one file, to keep as a backup or to move to another computer.",
    btnStgBackupExport:                     "Export…",
    btnStgBackupImport:                     "Import…",
    ttlStgBackupAsk:                        "Import settings?",
    msgStgBackupAsk:                        "Your current settings and lists are replaced by the ones in the file. A copy of the current ones is kept in the app's data folder.",
    btnStgBackupCancel:                     "Cancel",
    btnStgBackupReplace:                    "Replace",
    msgStgBackupImported:                   "Settings imported.",
    msgStgBackupOtherApp:                   "This file was exported by another app.",
    msgStgBackupBadFile:                    "This file is not a settings export that can be read. Nothing was changed.",
    msgStgBackupFailed:                     "The file could not be written. Nothing was changed.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "New version available:",
    btnUpdateDownload:                      "Download",
    lblNewsHideForever:                     "Don't show again",
    btnNewsOpenLink:                        "Learn more",
    tipNewsDismiss:                         "Close",
    tipNewsShow:                            "News",
    lblStgGeneralNews:                      "Show news from yaiol",
    btnNewsClose:                           "Close",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Open or drop a Markdown file here to view/edit it.",
    empAppDropFile:                         "Drop a Markdown file here",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Open Markdown File",
    ttlOsdSaveMd:                           "Save Markdown File",
    ttlOsdOpenImage:                        "Select Image",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "New document",
    tipHdrOpen:                             "Open a Markdown file",
    lblHdrNewDoc:                           "Create a new",
    btnHdrSave:                             "Save",
    tipHdrSave:                             "Save",
    tipHdrSaveAs:                           "Save As",
    tipHdrConvertFormat:                    "Convert to another format",
    lblHdrConvertTo:                        "Convert to",
    lblHdrConvertMarkup:                    "Lightweight markup",
    lblHdrConvertEbooks:                    "Ebooks",
    lblHdrConvertWordProcessor:             "Word Processor",
    lblHdrConvertPresentation:              "Presentation",
    lblHdrConvertTypesetting:               "Typesetting",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Notebook",
    lblHdrConvertOutline:                   "Outline",
    ttlHdrConvertSave:                      "Save Converted Document",
    tipHdrPrint:                            "Print",
    tipHdrSaveHtml:                         "Save as HTML",
    ttlHdrSaveHtml:                         "Save as HTML",
    tipHdrSavePdf:                          "Save as PDF",
    ttlHdrSavePdf:                          "Save as PDF",
    tipHdrZoomOut:                          "Decrease font size",
    tipHdrZoomIn:                           "Increase font size",
    tipHdrModeSplit:                        "Split view",
    tipHdrShowEditor:                       "Show editor",
    tipHdrViewRender:                       "Show preview",
    tipHdrToc:                              "Table of Contents",
    tipHdrTocLevel:                         "Limit to level {n}",
    tipHdrTocCollapse:                      "Collapse",
    tipHdrTocExpand:                        "Expand",
    tipHdrAppearance:                       "Style and fonts",
    lblHdrAppearanceStyle:                  "Style",
    lblHdrAppearanceFontHeading:            "Heading",
    lblHdrAppearanceFontBody:               "Body",
    lblHdrAppearanceFontCode:               "Code",
    tipHdrSettings:                         "Settings",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimize",
    tipWinMaximize:                         "Maximize",
    tipWinRestore:                          "Restore",
    tipWinClose:                            "Close",

    tipHdrHelp:                             "Help",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Settings",
    tipStgBack:                             "Back",
    tabStgAbout:                            "About",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "General",
    lblStgGeneralLang:                      "Language",
    lblStgGeneralTheme:                     "Theme",
    btnStgGeneralThemeDark:                 "Dark",
    btnStgGeneralThemeLight:                "Light",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown editor with live preview that reads eight markup languages and exports to 20+ formats.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alt text",
    plhDlgLinkText:                         "Text",
    plhDlgLinkUrlOrPath:                    "URL or local path",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Browse for an image",
    btnDlgLinkImageModeLinked:              "Linked",
    btnDlgLinkImageModeEmbedded:            "Embedded",
    tipDlgLinkImageFolder:                  "Image must be in the document folder or a subfolder",
    lblDlgLinkRelativePath:                 "Relative path",
    btnDlgLinkInsert:                       "Insert",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Unsaved changes -",
    btnDlgUnsavedDiscard:                   "Discard",
    cfmDlgUnsavedReload:                    "Reload? Changes will be lost",
    btnDlgUnsavedReload:                    "Reload",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Bold (Ctrl+B)",
    tipEditorItalic:                        "Italic (Ctrl+I)",
    tipEditorStrikethrough:                 "Strikethrough (Ctrl+D)",
    tipEditorHeading:                       "Heading (Ctrl+H)",
    tipEditorBulletList:                    "Bullet list (Ctrl+L)",
    tipEditorNumberedList:                  "Numbered list (Ctrl+U)",
    tipEditorBlockquote:                    "Blockquote (Ctrl+Q)",
    tipEditorInlineCode:                    "Inline code (Ctrl+E)",
    tipEditorCodeBlock:                     "Code block (Ctrl+M)",
    tipEditorLink:                          "Link (Ctrl+K)",
    tipEditorImage:                         "Image",
    tipEditorHorizontalRule:                "Horizontal rule (Ctrl+R)",
    tipEditorAlignLeft:                     "Align left",
    tipEditorAlignCenter:                   "Align center",
    tipEditorAlignRight:                    "Align right",
    tipEditorTable:                         "Insert table",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Find in preview…",
    lblPreviewNoResults:                    "0 results",
    tipPreviewFindPrev:                     "Previous (Shift+Enter)",
    tipPreviewFindNext:                     "Next (Enter)",
    tipPreviewFindClose:                    "Close (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "align",
    lblImagePropsWidth:                     "width",
    lblImagePropsHeight:                    "height",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

    // ⚠ do NOT add keys here - every key must belong to an existing Prefix block above. If no block fits, ask the user.
  },

  fr: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Annuler",
    lblStgBackup:                           "Paramètres",
    msgStgBackupHint:                       "Enregistre vos paramètres et listes dans un seul fichier, à conserver en sauvegarde ou à transférer sur un autre ordinateur.",
    btnStgBackupExport:                     "Exporter…",
    btnStgBackupImport:                     "Importer…",
    ttlStgBackupAsk:                        "Importer les paramètres ?",
    msgStgBackupAsk:                        "Vos paramètres et listes actuels seront remplacés par ceux du fichier. Une copie des paramètres actuels est conservée dans le dossier de données de l'application.",
    btnStgBackupCancel:                     "Annuler",
    btnStgBackupReplace:                    "Remplacer",
    msgStgBackupImported:                   "Paramètres importés.",
    msgStgBackupOtherApp:                   "Ce fichier a été exporté par une autre application.",
    msgStgBackupBadFile:                    "Ce fichier n'est pas un export de paramètres lisible. Rien n'a été modifié.",
    msgStgBackupFailed:                     "Impossible d'écrire le fichier. Rien n'a été modifié.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Nouvelle version disponible :",
    btnUpdateDownload:                      "Télécharger",
    lblNewsHideForever:                     "Ne plus afficher",
    btnNewsOpenLink:                        "En savoir plus",
    tipNewsDismiss:                         "Fermer",
    tipNewsShow:                            "Actualités",
    lblStgGeneralNews:                      "Afficher les actualités de yaiol",
    btnNewsClose:                           "Fermer",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Ouvrez ou déposez un fichier Markdown ici pour l'afficher/modifier.",
    empAppDropFile:                         "Déposez un fichier Markdown ici",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Ouvrir un fichier Markdown",
    ttlOsdSaveMd:                           "Enregistrer le fichier Markdown",
    ttlOsdOpenImage:                        "Sélectionner une image",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Nouveau document",
    tipHdrOpen:                             "Ouvrir un fichier Markdown",
    lblHdrNewDoc:                           "Créer un nouveau",
    btnHdrSave:                             "Enregistrer",
    tipHdrSave:                             "Enregistrer",
    tipHdrSaveAs:                           "Enregistrer sous",
    tipHdrConvertFormat:                    "Convertir vers un autre format",
    lblHdrConvertTo:                        "Convertir en",
    lblHdrConvertMarkup:                    "Balisage léger",
    lblHdrConvertEbooks:                    "Livres électroniques",
    lblHdrConvertWordProcessor:             "Traitement de texte",
    lblHdrConvertPresentation:              "Présentation",
    lblHdrConvertTypesetting:               "Composition",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Carnet",
    lblHdrConvertOutline:                   "Plan",
    ttlHdrConvertSave:                      "Enregistrer le document converti",
    tipHdrPrint:                            "Imprimer",
    tipHdrSaveHtml:                         "Enregistrer en HTML",
    ttlHdrSaveHtml:                         "Enregistrer en HTML",
    tipHdrSavePdf:                          "Enregistrer en PDF",
    ttlHdrSavePdf:                          "Enregistrer en PDF",
    tipHdrZoomOut:                          "Réduire le texte",
    tipHdrZoomIn:                           "Agrandir le texte",
    tipHdrModeSplit:                        "Vue partagée",
    tipHdrShowEditor:                       "Afficher l'éditeur",
    tipHdrViewRender:                       "Afficher l'aperçu",
    tipHdrToc:                              "Table des matières",
    tipHdrTocLevel:                         "Limiter au niveau {n}",
    tipHdrTocCollapse:                      "Réduire",
    tipHdrTocExpand:                        "Développer",
    tipHdrAppearance:                       "Style et polices",
    lblHdrAppearanceStyle:                  "Style",
    lblHdrAppearanceFontHeading:            "Titre",
    lblHdrAppearanceFontBody:               "Corps",
    lblHdrAppearanceFontCode:               "Code",
    tipHdrSettings:                         "Paramètres",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimiser",
    tipWinMaximize:                         "Agrandir",
    tipWinRestore:                          "Restaurer",
    tipWinClose:                            "Fermer",

    tipHdrHelp:                             "Aide",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Paramètres",
    tipStgBack:                             "Retour",
    tabStgAbout:                            "À propos",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Général",
    lblStgGeneralLang:                      "Langue",
    lblStgGeneralTheme:                     "Thème",
    btnStgGeneralThemeDark:                 "Sombre",
    btnStgGeneralThemeLight:                "Clair",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Éditeur Markdown avec aperçu en direct qui lit huit langages de balisage et exporte vers plus de 20 formats.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Texte alternatif",
    plhDlgLinkText:                         "Texte",
    plhDlgLinkUrlOrPath:                    "URL ou chemin local",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Parcourir une image",
    btnDlgLinkImageModeLinked:              "Lié",
    btnDlgLinkImageModeEmbedded:            "Intégré",
    tipDlgLinkImageFolder:                  "L'image doit se trouver dans le dossier du document ou un sous-dossier.",
    lblDlgLinkRelativePath:                 "Chemin relatif",
    btnDlgLinkInsert:                       "Insérer",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Modifications non enregistrées -",
    btnDlgUnsavedDiscard:                   "Ignorer",
    cfmDlgUnsavedReload:                    "Recharger ? Les modifications seront perdues",
    btnDlgUnsavedReload:                    "Recharger",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Gras (Ctrl+B)",
    tipEditorItalic:                        "Italique (Ctrl+I)",
    tipEditorStrikethrough:                 "Barré (Ctrl+D)",
    tipEditorHeading:                       "Titre (Ctrl+H)",
    tipEditorBulletList:                    "Liste à puces (Ctrl+L)",
    tipEditorNumberedList:                  "Liste numérotée (Ctrl+U)",
    tipEditorBlockquote:                    "Citation (Ctrl+Q)",
    tipEditorInlineCode:                    "Code en ligne (Ctrl+E)",
    tipEditorCodeBlock:                     "Bloc de code (Ctrl+M)",
    tipEditorLink:                          "Lien (Ctrl+K)",
    tipEditorImage:                         "Image",
    tipEditorHorizontalRule:                "Règle horizontale (Ctrl+R)",
    tipEditorAlignLeft:                     "Aligner à gauche",
    tipEditorAlignCenter:                   "Centrer",
    tipEditorAlignRight:                    "Aligner à droite",
    tipEditorTable:                         "Insérer un tableau",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Rechercher dans l'aperçu…",
    lblPreviewNoResults:                    "0 résultat",
    tipPreviewFindPrev:                     "Précédent (Maj+Entrée)",
    tipPreviewFindNext:                     "Suivant (Entrée)",
    tipPreviewFindClose:                    "Fermer (Échap)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "alignement",
    lblImagePropsWidth:                     "largeur",
    lblImagePropsHeight:                    "hauteur",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  de: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Abbrechen",
    lblStgBackup:                           "Einstellungen",
    msgStgBackupHint:                       "Speichert Ihre Einstellungen und Listen in einer Datei, um sie als Backup zu behalten oder auf einen anderen Computer zu übertragen.",
    btnStgBackupExport:                     "Exportieren…",
    btnStgBackupImport:                     "Importieren…",
    ttlStgBackupAsk:                        "Einstellungen importieren?",
    msgStgBackupAsk:                        "Deine aktuellen Einstellungen und Listen werden durch die aus der Datei ersetzt. Eine Kopie der aktuellen wird im Datenordner der App gespeichert.",
    btnStgBackupCancel:                     "Abbrechen",
    btnStgBackupReplace:                    "Ersetzen",
    msgStgBackupImported:                   "Einstellungen importiert.",
    msgStgBackupOtherApp:                   "Diese Datei wurde von einer anderen App exportiert.",
    msgStgBackupBadFile:                    "Diese Datei ist kein lesbarer Einstellungsexport. Es wurde nichts geändert.",
    msgStgBackupFailed:                     "Die Datei konnte nicht geschrieben werden. Es wurde nichts geändert.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Neue Version verfügbar:",
    btnUpdateDownload:                      "Herunterladen",
    lblNewsHideForever:                     "Nicht mehr anzeigen",
    btnNewsOpenLink:                        "Mehr erfahren",
    tipNewsDismiss:                         "Schließen",
    tipNewsShow:                            "Nachrichten",
    lblStgGeneralNews:                      "Nachrichten von yaiol anzeigen",
    btnNewsClose:                           "Schließen",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Öffne oder lege eine Markdown-Datei hier ab, um sie anzuzeigen/bearbeiten.",
    empAppDropFile:                         "Markdown-Datei hier ablegen",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown-Datei öffnen",
    ttlOsdSaveMd:                           "Markdown-Datei speichern",
    ttlOsdOpenImage:                        "Bild auswählen",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Neues Dokument",
    tipHdrOpen:                             "Markdown-Datei öffnen",
    lblHdrNewDoc:                           "Neu erstellen",
    btnHdrSave:                             "Speichern",
    tipHdrSave:                             "Speichern",
    tipHdrSaveAs:                           "Speichern unter",
    tipHdrConvertFormat:                    "In ein anderes Format konvertieren",
    lblHdrConvertTo:                        "Konvertieren in",
    lblHdrConvertMarkup:                    "Leichtes Markup",
    lblHdrConvertEbooks:                    "E-Books",
    lblHdrConvertWordProcessor:             "Textverarbeitung",
    lblHdrConvertPresentation:              "Präsentation",
    lblHdrConvertTypesetting:               "Satz",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Notizbuch",
    lblHdrConvertOutline:                   "Gliederung",
    ttlHdrConvertSave:                      "Konvertiertes Dokument speichern",
    tipHdrPrint:                            "Drucken",
    tipHdrSaveHtml:                         "Als HTML speichern",
    ttlHdrSaveHtml:                         "Als HTML speichern",
    tipHdrSavePdf:                          "Als PDF speichern",
    ttlHdrSavePdf:                          "Als PDF speichern",
    tipHdrZoomOut:                          "Text verkleinern",
    tipHdrZoomIn:                           "Text vergrößern",
    tipHdrModeSplit:                        "Geteilte Ansicht",
    tipHdrShowEditor:                       "Editor einblenden",
    tipHdrViewRender:                       "Vorschau anzeigen",
    tipHdrToc:                              "Inhaltsverzeichnis",
    tipHdrTocLevel:                         "Auf Ebene {n} begrenzen",
    tipHdrTocCollapse:                      "Einklappen",
    tipHdrTocExpand:                        "Ausklappen",
    tipHdrAppearance:                       "Stil und Schriftarten",
    lblHdrAppearanceStyle:                  "Stil",
    lblHdrAppearanceFontHeading:            "Überschrift",
    lblHdrAppearanceFontBody:               "Text",
    lblHdrAppearanceFontCode:               "Code",
    tipHdrSettings:                         "Einstellungen",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimieren",
    tipWinMaximize:                         "Maximieren",
    tipWinRestore:                          "Wiederherstellen",
    tipWinClose:                            "Schließen",

    tipHdrHelp:                             "Hilfe",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Einstellungen",
    tipStgBack:                             "Zurück",
    tabStgAbout:                            "Über",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Allgemein",
    lblStgGeneralLang:                      "Sprache",
    lblStgGeneralTheme:                     "Thema",
    btnStgGeneralThemeDark:                 "Dunkel",
    btnStgGeneralThemeLight:                "Hell",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown-Editor mit Live-Vorschau, der acht Auszeichnungssprachen liest und in über 20 Formate exportiert.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alternativtext",
    plhDlgLinkText:                         "Text",
    plhDlgLinkUrlOrPath:                    "URL oder lokaler Pfad",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Bild durchsuchen",
    btnDlgLinkImageModeLinked:              "Verknüpft",
    btnDlgLinkImageModeEmbedded:            "Eingebettet",
    tipDlgLinkImageFolder:                  "Das Bild muss sich im Dokumentordner oder einem Unterordner befinden.",
    lblDlgLinkRelativePath:                 "Relativer Pfad",
    btnDlgLinkInsert:                       "Einfügen",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Nicht gespeicherte Änderungen -",
    btnDlgUnsavedDiscard:                   "Verwerfen",
    cfmDlgUnsavedReload:                    "Neu laden? Änderungen gehen verloren",
    btnDlgUnsavedReload:                    "Neu laden",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Fett (Strg+B)",
    tipEditorItalic:                        "Kursiv (Strg+I)",
    tipEditorStrikethrough:                 "Durchgestrichen (Strg+D)",
    tipEditorHeading:                       "Überschrift (Strg+H)",
    tipEditorBulletList:                    "Aufzählungsliste (Strg+L)",
    tipEditorNumberedList:                  "Nummerierte Liste (Ctrl+U)",
    tipEditorBlockquote:                    "Zitat (Ctrl+Q)",
    tipEditorInlineCode:                    "Inline-Code (Ctrl+E)",
    tipEditorCodeBlock:                     "Codeblock (Ctrl+M)",
    tipEditorLink:                          "Link (Strg+K)",
    tipEditorImage:                         "Bild",
    tipEditorHorizontalRule:                "Horizontale Linie (Ctrl+R)",
    tipEditorAlignLeft:                     "Links ausrichten",
    tipEditorAlignCenter:                   "Zentrieren",
    tipEditorAlignRight:                    "Rechts ausrichten",
    tipEditorTable:                         "Tabelle einfügen",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "In Vorschau suchen…",
    lblPreviewNoResults:                    "0 Ergebnisse",
    tipPreviewFindPrev:                     "Vorherige (Umschalt+Eingabe)",
    tipPreviewFindNext:                     "Weiter (Eingabe)",
    tipPreviewFindClose:                    "Schließen (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "Ausrichtung",
    lblImagePropsWidth:                     "Breite",
    lblImagePropsHeight:                    "Höhe",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  es: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Cancelar",
    lblStgBackup:                           "Configuración",
    msgStgBackupHint:                       "Guarda tu configuración y listas en un solo archivo para conservarlas como copia de seguridad o moverlas a otro ordenador.",
    btnStgBackupExport:                     "Exportar…",
    btnStgBackupImport:                     "Importar…",
    ttlStgBackupAsk:                        "¿Importar configuración?",
    msgStgBackupAsk:                        "Tus listas y ajustes actuales serán reemplazados por los del archivo. Se mantendrá una copia de los actuales en la carpeta de datos de la aplicación.",
    btnStgBackupCancel:                     "Cancelar",
    btnStgBackupReplace:                    "Reemplazar",
    msgStgBackupImported:                   "Ajustes importados.",
    msgStgBackupOtherApp:                   "Este archivo fue exportado por otra aplicación.",
    msgStgBackupBadFile:                    "Este archivo no es una exportación de configuración legible. No se ha cambiado nada.",
    msgStgBackupFailed:                     "No se pudo escribir el archivo. No se ha cambiado nada.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Nueva versión disponible:",
    btnUpdateDownload:                      "Descargar",
    lblNewsHideForever:                     "No volver a mostrar",
    btnNewsOpenLink:                        "Más información",
    tipNewsDismiss:                         "Cerrar",
    tipNewsShow:                            "Noticias",
    lblStgGeneralNews:                      "Mostrar noticias de yaiol",
    btnNewsClose:                           "Cerrar",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Abre o suelta un archivo Markdown aquí para verlo/editarlo.",
    empAppDropFile:                         "Suelta un archivo Markdown aquí",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Abrir archivo Markdown",
    ttlOsdSaveMd:                           "Guardar archivo Markdown",
    ttlOsdOpenImage:                        "Seleccionar imagen",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Nuevo documento",
    tipHdrOpen:                             "Abrir un archivo Markdown",
    lblHdrNewDoc:                           "Crear uno nuevo",
    btnHdrSave:                             "Guardar",
    tipHdrSave:                             "Guardar",
    tipHdrSaveAs:                           "Guardar como",
    tipHdrConvertFormat:                    "Convertir a otro formato",
    lblHdrConvertTo:                        "Convertir a",
    lblHdrConvertMarkup:                    "Marcado ligero",
    lblHdrConvertEbooks:                    "Libros electrónicos",
    lblHdrConvertWordProcessor:             "Procesador de texto",
    lblHdrConvertPresentation:              "Presentación",
    lblHdrConvertTypesetting:               "Composición tipográfica",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Cuaderno",
    lblHdrConvertOutline:                   "Esquema",
    ttlHdrConvertSave:                      "Guardar documento convertido",
    tipHdrPrint:                            "Imprimir",
    tipHdrSaveHtml:                         "Guardar como HTML",
    ttlHdrSaveHtml:                         "Guardar como HTML",
    tipHdrSavePdf:                          "Guardar como PDF",
    ttlHdrSavePdf:                          "Guardar como PDF",
    tipHdrZoomOut:                          "Reducir fuente",
    tipHdrZoomIn:                           "Aumentar fuente",
    tipHdrModeSplit:                        "Vista dividida",
    tipHdrShowEditor:                       "Mostrar editor",
    tipHdrViewRender:                       "Mostrar vista previa",
    tipHdrToc:                              "Tabla de contenido",
    tipHdrTocLevel:                         "Limitar al nivel {n}",
    tipHdrTocCollapse:                      "Contraer",
    tipHdrTocExpand:                        "Expandir",
    tipHdrAppearance:                       "Estilo y fuentes",
    lblHdrAppearanceStyle:                  "Estilo",
    lblHdrAppearanceFontHeading:            "Encabezado",
    lblHdrAppearanceFontBody:               "Cuerpo",
    lblHdrAppearanceFontCode:               "Código",
    tipHdrSettings:                         "Ajustes",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimizar",
    tipWinMaximize:                         "Maximizar",
    tipWinRestore:                          "Restaurar",
    tipWinClose:                            "Cerrar",

    tipHdrHelp:                             "Ayuda",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Configuración",
    tipStgBack:                             "Atrás",
    tabStgAbout:                            "Acerca de",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "General",
    lblStgGeneralLang:                      "Idioma",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Oscuro",
    btnStgGeneralThemeLight:                "Claro",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Editor de Markdown con vista previa en vivo que lee ocho lenguajes de marcado y exporta a más de 20 formatos.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Texto alternativo",
    plhDlgLinkText:                         "Texto",
    plhDlgLinkUrlOrPath:                    "URL o ruta local",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Buscar una imagen",
    btnDlgLinkImageModeLinked:              "Vinculado",
    btnDlgLinkImageModeEmbedded:            "Incrustado",
    tipDlgLinkImageFolder:                  "La imagen debe estar en la carpeta del documento o en una subcarpeta.",
    lblDlgLinkRelativePath:                 "Ruta relativa",
    btnDlgLinkInsert:                       "Insertar",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Cambios sin guardar -",
    btnDlgUnsavedDiscard:                   "Descartar",
    cfmDlgUnsavedReload:                    "¿Recargar? Los cambios se perderán",
    btnDlgUnsavedReload:                    "Recargar",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Negrita (Ctrl+B)",
    tipEditorItalic:                        "Cursiva (Ctrl+I)",
    tipEditorStrikethrough:                 "Tachado (Ctrl+D)",
    tipEditorHeading:                       "Encabezado (Ctrl+H)",
    tipEditorBulletList:                    "Lista con viñetas (Ctrl+L)",
    tipEditorNumberedList:                  "Lista numerada (Ctrl+U)",
    tipEditorBlockquote:                    "Cita (Ctrl+Q)",
    tipEditorInlineCode:                    "Código en línea (Ctrl+E)",
    tipEditorCodeBlock:                     "Bloque de código (Ctrl+M)",
    tipEditorLink:                          "Enlace (Ctrl+K)",
    tipEditorImage:                         "Imagen",
    tipEditorHorizontalRule:                "Línea horizontal (Ctrl+R)",
    tipEditorAlignLeft:                     "Alinear a la izquierda",
    tipEditorAlignCenter:                   "Alinear al centro",
    tipEditorAlignRight:                    "Alinear a la derecha",
    tipEditorTable:                         "Insertar tabla",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Buscar en la vista previa…",
    lblPreviewNoResults:                    "0 resultados",
    tipPreviewFindPrev:                     "Anterior (Mayús+Intro)",
    tipPreviewFindNext:                     "Siguiente (Intro)",
    tipPreviewFindClose:                    "Cerrar (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "alineación",
    lblImagePropsWidth:                     "ancho",
    lblImagePropsHeight:                    "alto",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  pt_BR: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Cancelar",
    lblStgBackup:                           "Configurações",
    msgStgBackupHint:                       "Salva suas configurações e listas em um único arquivo, para guardar como backup ou mover para outro computador.",
    btnStgBackupExport:                     "Exportar…",
    btnStgBackupImport:                     "Importar…",
    ttlStgBackupAsk:                        "Importar configurações?",
    msgStgBackupAsk:                        "Suas configurações e listas atuais serão substituídas pelas do arquivo. Uma cópia das atuais será mantida na pasta de dados do aplicativo.",
    btnStgBackupCancel:                     "Cancelar",
    btnStgBackupReplace:                    "Substituir",
    msgStgBackupImported:                   "Configurações importadas.",
    msgStgBackupOtherApp:                   "Este arquivo foi exportado por outro aplicativo.",
    msgStgBackupBadFile:                    "Este arquivo não é uma exportação de configurações válida. Nada foi alterado.",
    msgStgBackupFailed:                     "Não foi possível gravar o arquivo. Nada foi alterado.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Nova versão disponível:",
    btnUpdateDownload:                      "Baixar",
    lblNewsHideForever:                     "Não mostrar novamente",
    btnNewsOpenLink:                        "Saiba mais",
    tipNewsDismiss:                         "Fechar",
    tipNewsShow:                            "Notícias",
    lblStgGeneralNews:                      "Mostrar notícias de yaiol",
    btnNewsClose:                           "Fechar",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Abra ou solte um arquivo Markdown aqui para visualizá-lo/editá-lo.",
    empAppDropFile:                         "Solte um arquivo Markdown aqui",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Abrir ficheiro Markdown",
    ttlOsdSaveMd:                           "Guardar ficheiro Markdown",
    ttlOsdOpenImage:                        "Selecionar Imagem",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Novo documento",
    tipHdrOpen:                             "Abrir um arquivo Markdown",
    lblHdrNewDoc:                           "Criar um novo",
    btnHdrSave:                             "Salvar",
    tipHdrSave:                             "Salvar",
    tipHdrSaveAs:                           "Salvar como",
    tipHdrConvertFormat:                    "Converter para outro formato",
    lblHdrConvertTo:                        "Converter para",
    lblHdrConvertMarkup:                    "Marcação leve",
    lblHdrConvertEbooks:                    "E-books",
    lblHdrConvertWordProcessor:             "Processador de texto",
    lblHdrConvertPresentation:              "Apresentação",
    lblHdrConvertTypesetting:               "Editoração",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Caderno",
    lblHdrConvertOutline:                   "Esboço",
    ttlHdrConvertSave:                      "Salvar documento convertido",
    tipHdrPrint:                            "Imprimir",
    tipHdrSaveHtml:                         "Salvar como HTML",
    ttlHdrSaveHtml:                         "Guardar como HTML",
    tipHdrSavePdf:                          "Salvar como PDF",
    ttlHdrSavePdf:                          "Guardar como PDF",
    tipHdrZoomOut:                          "Reduzir fonte",
    tipHdrZoomIn:                           "Aumentar fonte",
    tipHdrModeSplit:                        "Vista dividida",
    tipHdrShowEditor:                       "Mostrar editor",
    tipHdrViewRender:                       "Mostrar pré-visualização",
    tipHdrToc:                              "Índice",
    tipHdrTocLevel:                         "Limitar ao nível {n}",
    tipHdrTocCollapse:                      "Recolher",
    tipHdrTocExpand:                        "Expandir",
    tipHdrAppearance:                       "Estilo e fontes",
    lblHdrAppearanceStyle:                  "Estilo",
    lblHdrAppearanceFontHeading:            "Título",
    lblHdrAppearanceFontBody:               "Corpo",
    lblHdrAppearanceFontCode:               "Código",
    tipHdrSettings:                         "Configurações",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimizar",
    tipWinMaximize:                         "Maximizar",
    tipWinRestore:                          "Restaurar",
    tipWinClose:                            "Fechar",

    tipHdrHelp:                             "Ajuda",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Definições",
    tipStgBack:                             "Voltar",
    tabStgAbout:                            "Sobre",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Geral",
    lblStgGeneralLang:                      "Idioma",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Escuro",
    btnStgGeneralThemeLight:                "Claro",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Editor Markdown com pré-visualização ao vivo que lê oito linguagens de marcação e exporta para mais de 20 formatos.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Texto alternativo",
    plhDlgLinkText:                         "Texto",
    plhDlgLinkUrlOrPath:                    "URL ou caminho local",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Procurar uma imagem",
    btnDlgLinkImageModeLinked:              "Vinculado",
    btnDlgLinkImageModeEmbedded:            "Incorporado",
    tipDlgLinkImageFolder:                  "A imagem deve estar na pasta do documento ou em uma subpasta.",
    lblDlgLinkRelativePath:                 "Caminho relativo",
    btnDlgLinkInsert:                       "Inserir",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Alterações não salvas -",
    btnDlgUnsavedDiscard:                   "Descartar",
    cfmDlgUnsavedReload:                    "Recarregar? As alterações serão perdidas",
    btnDlgUnsavedReload:                    "Recarregar",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Negrito (Ctrl+B)",
    tipEditorItalic:                        "Itálico (Ctrl+I)",
    tipEditorStrikethrough:                 "Tachado (Ctrl+D)",
    tipEditorHeading:                       "Título (Ctrl+H)",
    tipEditorBulletList:                    "Lista com marcadores (Ctrl+L)",
    tipEditorNumberedList:                  "Lista numerada (Ctrl+U)",
    tipEditorBlockquote:                    "Citação (Ctrl+Q)",
    tipEditorInlineCode:                    "Código em linha (Ctrl+E)",
    tipEditorCodeBlock:                     "Bloco de código (Ctrl+M)",
    tipEditorLink:                          "Link (Ctrl+K)",
    tipEditorImage:                         "Imagem",
    tipEditorHorizontalRule:                "Linha horizontal (Ctrl+R)",
    tipEditorAlignLeft:                     "Alinhar à esquerda",
    tipEditorAlignCenter:                   "Alinhar ao centro",
    tipEditorAlignRight:                    "Alinhar à direita",
    tipEditorTable:                         "Inserir tabela",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Localizar na pré-visualização…",
    lblPreviewNoResults:                    "0 resultados",
    tipPreviewFindPrev:                     "Anterior (Shift+Enter)",
    tipPreviewFindNext:                     "Próximo (Enter)",
    tipPreviewFindClose:                    "Fechar (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "alinhamento",
    lblImagePropsWidth:                     "largura",
    lblImagePropsHeight:                    "altura",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  pt_PT: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Cancelar",
    lblStgBackup:                           "Definições",
    msgStgBackupHint:                       "Guarda as suas definições e listas num único ficheiro, para conservar como cópia de segurança ou mover para outro computador.",
    btnStgBackupExport:                     "Exportar…",
    btnStgBackupImport:                     "Importar…",
    ttlStgBackupAsk:                        "Importar definições?",
    msgStgBackupAsk:                        "As suas definições e listas atuais serão substituídas pelas do ficheiro. É mantida uma cópia das atuais na pasta de dados da aplicação.",
    btnStgBackupCancel:                     "Cancelar",
    btnStgBackupReplace:                    "Substituir",
    msgStgBackupImported:                   "Definições importadas.",
    msgStgBackupOtherApp:                   "Este ficheiro foi exportado por outra aplicação.",
    msgStgBackupBadFile:                    "Este ficheiro não é uma exportação de definições legível. Nada foi alterado.",
    msgStgBackupFailed:                     "Não foi possível escrever o ficheiro. Nada foi alterado.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Nova versão disponível:",
    btnUpdateDownload:                      "Descarregar",
    lblNewsHideForever:                     "Não mostrar novamente",
    btnNewsOpenLink:                        "Saber mais",
    tipNewsDismiss:                         "Fechar",
    tipNewsShow:                            "Notícias",
    lblStgGeneralNews:                      "Mostrar notícias de yaiol",
    btnNewsClose:                           "Fechar",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Abra ou solte um ficheiro Markdown aqui para visualizá-lo/editá-lo.",
    empAppDropFile:                         "Solte um ficheiro Markdown aqui",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Abrir ficheiro Markdown",
    ttlOsdSaveMd:                           "Guardar ficheiro Markdown",
    ttlOsdOpenImage:                        "Selecionar Imagem",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Novo documento",
    tipHdrOpen:                             "Abrir um ficheiro Markdown",
    lblHdrNewDoc:                           "Criar um novo",
    btnHdrSave:                             "Guardar",
    tipHdrSave:                             "Guardar",
    tipHdrSaveAs:                           "Guardar como",
    tipHdrConvertFormat:                    "Converter para outro formato",
    lblHdrConvertTo:                        "Converter para",
    lblHdrConvertMarkup:                    "Marcação leve",
    lblHdrConvertEbooks:                    "E-books",
    lblHdrConvertWordProcessor:             "Processador de texto",
    lblHdrConvertPresentation:              "Apresentação",
    lblHdrConvertTypesetting:               "Composição",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Caderno",
    lblHdrConvertOutline:                   "Esboço",
    ttlHdrConvertSave:                      "Guardar documento convertido",
    tipHdrPrint:                            "Imprimir",
    tipHdrSaveHtml:                         "Guardar como HTML",
    ttlHdrSaveHtml:                         "Guardar como HTML",
    tipHdrSavePdf:                          "Guardar como PDF",
    ttlHdrSavePdf:                          "Guardar como PDF",
    tipHdrZoomOut:                          "Reduzir tipo de letra",
    tipHdrZoomIn:                           "Aumentar tipo de letra",
    tipHdrModeSplit:                        "Vista dividida",
    tipHdrShowEditor:                       "Mostrar editor",
    tipHdrViewRender:                       "Mostrar pré-visualização",
    tipHdrToc:                              "Índice",
    tipHdrTocLevel:                         "Limitar ao nível {n}",
    tipHdrTocCollapse:                      "Recolher",
    tipHdrTocExpand:                        "Expandir",
    tipHdrAppearance:                       "Estilo e tipos de letra",
    lblHdrAppearanceStyle:                  "Estilo",
    lblHdrAppearanceFontHeading:            "Título",
    lblHdrAppearanceFontBody:               "Corpo",
    lblHdrAppearanceFontCode:               "Código",
    tipHdrSettings:                         "Definições",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimizar",
    tipWinMaximize:                         "Maximizar",
    tipWinRestore:                          "Restaurar",
    tipWinClose:                            "Fechar",

    tipHdrHelp:                             "Ajuda",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Definições",
    tipStgBack:                             "Voltar",
    tabStgAbout:                            "Sobre",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Geral",
    lblStgGeneralLang:                      "Idioma",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Escuro",
    btnStgGeneralThemeLight:                "Claro",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Editor Markdown com pré-visualização em tempo real que lê oito linguagens de marcação e exporta para mais de 20 formatos.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Texto alternativo",
    plhDlgLinkText:                         "Texto",
    plhDlgLinkUrlOrPath:                    "URL ou caminho local",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Procurar uma imagem",
    btnDlgLinkImageModeLinked:              "Ligado",
    btnDlgLinkImageModeEmbedded:            "Incorporado",
    tipDlgLinkImageFolder:                  "A imagem tem de estar na pasta do documento ou numa subpasta.",
    lblDlgLinkRelativePath:                 "Caminho relativo",
    btnDlgLinkInsert:                       "Inserir",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Alterações não guardadas -",
    btnDlgUnsavedDiscard:                   "Descartar",
    cfmDlgUnsavedReload:                    "Recarregar? As alterações serão perdidas",
    btnDlgUnsavedReload:                    "Recarregar",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Negrito (Ctrl+B)",
    tipEditorItalic:                        "Itálico (Ctrl+I)",
    tipEditorStrikethrough:                 "Rasurado (Ctrl+D)",
    tipEditorHeading:                       "Título (Ctrl+H)",
    tipEditorBulletList:                    "Lista com marcas (Ctrl+L)",
    tipEditorNumberedList:                  "Lista numerada (Ctrl+U)",
    tipEditorBlockquote:                    "Citação (Ctrl+Q)",
    tipEditorInlineCode:                    "Código em linha (Ctrl+E)",
    tipEditorCodeBlock:                     "Bloco de código (Ctrl+M)",
    tipEditorLink:                          "Ligação (Ctrl+K)",
    tipEditorImage:                         "Imagem",
    tipEditorHorizontalRule:                "Linha horizontal (Ctrl+R)",
    tipEditorAlignLeft:                     "Alinhar à esquerda",
    tipEditorAlignCenter:                   "Alinhar ao centro",
    tipEditorAlignRight:                    "Alinhar à direita",
    tipEditorTable:                         "Inserir tabela",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Procurar na pré-visualização…",
    lblPreviewNoResults:                    "0 resultados",
    tipPreviewFindPrev:                     "Anterior (Shift+Enter)",
    tipPreviewFindNext:                     "Seguinte (Enter)",
    tipPreviewFindClose:                    "Fechar (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "alinhamento",
    lblImagePropsWidth:                     "largura",
    lblImagePropsHeight:                    "altura",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "aplicar",
    tipImagePropsClear:                     "limpar",
    btnImagePropsRemoveStyle:               "remover bloco de estilo",

  },

  it: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Annulla",
    lblStgBackup:                           "Impostazioni",
    msgStgBackupHint:                       "Salva le tue impostazioni e liste in un unico file, da conservare come backup o da spostare su un altro computer.",
    btnStgBackupExport:                     "Esporta…",
    btnStgBackupImport:                     "Importa…",
    ttlStgBackupAsk:                        "Vuoi importare le impostazioni?",
    msgStgBackupAsk:                        "Le impostazioni e gli elenchi attuali verranno sostituiti da quelli presenti nel file. Una copia di quelli attuali viene conservata nella cartella dati dell'applicazione.",
    btnStgBackupCancel:                     "Annulla",
    btnStgBackupReplace:                    "Sostituisci",
    msgStgBackupImported:                   "Impostazioni importate.",
    msgStgBackupOtherApp:                   "Questo file è stato esportato da un'altra applicazione.",
    msgStgBackupBadFile:                    "Questo file non è un'esportazione di impostazioni leggibile. Non è stato modificato nulla.",
    msgStgBackupFailed:                     "Impossibile scrivere il file. Non è stato modificato nulla.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Nuova versione disponibile:",
    btnUpdateDownload:                      "Scarica",
    lblNewsHideForever:                     "Non mostrare più",
    btnNewsOpenLink:                        "Scopri di più",
    tipNewsDismiss:                         "Chiudi",
    tipNewsShow:                            "Notizie",
    lblStgGeneralNews:                      "Mostra notizie da yaiol",
    btnNewsClose:                           "Chiudi",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Apri o rilascia un file Markdown qui per visualizzarlo/modificarlo.",
    empAppDropFile:                         "Trascina un file Markdown qui",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Apri file Markdown",
    ttlOsdSaveMd:                           "Salva file Markdown",
    ttlOsdOpenImage:                        "Seleziona immagine",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Nuovo documento",
    tipHdrOpen:                             "Apri un file Markdown",
    lblHdrNewDoc:                           "Crea un nuovo",
    btnHdrSave:                             "Salva",
    tipHdrSave:                             "Salva",
    tipHdrSaveAs:                           "Salva come",
    tipHdrConvertFormat:                    "Converti in altro formato",
    lblHdrConvertTo:                        "Converti in",
    lblHdrConvertMarkup:                    "Markup leggero",
    lblHdrConvertEbooks:                    "Ebook",
    lblHdrConvertWordProcessor:             "Elaboratore di testi",
    lblHdrConvertPresentation:              "Presentazione",
    lblHdrConvertTypesetting:               "Composizione",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Taccuino",
    lblHdrConvertOutline:                   "Schema",
    ttlHdrConvertSave:                      "Salva documento convertito",
    tipHdrPrint:                            "Stampa",
    tipHdrSaveHtml:                         "Salva come HTML",
    ttlHdrSaveHtml:                         "Salva come HTML",
    tipHdrSavePdf:                          "Salva come PDF",
    ttlHdrSavePdf:                          "Salva come PDF",
    tipHdrZoomOut:                          "Riduci testo",
    tipHdrZoomIn:                           "Ingrandisci testo",
    tipHdrModeSplit:                        "Vista divisa",
    tipHdrShowEditor:                       "Mostra editor",
    tipHdrViewRender:                       "Mostra anteprima",
    tipHdrToc:                              "Indice",
    tipHdrTocLevel:                         "Limita al livello {n}",
    tipHdrTocCollapse:                      "Comprimi",
    tipHdrTocExpand:                        "Espandi",
    tipHdrAppearance:                       "Stile e caratteri",
    lblHdrAppearanceStyle:                  "Stile",
    lblHdrAppearanceFontHeading:            "Intestazione",
    lblHdrAppearanceFontBody:               "Corpo",
    lblHdrAppearanceFontCode:               "Codice",
    tipHdrSettings:                         "Impostazioni",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Riduci a icona",
    tipWinMaximize:                         "Ingrandisci",
    tipWinRestore:                          "Ripristina",
    tipWinClose:                            "Chiudi",

    tipHdrHelp:                             "Aiuto",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Impostazioni",
    tipStgBack:                             "Indietro",
    tabStgAbout:                            "Informazioni",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Generale",
    lblStgGeneralLang:                      "Lingua",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Scuro",
    btnStgGeneralThemeLight:                "Chiaro",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Editor Markdown con anteprima dal vivo che legge otto linguaggi di markup ed esporta in oltre 20 formati.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Testo alternativo",
    plhDlgLinkText:                         "Testo",
    plhDlgLinkUrlOrPath:                    "URL o percorso locale",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Sfoglia immagine",
    btnDlgLinkImageModeLinked:              "Collegato",
    btnDlgLinkImageModeEmbedded:            "Incorporato",
    tipDlgLinkImageFolder:                  "L'immagine deve trovarsi nella cartella del documento o in una sottocartella.",
    lblDlgLinkRelativePath:                 "Percorso relativo",
    btnDlgLinkInsert:                       "Inserisci",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Modifiche non salvate -",
    btnDlgUnsavedDiscard:                   "Ignora",
    cfmDlgUnsavedReload:                    "Ricaricare? Le modifiche andranno perse",
    btnDlgUnsavedReload:                    "Ricarica",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Grassetto (Ctrl+B)",
    tipEditorItalic:                        "Corsivo (Ctrl+I)",
    tipEditorStrikethrough:                 "Barrato (Ctrl+D)",
    tipEditorHeading:                       "Intestazione (Ctrl+H)",
    tipEditorBulletList:                    "Elenco puntato (Ctrl+L)",
    tipEditorNumberedList:                  "Elenco numerato (Ctrl+U)",
    tipEditorBlockquote:                    "Citazione (Ctrl+Q)",
    tipEditorInlineCode:                    "Codice in linea (Ctrl+E)",
    tipEditorCodeBlock:                     "Blocco di codice (Ctrl+M)",
    tipEditorLink:                          "Collegamento (Ctrl+K)",
    tipEditorImage:                         "Immagine",
    tipEditorHorizontalRule:                "Linea orizzontale (Ctrl+R)",
    tipEditorAlignLeft:                     "Allinea a sinistra",
    tipEditorAlignCenter:                   "Allinea al centro",
    tipEditorAlignRight:                    "Allinea a destra",
    tipEditorTable:                         "Inserisci tabella",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Trova nell'anteprima…",
    lblPreviewNoResults:                    "0 risultati",
    tipPreviewFindPrev:                     "Precedente (Maiusc+Invio)",
    tipPreviewFindNext:                     "Successivo (Invio)",
    tipPreviewFindClose:                    "Chiudi (Esc)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "allineamento",
    lblImagePropsWidth:                     "larghezza",
    lblImagePropsHeight:                    "altezza",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  nl: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Annuleren",
    lblStgBackup:                           "Instellingen",
    msgStgBackupHint:                       "Slaat je instellingen en lijsten op in één bestand, om te bewaren als reservekopie of om naar een andere computer te verplaatsen.",
    btnStgBackupExport:                     "Exporteren…",
    btnStgBackupImport:                     "Importeren…",
    ttlStgBackupAsk:                        "Instellingen importeren?",
    msgStgBackupAsk:                        "Je huidige instellingen en lijsten worden vervangen door die in het bestand. Een kopie van de huidige wordt bewaard in de datamap van de app.",
    btnStgBackupCancel:                     "Annuleren",
    btnStgBackupReplace:                    "Vervangen",
    msgStgBackupImported:                   "Instellingen geïmporteerd.",
    msgStgBackupOtherApp:                   "Dit bestand is geëxporteerd door een andere app.",
    msgStgBackupBadFile:                    "Dit bestand is geen leesbare instellingsexport. Er is niets gewijzigd.",
    msgStgBackupFailed:                     "Kan het bestand niet wegschrijven. Er is niets gewijzigd.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Nieuwe versie beschikbaar:",
    btnUpdateDownload:                      "Downloaden",
    lblNewsHideForever:                     "Niet meer tonen",
    btnNewsOpenLink:                        "Meer informatie",
    tipNewsDismiss:                         "Sluiten",
    tipNewsShow:                            "Nieuws",
    lblStgGeneralNews:                      "Nieuws van yaiol tonen",
    btnNewsClose:                           "Sluiten",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Open of zet een Markdown-bestand hier neer om het te bekijken/bewerken.",
    empAppDropFile:                         "Zet een Markdown-bestand hier neer",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown-bestand openen",
    ttlOsdSaveMd:                           "Markdown-bestand opslaan",
    ttlOsdOpenImage:                        "Afbeelding selecteren",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Nieuw document",
    tipHdrOpen:                             "Open een Markdown-bestand",
    lblHdrNewDoc:                           "Een nieuwe maken",
    btnHdrSave:                             "Opslaan",
    tipHdrSave:                             "Opslaan",
    tipHdrSaveAs:                           "Opslaan als",
    tipHdrConvertFormat:                    "Converteren naar ander formaat",
    lblHdrConvertTo:                        "Converteren naar",
    lblHdrConvertMarkup:                    "Lichte opmaak",
    lblHdrConvertEbooks:                    "E-boeken",
    lblHdrConvertWordProcessor:             "Tekstverwerker",
    lblHdrConvertPresentation:              "Presentatie",
    lblHdrConvertTypesetting:               "Zetwerk",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Notitieboek",
    lblHdrConvertOutline:                   "Overzicht",
    ttlHdrConvertSave:                      "Geconverteerd document opslaan",
    tipHdrPrint:                            "Afdrukken",
    tipHdrSaveHtml:                         "Opslaan als HTML",
    ttlHdrSaveHtml:                         "Opslaan als HTML",
    tipHdrSavePdf:                          "Opslaan als PDF",
    ttlHdrSavePdf:                          "Opslaan als PDF",
    tipHdrZoomOut:                          "Tekst verkleinen",
    tipHdrZoomIn:                           "Tekst vergroten",
    tipHdrModeSplit:                        "Gesplitste weergave",
    tipHdrShowEditor:                       "Editor tonen",
    tipHdrViewRender:                       "Voorbeeld tonen",
    tipHdrToc:                              "Inhoudsopgave",
    tipHdrTocLevel:                         "Beperken tot niveau {n}",
    tipHdrTocCollapse:                      "Samenvouwen",
    tipHdrTocExpand:                        "Uitvouwen",
    tipHdrAppearance:                       "Stijl en lettertypen",
    lblHdrAppearanceStyle:                  "Stijl",
    lblHdrAppearanceFontHeading:            "Koptekst",
    lblHdrAppearanceFontBody:               "Tekst",
    lblHdrAppearanceFontCode:               "Code",
    tipHdrSettings:                         "Instellingen",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimaliseren",
    tipWinMaximize:                         "Maximaliseren",
    tipWinRestore:                          "Herstellen",
    tipWinClose:                            "Sluiten",

    tipHdrHelp:                             "Hulp",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Instellingen",
    tipStgBack:                             "Terug",
    tabStgAbout:                            "Over",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Algemeen",
    lblStgGeneralLang:                      "Taal",
    lblStgGeneralTheme:                     "Thema",
    btnStgGeneralThemeDark:                 "Donker",
    btnStgGeneralThemeLight:                "Licht",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown-editor met live voorbeeld die acht opmaaktalen leest en exporteert naar meer dan 20 formaten.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alt-tekst",
    plhDlgLinkText:                         "Tekst",
    plhDlgLinkUrlOrPath:                    "URL of lokaal pad",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Afbeelding zoeken",
    btnDlgLinkImageModeLinked:              "Gekoppeld",
    btnDlgLinkImageModeEmbedded:            "Ingebed",
    tipDlgLinkImageFolder:                  "Afbeelding moet zich in de documentmap of een submap bevinden.",
    lblDlgLinkRelativePath:                 "Relatief pad",
    btnDlgLinkInsert:                       "Invoegen",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Niet-opgeslagen wijzigingen -",
    btnDlgUnsavedDiscard:                   "Verwijderen",
    cfmDlgUnsavedReload:                    "Herladen? Wijzigingen gaan verloren",
    btnDlgUnsavedReload:                    "Herladen",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Vet (Ctrl+B)",
    tipEditorItalic:                        "Cursief (Ctrl+I)",
    tipEditorStrikethrough:                 "Doorhalen (Ctrl+D)",
    tipEditorHeading:                       "Kop (Ctrl+H)",
    tipEditorBulletList:                    "Opsomming (Ctrl+L)",
    tipEditorNumberedList:                  "Genummerde lijst (Ctrl+U)",
    tipEditorBlockquote:                    "Blokcitaat (Ctrl+Q)",
    tipEditorInlineCode:                    "Inline-code (Ctrl+E)",
    tipEditorCodeBlock:                     "Codeblok (Ctrl+M)",
    tipEditorLink:                          "Koppeling (Ctrl+K)",
    tipEditorImage:                         "Afbeelding",
    tipEditorHorizontalRule:                "Horizontale lijn (Ctrl+R)",
    tipEditorAlignLeft:                     "Links uitlijnen",
    tipEditorAlignCenter:                   "Centreren",
    tipEditorAlignRight:                    "Rechts uitlijnen",
    tipEditorTable:                         "Tabel invoegen",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Zoeken in voorbeeld…",
    lblPreviewNoResults:                    "0 resultaten",
    tipPreviewFindPrev:                     "Vorige (Shift+Enter)",
    tipPreviewFindNext:                     "Volgende (Enter)",
    tipPreviewFindClose:                    "Sluiten (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "uitlijning",
    lblImagePropsWidth:                     "breedte",
    lblImagePropsHeight:                    "hoogte",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  ru: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Отмена",
    lblStgBackup:                           "Настройки",
    msgStgBackupHint:                       "Сохраняет ваши настройки и списки в один файл для создания резервной копии или переноса на другой компьютер.",
    btnStgBackupExport:                     "Экспорт…",
    btnStgBackupImport:                     "Импорт…",
    ttlStgBackupAsk:                        "Импортировать настройки?",
    msgStgBackupAsk:                        "Ваши текущие настройки и списки будут заменены содержимым файла. Копия текущих настроек сохранена в папке данных приложения.",
    btnStgBackupCancel:                     "Отмена",
    btnStgBackupReplace:                    "Заменить",
    msgStgBackupImported:                   "Настройки импортированы.",
    msgStgBackupOtherApp:                   "Этот файл был экспортирован другим приложением.",
    msgStgBackupBadFile:                    "Этот файл не является читаемым экспортом настроек. Ничего не было изменено.",
    msgStgBackupFailed:                     "Не удалось записать файл. Ничего не было изменено.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Доступна новая версия:",
    btnUpdateDownload:                      "Скачать",
    lblNewsHideForever:                     "Больше не показывать",
    btnNewsOpenLink:                        "Узнать больше",
    tipNewsDismiss:                         "Закрыть",
    tipNewsShow:                            "Новости",
    lblStgGeneralNews:                      "Показывать новости от yaiol",
    btnNewsClose:                           "Закрыть",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Откройте или перетащите файл Markdown сюда, чтобы просмотреть/редактировать его.",
    empAppDropFile:                         "Перетащите файл Markdown сюда",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Открыть файл Markdown",
    ttlOsdSaveMd:                           "Сохранить файл Markdown",
    ttlOsdOpenImage:                        "Выбрать изображение",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Новый документ",
    tipHdrOpen:                             "Открыть файл Markdown",
    lblHdrNewDoc:                           "Создать новый",
    btnHdrSave:                             "Сохранить",
    tipHdrSave:                             "Сохранить",
    tipHdrSaveAs:                           "Сохранить как",
    tipHdrConvertFormat:                    "Конвертировать в другой формат",
    lblHdrConvertTo:                        "Конвертировать в",
    lblHdrConvertMarkup:                    "Легкая разметка",
    lblHdrConvertEbooks:                    "Электронные книги",
    lblHdrConvertWordProcessor:             "Текстовый процессор",
    lblHdrConvertPresentation:              "Презентация",
    lblHdrConvertTypesetting:               "Набор текста",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Блокнот",
    lblHdrConvertOutline:                   "Конспект",
    ttlHdrConvertSave:                      "Сохранить конвертированный документ",
    tipHdrPrint:                            "Печать",
    tipHdrSaveHtml:                         "Сохранить как HTML",
    ttlHdrSaveHtml:                         "Сохранить как HTML",
    tipHdrSavePdf:                          "Сохранить как PDF",
    ttlHdrSavePdf:                          "Сохранить как PDF",
    tipHdrZoomOut:                          "Уменьшить шрифт",
    tipHdrZoomIn:                           "Увеличить шрифт",
    tipHdrModeSplit:                        "Разделённый вид",
    tipHdrShowEditor:                       "Показать редактор",
    tipHdrViewRender:                       "Показать предпросмотр",
    tipHdrToc:                              "Содержание",
    tipHdrTocLevel:                         "Ограничить до уровня {n}",
    tipHdrTocCollapse:                      "Свернуть",
    tipHdrTocExpand:                        "Развернуть",
    tipHdrAppearance:                       "Стиль и шрифты",
    lblHdrAppearanceStyle:                  "Стиль",
    lblHdrAppearanceFontHeading:            "Заголовок",
    lblHdrAppearanceFontBody:               "Основной текст",
    lblHdrAppearanceFontCode:               "Код",
    tipHdrSettings:                         "Настройки",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Свернуть",
    tipWinMaximize:                         "Развернуть",
    tipWinRestore:                          "Восстановить",
    tipWinClose:                            "Закрыть",

    tipHdrHelp:                             "Помощь",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Настройки",
    tipStgBack:                             "Назад",
    tabStgAbout:                            "О программе",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Общие",
    lblStgGeneralLang:                      "Язык",
    lblStgGeneralTheme:                     "Тема",
    btnStgGeneralThemeDark:                 "Тёмная",
    btnStgGeneralThemeLight:                "Светлая",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Редактор Markdown с предпросмотром в реальном времени, который читает восемь языков разметки и экспортирует в более чем 20 форматов.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Альтернативный текст",
    plhDlgLinkText:                         "Текст",
    plhDlgLinkUrlOrPath:                    "URL или локальный путь",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Найти изображение",
    btnDlgLinkImageModeLinked:              "Связанный",
    btnDlgLinkImageModeEmbedded:            "Встроенный",
    tipDlgLinkImageFolder:                  "Изображение должно находиться в папке документа или в подпапке.",
    lblDlgLinkRelativePath:                 "Относительный путь",
    btnDlgLinkInsert:                       "Вставить",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Несохранённые изменения -",
    btnDlgUnsavedDiscard:                   "Отменить",
    cfmDlgUnsavedReload:                    "Обновить? Изменения будут потеряны",
    btnDlgUnsavedReload:                    "Обновить",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Жирный (Ctrl+B)",
    tipEditorItalic:                        "Курсив (Ctrl+I)",
    tipEditorStrikethrough:                 "Зачеркнутый (Ctrl+D)",
    tipEditorHeading:                       "Заголовок (Ctrl+H)",
    tipEditorBulletList:                    "Маркированный список (Ctrl+L)",
    tipEditorNumberedList:                  "Нумерованный список (Ctrl+U)",
    tipEditorBlockquote:                    "Цитата (Ctrl+Q)",
    tipEditorInlineCode:                    "Встроенный код (Ctrl+E)",
    tipEditorCodeBlock:                     "Блок кода (Ctrl+M)",
    tipEditorLink:                          "Ссылка (Ctrl+K)",
    tipEditorImage:                         "Изображение",
    tipEditorHorizontalRule:                "Горизонтальная линия (Ctrl+R)",
    tipEditorAlignLeft:                     "Выровнять по левому краю",
    tipEditorAlignCenter:                   "Выровнять по центру",
    tipEditorAlignRight:                    "Выровнять по правому краю",
    tipEditorTable:                         "Вставить таблицу",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Найти в предпросмотре…",
    lblPreviewNoResults:                    "0 результатов",
    tipPreviewFindPrev:                     "Предыдущий (Shift+Enter)",
    tipPreviewFindNext:                     "Далее (Enter)",
    tipPreviewFindClose:                    "Закрыть (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "выравнивание",
    lblImagePropsWidth:                     "ширина",
    lblImagePropsHeight:                    "высота",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  uk: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Скасувати",
    lblStgBackup:                           "Налаштування",
    msgStgBackupHint:                       "Зберігає ваші налаштування та списки в один файл для збереження як резервної копії або перенесення на інший комп'ютер.",
    btnStgBackupExport:                     "Експортувати…",
    btnStgBackupImport:                     "Імпортувати…",
    ttlStgBackupAsk:                        "Імпортувати налаштування?",
    msgStgBackupAsk:                        "Ваші поточні налаштування та списки будуть замінені на ті, що у файлі. Копія поточних зберігається в папці даних програми.",
    btnStgBackupCancel:                     "Скасувати",
    btnStgBackupReplace:                    "Замінити",
    msgStgBackupImported:                   "Налаштування імпортовано.",
    msgStgBackupOtherApp:                   "Цей файл було експортовано іншою програмою.",
    msgStgBackupBadFile:                    "Цей файл не є читабельним експортом налаштувань. Нічого не змінено.",
    msgStgBackupFailed:                     "Не вдалося записати файл. Нічого не змінено.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Доступна нова версія:",
    btnUpdateDownload:                      "Завантажити",
    lblNewsHideForever:                     "Більше не показувати",
    btnNewsOpenLink:                        "Дізнатися більше",
    tipNewsDismiss:                         "Закрити",
    tipNewsShow:                            "Новини",
    lblStgGeneralNews:                      "Показувати новини від yaiol",
    btnNewsClose:                           "Закрити",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Відкрийте або скиньте файл Markdown сюди, щоб переглянути/редагувати його.",
    empAppDropFile:                         "Перетягніть файл Markdown сюди",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Відкрити файл Markdown",
    ttlOsdSaveMd:                           "Зберегти файл Markdown",
    ttlOsdOpenImage:                        "Вибрати зображення",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Новий документ",
    tipHdrOpen:                             "Відкрити файл Markdown",
    lblHdrNewDoc:                           "Створити новий",
    btnHdrSave:                             "Зберегти",
    tipHdrSave:                             "Зберегти",
    tipHdrSaveAs:                           "Зберегти як",
    tipHdrConvertFormat:                    "Конвертувати в інший формат",
    lblHdrConvertTo:                        "Конвертувати в",
    lblHdrConvertMarkup:                    "Легка розмітка",
    lblHdrConvertEbooks:                    "Електронні книги",
    lblHdrConvertWordProcessor:             "Текстовий процесор",
    lblHdrConvertPresentation:              "Презентація",
    lblHdrConvertTypesetting:               "Набір тексту",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Блокнот",
    lblHdrConvertOutline:                   "Конспект",
    ttlHdrConvertSave:                      "Зберегти конвертований документ",
    tipHdrPrint:                            "Друк",
    tipHdrSaveHtml:                         "Зберегти як HTML",
    ttlHdrSaveHtml:                         "Зберегти як HTML",
    tipHdrSavePdf:                          "Зберегти як PDF",
    ttlHdrSavePdf:                          "Зберегти як PDF",
    tipHdrZoomOut:                          "Зменшити шрифт",
    tipHdrZoomIn:                           "Збільшити шрифт",
    tipHdrModeSplit:                        "Розділений вид",
    tipHdrShowEditor:                       "Показати редактор",
    tipHdrViewRender:                       "Показати попередній перегляд",
    tipHdrToc:                              "Зміст",
    tipHdrTocLevel:                         "Обмежити до рівня {n}",
    tipHdrTocCollapse:                      "Згорнути",
    tipHdrTocExpand:                        "Розгорнути",
    tipHdrAppearance:                       "Стиль і шрифти",
    lblHdrAppearanceStyle:                  "Стиль",
    lblHdrAppearanceFontHeading:            "Заголовок",
    lblHdrAppearanceFontBody:               "Основний текст",
    lblHdrAppearanceFontCode:               "Код",
    tipHdrSettings:                         "Налаштування",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Згорнути",
    tipWinMaximize:                         "Розгорнути",
    tipWinRestore:                          "Відновити",
    tipWinClose:                            "Закрити",

    tipHdrHelp:                             "Довідка",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Налаштування",
    tipStgBack:                             "Назад",
    tabStgAbout:                            "Про програму",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Загальні",
    lblStgGeneralLang:                      "Мова",
    lblStgGeneralTheme:                     "Тема",
    btnStgGeneralThemeDark:                 "Темна",
    btnStgGeneralThemeLight:                "Світла",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Редактор Markdown з попереднім переглядом у реальному часі, що читає вісім мов розмітки та експортує у понад 20 форматів.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Альтернативний текст",
    plhDlgLinkText:                         "Текст",
    plhDlgLinkUrlOrPath:                    "URL або локальний шлях",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Знайти зображення",
    btnDlgLinkImageModeLinked:              "Зв'язаний",
    btnDlgLinkImageModeEmbedded:            "Вбудований",
    tipDlgLinkImageFolder:                  "Зображення має бути в папці документа або в підпапці.",
    lblDlgLinkRelativePath:                 "Відносний шлях",
    btnDlgLinkInsert:                       "Вставити",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Незбережені зміни -",
    btnDlgUnsavedDiscard:                   "Скасувати",
    cfmDlgUnsavedReload:                    "Оновити? Зміни буде втрачено",
    btnDlgUnsavedReload:                    "Оновити",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Жирний (Ctrl+B)",
    tipEditorItalic:                        "Курсив (Ctrl+I)",
    tipEditorStrikethrough:                 "Закреслення (Ctrl+D)",
    tipEditorHeading:                       "Заголовок (Ctrl+H)",
    tipEditorBulletList:                    "Маркований список (Ctrl+L)",
    tipEditorNumberedList:                  "Нумерований список (Ctrl+U)",
    tipEditorBlockquote:                    "Цитата (Ctrl+Q)",
    tipEditorInlineCode:                    "Вбудований код (Ctrl+E)",
    tipEditorCodeBlock:                     "Блок коду (Ctrl+M)",
    tipEditorLink:                          "Посилання (Ctrl+K)",
    tipEditorImage:                         "Зображення",
    tipEditorHorizontalRule:                "Горизонтальна лінія (Ctrl+R)",
    tipEditorAlignLeft:                     "Вирівняти по лівому краю",
    tipEditorAlignCenter:                   "Вирівняти по центру",
    tipEditorAlignRight:                    "Вирівняти по правому краю",
    tipEditorTable:                         "Вставити таблицю",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Знайти в попередньому перегляді…",
    lblPreviewNoResults:                    "0 результатів",
    tipPreviewFindPrev:                     "Попередній (Shift+Enter)",
    tipPreviewFindNext:                     "Далі (Enter)",
    tipPreviewFindClose:                    "Закрити (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "вирівнювання",
    lblImagePropsWidth:                     "ширина",
    lblImagePropsHeight:                    "висота",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  pl: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Anuluj",
    lblStgBackup:                           "Ustawienia",
    msgStgBackupHint:                       "Zapisuje ustawienia i listy w jednym pliku, do zachowania jako kopia zapasowa lub przeniesienia na inny komputer.",
    btnStgBackupExport:                     "Eksportuj…",
    btnStgBackupImport:                     "Importuj…",
    ttlStgBackupAsk:                        "Zaimportować ustawienia?",
    msgStgBackupAsk:                        "Twoje obecne ustawienia i listy zostaną zastąpione tymi z pliku. Kopia obecnych ustawień zostanie zachowana w folderze danych aplikacji.",
    btnStgBackupCancel:                     "Anuluj",
    btnStgBackupReplace:                    "Zastąp",
    msgStgBackupImported:                   "Zaimportowano ustawienia.",
    msgStgBackupOtherApp:                   "Ten plik został wyeksportowany przez inną aplikację.",
    msgStgBackupBadFile:                    "Ten plik nie jest poprawnym eksportem ustawień. Nic nie zmieniono.",
    msgStgBackupFailed:                     "Nie udało się zapisać pliku. Nic nie zmieniono.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Dostępna nowa wersja:",
    btnUpdateDownload:                      "Pobierz",
    lblNewsHideForever:                     "Nie pokazuj ponownie",
    btnNewsOpenLink:                        "Dowiedz się więcej",
    tipNewsDismiss:                         "Zamknij",
    tipNewsShow:                            "Wiadomości",
    lblStgGeneralNews:                      "Pokaż wiadomości z yaiol",
    btnNewsClose:                           "Zamknij",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Otwórz lub upuść plik Markdown tutaj, aby go wyświetlić/edytować.",
    empAppDropFile:                         "Upuść plik Markdown tutaj",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Otwórz plik Markdown",
    ttlOsdSaveMd:                           "Zapisz plik Markdown",
    ttlOsdOpenImage:                        "Wybierz obraz",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Nowy dokument",
    tipHdrOpen:                             "Otwórz plik Markdown",
    lblHdrNewDoc:                           "Utwórz nowy",
    btnHdrSave:                             "Zapisz",
    tipHdrSave:                             "Zapisz",
    tipHdrSaveAs:                           "Zapisz jako",
    tipHdrConvertFormat:                    "Konwertuj do innego formatu",
    lblHdrConvertTo:                        "Konwertuj do",
    lblHdrConvertMarkup:                    "Lekkie znaczniki",
    lblHdrConvertEbooks:                    "E-booki",
    lblHdrConvertWordProcessor:             "Edytor tekstu",
    lblHdrConvertPresentation:              "Prezentacja",
    lblHdrConvertTypesetting:               "Skład",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Notatnik",
    lblHdrConvertOutline:                   "Zarys",
    ttlHdrConvertSave:                      "Zapisz przekonwertowany dokument",
    tipHdrPrint:                            "Drukuj",
    tipHdrSaveHtml:                         "Zapisz jako HTML",
    ttlHdrSaveHtml:                         "Zapisz jako HTML",
    tipHdrSavePdf:                          "Zapisz jako PDF",
    ttlHdrSavePdf:                          "Zapisz jako PDF",
    tipHdrZoomOut:                          "Zmniejsz czcionkę",
    tipHdrZoomIn:                           "Powiększ czcionkę",
    tipHdrModeSplit:                        "Widok podzielony",
    tipHdrShowEditor:                       "Pokaż edytor",
    tipHdrViewRender:                       "Pokaż podgląd",
    tipHdrToc:                              "Spis treści",
    tipHdrTocLevel:                         "Ogranicz do poziomu {n}",
    tipHdrTocCollapse:                      "Zwiń",
    tipHdrTocExpand:                        "Rozwiń",
    tipHdrAppearance:                       "Styl i czcionki",
    lblHdrAppearanceStyle:                  "Styl",
    lblHdrAppearanceFontHeading:            "Nagłówek",
    lblHdrAppearanceFontBody:               "Treść",
    lblHdrAppearanceFontCode:               "Kod",
    tipHdrSettings:                         "Ustawienia",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimalizuj",
    tipWinMaximize:                         "Maksymalizuj",
    tipWinRestore:                          "Przywróć",
    tipWinClose:                            "Zamknij",

    tipHdrHelp:                             "Pomoc",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Ustawienia",
    tipStgBack:                             "Wstecz",
    tabStgAbout:                            "O programie",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Ogólne",
    lblStgGeneralLang:                      "Język",
    lblStgGeneralTheme:                     "Motyw",
    btnStgGeneralThemeDark:                 "Ciemny",
    btnStgGeneralThemeLight:                "Jasny",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Edytor Markdown z podglądem na żywo, który odczytuje osiem języków znaczników i eksportuje do ponad 20 formatów.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Tekst alternatywny",
    plhDlgLinkText:                         "Tekst",
    plhDlgLinkUrlOrPath:                    "Adres URL lub ścieżka lokalna",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Wyszukaj obraz",
    btnDlgLinkImageModeLinked:              "Połączony",
    btnDlgLinkImageModeEmbedded:            "Osadzony",
    tipDlgLinkImageFolder:                  "Obraz musi znajdować się w folderze dokumentu lub podfolderze.",
    lblDlgLinkRelativePath:                 "Ścieżka względna",
    btnDlgLinkInsert:                       "Wstaw",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Niezapisane zmiany -",
    btnDlgUnsavedDiscard:                   "Odrzuc",
    cfmDlgUnsavedReload:                    "Przeładować? Zmiany zostaną utracone",
    btnDlgUnsavedReload:                    "Przeładuj",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Pogrubienie (Ctrl+B)",
    tipEditorItalic:                        "Kursywa (Ctrl+I)",
    tipEditorStrikethrough:                 "Przekreślenie (Ctrl+D)",
    tipEditorHeading:                       "Nagłówek (Ctrl+H)",
    tipEditorBulletList:                    "Lista punktowana (Ctrl+L)",
    tipEditorNumberedList:                  "Lista numerowana (Ctrl+U)",
    tipEditorBlockquote:                    "Cytat blokowy (Ctrl+Q)",
    tipEditorInlineCode:                    "Kod w tekście (Ctrl+E)",
    tipEditorCodeBlock:                     "Blok kodu (Ctrl+M)",
    tipEditorLink:                          "Łącze (Ctrl+K)",
    tipEditorImage:                         "Obraz",
    tipEditorHorizontalRule:                "Linia pozioma (Ctrl+R)",
    tipEditorAlignLeft:                     "Wyrównaj do lewej",
    tipEditorAlignCenter:                   "Wyrównaj do środka",
    tipEditorAlignRight:                    "Wyrównaj do prawej",
    tipEditorTable:                         "Wstaw tabelę",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Znajdź w podglądzie…",
    lblPreviewNoResults:                    "0 wyników",
    tipPreviewFindPrev:                     "Poprzedni (Shift+Enter)",
    tipPreviewFindNext:                     "Następny (Enter)",
    tipPreviewFindClose:                    "Zamknij (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "wyrównanie",
    lblImagePropsWidth:                     "szerokość",
    lblImagePropsHeight:                    "wysokość",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  ro: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Anulează",
    lblStgBackup:                           "Setări",
    msgStgBackupHint:                       "Salvează setările și listele într-un singur fișier, pentru a le păstra ca backup sau a le muta pe alt computer.",
    btnStgBackupExport:                     "Exportă…",
    btnStgBackupImport:                     "Importă…",
    ttlStgBackupAsk:                        "Importați setările?",
    msgStgBackupAsk:                        "Setările și listele dvs. actuale vor fi înlocuite cu cele din fișier. O copie a celor actuale este păstrată în dosarul de date al aplicației.",
    btnStgBackupCancel:                     "Anulare",
    btnStgBackupReplace:                    "Înlocuire",
    msgStgBackupImported:                   "Setări importate.",
    msgStgBackupOtherApp:                   "Acest fișier a fost exportat de o altă aplicație.",
    msgStgBackupBadFile:                    "Acest fișier nu este un export de setări citibil. Nimic nu a fost modificat.",
    msgStgBackupFailed:                     "Fișierul nu a putut fi scris. Nimic nu a fost modificat.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Versiune nouă disponibilă:",
    btnUpdateDownload:                      "Descarcă",
    lblNewsHideForever:                     "Nu mai afișa",
    btnNewsOpenLink:                        "Află mai multe",
    tipNewsDismiss:                         "Închide",
    tipNewsShow:                            "Știri",
    lblStgGeneralNews:                      "Afișează știri de la yaiol",
    btnNewsClose:                           "Închide",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Deschide sau plasează un fișier Markdown aici pentru a-l vizualiza/edita.",
    empAppDropFile:                         "Plasează un fișier Markdown aici",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Deschide fișier Markdown",
    ttlOsdSaveMd:                           "Salvează fișier Markdown",
    ttlOsdOpenImage:                        "Selectați imaginea",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Document nou",
    tipHdrOpen:                             "Deschide un fișier Markdown",
    lblHdrNewDoc:                           "Creare nou",
    btnHdrSave:                             "Salvează",
    tipHdrSave:                             "Salvează",
    tipHdrSaveAs:                           "Salvează ca",
    tipHdrConvertFormat:                    "Convertiți în alt format",
    lblHdrConvertTo:                        "Convertiți în",
    lblHdrConvertMarkup:                    "Marcaj ușor",
    lblHdrConvertEbooks:                    "Cărți electronice",
    lblHdrConvertWordProcessor:             "Procesor de text",
    lblHdrConvertPresentation:              "Prezentare",
    lblHdrConvertTypesetting:               "Culegere",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Caiet",
    lblHdrConvertOutline:                   "Schiță",
    ttlHdrConvertSave:                      "Salvați documentul convertit",
    tipHdrPrint:                            "Tipărește",
    tipHdrSaveHtml:                         "Salvează ca HTML",
    ttlHdrSaveHtml:                         "Salvează ca HTML",
    tipHdrSavePdf:                          "Salvează ca PDF",
    ttlHdrSavePdf:                          "Salvează ca PDF",
    tipHdrZoomOut:                          "Micșorează fontul",
    tipHdrZoomIn:                           "Mărește fontul",
    tipHdrModeSplit:                        "Vizualizare divizată",
    tipHdrShowEditor:                       "Afișează editorul",
    tipHdrViewRender:                       "Afișează previzualizarea",
    tipHdrToc:                              "Cuprins",
    tipHdrTocLevel:                         "Limitează la nivelul {n}",
    tipHdrTocCollapse:                      "Restrânge",
    tipHdrTocExpand:                        "Extinde",
    tipHdrAppearance:                       "Stil și fonturi",
    lblHdrAppearanceStyle:                  "Stil",
    lblHdrAppearanceFontHeading:            "Antet",
    lblHdrAppearanceFontBody:               "Corp",
    lblHdrAppearanceFontCode:               "Cod",
    tipHdrSettings:                         "Setări",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimizare",
    tipWinMaximize:                         "Maximizare",
    tipWinRestore:                          "Restaurare",
    tipWinClose:                            "Închidere",

    tipHdrHelp:                             "Ajutor",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Setări",
    tipStgBack:                             "Înapoi",
    tabStgAbout:                            "Despre",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "General",
    lblStgGeneralLang:                      "Limbă",
    lblStgGeneralTheme:                     "Temă",
    btnStgGeneralThemeDark:                 "Întunecat",
    btnStgGeneralThemeLight:                "Deschis",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Editor Markdown cu previzualizare live care citește opt limbaje de marcare și exportă în peste 20 de formate.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Text alternativ",
    plhDlgLinkText:                         "Text",
    plhDlgLinkUrlOrPath:                    "URL sau cale locală",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Caută o imagine",
    btnDlgLinkImageModeLinked:              "Legat",
    btnDlgLinkImageModeEmbedded:            "Încorporat",
    tipDlgLinkImageFolder:                  "Imaginea trebuie să fie în folderul documentului sau într-un subfolder.",
    lblDlgLinkRelativePath:                 "Cale relativă",
    btnDlgLinkInsert:                       "Inserare",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Modificări nesalvate -",
    btnDlgUnsavedDiscard:                   "Renunță",
    cfmDlgUnsavedReload:                    "Reîncărcați? Modificările vor fi pierdute",
    btnDlgUnsavedReload:                    "Reîncarcă",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Aldin (Ctrl+B)",
    tipEditorItalic:                        "Cursiv (Ctrl+I)",
    tipEditorStrikethrough:                 "Tăiat (Ctrl+D)",
    tipEditorHeading:                       "Titlu (Ctrl+H)",
    tipEditorBulletList:                    "Listă cu marcatori (Ctrl+L)",
    tipEditorNumberedList:                  "Listă numerotată (Ctrl+U)",
    tipEditorBlockquote:                    "Citat bloc (Ctrl+Q)",
    tipEditorInlineCode:                    "Cod inline (Ctrl+E)",
    tipEditorCodeBlock:                     "Bloc de cod (Ctrl+M)",
    tipEditorLink:                          "Link (Ctrl+K)",
    tipEditorImage:                         "Imagine",
    tipEditorHorizontalRule:                "Linie orizontală (Ctrl+R)",
    tipEditorAlignLeft:                     "Aliniere la stânga",
    tipEditorAlignCenter:                   "Aliniere la centru",
    tipEditorAlignRight:                    "Aliniere la dreapta",
    tipEditorTable:                         "Inserează tabel",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Căutare în previzualizare…",
    lblPreviewNoResults:                    "0 rezultate",
    tipPreviewFindPrev:                     "Anterior (Shift+Enter)",
    tipPreviewFindNext:                     "Următorul (Enter)",
    tipPreviewFindClose:                    "Închide (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "aliniere",
    lblImagePropsWidth:                     "lățime",
    lblImagePropsHeight:                    "înălțime",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  sv: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Avbryt",
    lblStgBackup:                           "Inställningar",
    msgStgBackupHint:                       "Sparar dina inställningar och listor i en enda fil, för att behålla som säkerhetskopia eller flytta till en annan dator.",
    btnStgBackupExport:                     "Exportera…",
    btnStgBackupImport:                     "Importera…",
    ttlStgBackupAsk:                        "Importera inställningar?",
    msgStgBackupAsk:                        "Dina aktuella inställningar och listor ersätts av de i filen. En kopia av de nuvarande sparas i appens datamapp.",
    btnStgBackupCancel:                     "Avbryt",
    btnStgBackupReplace:                    "Ersätt",
    msgStgBackupImported:                   "Inställningar importerade.",
    msgStgBackupOtherApp:                   "Den här filen exporterades av en annan app.",
    msgStgBackupBadFile:                    "Den här filen är inte en läsbar inställningsexport. Ingenting ändrades.",
    msgStgBackupFailed:                     "Det gick inte att skriva filen. Ingenting ändrades.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Ny version tillgänglig:",
    btnUpdateDownload:                      "Ladda ner",
    lblNewsHideForever:                     "Visa inte igen",
    btnNewsOpenLink:                        "Läs mer",
    tipNewsDismiss:                         "Stäng",
    tipNewsShow:                            "Nyheter",
    lblStgGeneralNews:                      "Visa nyheter från yaiol",
    btnNewsClose:                           "Stäng",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Öppna eller släpp en Markdown-fil här för att visa/redigera den.",
    empAppDropFile:                         "Släpp en Markdown-fil här",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Öppna Markdown-fil",
    ttlOsdSaveMd:                           "Spara Markdown-fil",
    ttlOsdOpenImage:                        "Välj bild",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Nytt dokument",
    tipHdrOpen:                             "Öppna en Markdown-fil",
    lblHdrNewDoc:                           "Skapa ny",
    btnHdrSave:                             "Spara",
    tipHdrSave:                             "Spara",
    tipHdrSaveAs:                           "Spara som",
    tipHdrConvertFormat:                    "Konvertera till annat format",
    lblHdrConvertTo:                        "Konvertera till",
    lblHdrConvertMarkup:                    "Lättviktsmarkering",
    lblHdrConvertEbooks:                    "E-böcker",
    lblHdrConvertWordProcessor:             "Ordbehandlare",
    lblHdrConvertPresentation:              "Presentation",
    lblHdrConvertTypesetting:               "Typsättning",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Anteckningsbok",
    lblHdrConvertOutline:                   "Disposition",
    ttlHdrConvertSave:                      "Spara konverterat dokument",
    tipHdrPrint:                            "Skriv ut",
    tipHdrSaveHtml:                         "Spara som HTML",
    ttlHdrSaveHtml:                         "Spara som HTML",
    tipHdrSavePdf:                          "Spara som PDF",
    ttlHdrSavePdf:                          "Spara som PDF",
    tipHdrZoomOut:                          "Minska textstorlek",
    tipHdrZoomIn:                           "Öka textstorlek",
    tipHdrModeSplit:                        "Delad vy",
    tipHdrShowEditor:                       "Visa editor",
    tipHdrViewRender:                       "Visa förhandsgranskning",
    tipHdrToc:                              "Innehållsförteckning",
    tipHdrTocLevel:                         "Begränsa till nivå {n}",
    tipHdrTocCollapse:                      "Fäll ihop",
    tipHdrTocExpand:                        "Fäll ut",
    tipHdrAppearance:                       "Stil och typsnitt",
    lblHdrAppearanceStyle:                  "Stil",
    lblHdrAppearanceFontHeading:            "Rubrik",
    lblHdrAppearanceFontBody:               "Brödtext",
    lblHdrAppearanceFontCode:               "Kod",
    tipHdrSettings:                         "Inställningar",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimera",
    tipWinMaximize:                         "Maximera",
    tipWinRestore:                          "Återställ",
    tipWinClose:                            "Stäng",

    tipHdrHelp:                             "Hjälp",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Inställningar",
    tipStgBack:                             "Tillbaka",
    tabStgAbout:                            "Om",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Allmänt",
    lblStgGeneralLang:                      "Språk",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Mörkt",
    btnStgGeneralThemeLight:                "Ljust",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown-redigerare med liveförhandsgranskning som läser åtta märkspråk och exporterar till över 20 format.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alternativ text",
    plhDlgLinkText:                         "Text",
    plhDlgLinkUrlOrPath:                    "URL eller lokal sökväg",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Bläddra efter en bild",
    btnDlgLinkImageModeLinked:              "Länkad",
    btnDlgLinkImageModeEmbedded:            "Inbäddad",
    tipDlgLinkImageFolder:                  "Bilden måste finnas i dokumentmappen eller en undermapp.",
    lblDlgLinkRelativePath:                 "Relativ sökväg",
    btnDlgLinkInsert:                       "Infoga",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Osparade ändringar -",
    btnDlgUnsavedDiscard:                   "Ignorera",
    cfmDlgUnsavedReload:                    "Ladda om? Ändringar går förlorade",
    btnDlgUnsavedReload:                    "Ladda om",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Fetstil (Ctrl+B)",
    tipEditorItalic:                        "Kursiv (Ctrl+I)",
    tipEditorStrikethrough:                 "Genomstruken (Ctrl+D)",
    tipEditorHeading:                       "Rubrik (Ctrl+H)",
    tipEditorBulletList:                    "Punktlista (Ctrl+L)",
    tipEditorNumberedList:                  "Numrerad lista (Ctrl+U)",
    tipEditorBlockquote:                    "Blockcitat (Ctrl+Q)",
    tipEditorInlineCode:                    "Infogad kod (Ctrl+E)",
    tipEditorCodeBlock:                     "Kodblock (Ctrl+M)",
    tipEditorLink:                          "Länk (Ctrl+K)",
    tipEditorImage:                         "Bild",
    tipEditorHorizontalRule:                "Horisontell linje (Ctrl+R)",
    tipEditorAlignLeft:                     "Vänsterjustera",
    tipEditorAlignCenter:                   "Centrera",
    tipEditorAlignRight:                    "Högerjustera",
    tipEditorTable:                         "Infoga tabell",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Sök i förhandsgranskning…",
    lblPreviewNoResults:                    "0 resultat",
    tipPreviewFindPrev:                     "Föregående (Skift+Enter)",
    tipPreviewFindNext:                     "Nästa (Enter)",
    tipPreviewFindClose:                    "Stäng (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "justering",
    lblImagePropsWidth:                     "bredd",
    lblImagePropsHeight:                    "höjd",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  nb: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Avbryt",
    lblStgBackup:                           "Innstillinger",
    msgStgBackupHint:                       "Lagrer innstillinger og lister i én fil, for å beholde som sikkerhetskopi eller flytte til en annen datamaskin.",
    btnStgBackupExport:                     "Eksporter…",
    btnStgBackupImport:                     "Importer…",
    ttlStgBackupAsk:                        "Vil du importere innstillinger?",
    msgStgBackupAsk:                        "Dine gjeldende innstillinger og lister erstattes av de i filen. En kopi av de gjeldende beholdes i appens datamappe.",
    btnStgBackupCancel:                     "Avbryt",
    btnStgBackupReplace:                    "Erstatt",
    msgStgBackupImported:                   "Innstillinger importert.",
    msgStgBackupOtherApp:                   "Denne filen ble eksportert av en annen app.",
    msgStgBackupBadFile:                    "Denne filen er ikke en lesbar innstillingsexport. Ingenting ble endret.",
    msgStgBackupFailed:                     "Kunne ikke skrive filen. Ingenting ble endret.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Ny versjon tilgjengelig:",
    btnUpdateDownload:                      "Last ned",
    lblNewsHideForever:                     "Ikke vis igjen",
    btnNewsOpenLink:                        "Les mer",
    tipNewsDismiss:                         "Lukk",
    tipNewsShow:                            "Nyheter",
    lblStgGeneralNews:                      "Vis nyheter fra yaiol",
    btnNewsClose:                           "Lukk",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Åpne eller slipp en Markdown-fil her for å vise/redigere den.",
    empAppDropFile:                         "Slipp en Markdown-fil her",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Åpne Markdown-fil",
    ttlOsdSaveMd:                           "Lagre Markdown-fil",
    ttlOsdOpenImage:                        "Velg bilde",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Nytt dokument",
    tipHdrOpen:                             "Åpne en Markdown-fil",
    lblHdrNewDoc:                           "Opprett ny",
    btnHdrSave:                             "Lagre",
    tipHdrSave:                             "Lagre",
    tipHdrSaveAs:                           "Lagre som",
    tipHdrConvertFormat:                    "Konverter til annet format",
    lblHdrConvertTo:                        "Konverter til",
    lblHdrConvertMarkup:                    "Lett markering",
    lblHdrConvertEbooks:                    "E-bøker",
    lblHdrConvertWordProcessor:             "Tekstbehandler",
    lblHdrConvertPresentation:              "Presentasjon",
    lblHdrConvertTypesetting:               "Sats",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Notatbok",
    lblHdrConvertOutline:                   "Disposisjon",
    ttlHdrConvertSave:                      "Lagre konvertert dokument",
    tipHdrPrint:                            "Skriv ut",
    tipHdrSaveHtml:                         "Lagre som HTML",
    ttlHdrSaveHtml:                         "Lagre som HTML",
    tipHdrSavePdf:                          "Lagre som PDF",
    ttlHdrSavePdf:                          "Lagre som PDF",
    tipHdrZoomOut:                          "Forminsk tekst",
    tipHdrZoomIn:                           "Forstørr tekst",
    tipHdrModeSplit:                        "Delt visning",
    tipHdrShowEditor:                       "Vis editor",
    tipHdrViewRender:                       "Vis forhåndsvisning",
    tipHdrToc:                              "Innholdsfortegnelse",
    tipHdrTocLevel:                         "Begrens til nivå {n}",
    tipHdrTocCollapse:                      "Slå sammen",
    tipHdrTocExpand:                        "Utvid",
    tipHdrAppearance:                       "Stil og skrifttyper",
    lblHdrAppearanceStyle:                  "Stil",
    lblHdrAppearanceFontHeading:            "Overskrift",
    lblHdrAppearanceFontBody:               "Brødtekst",
    lblHdrAppearanceFontCode:               "Kode",
    tipHdrSettings:                         "Innstillinger",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimer",
    tipWinMaximize:                         "Maksimer",
    tipWinRestore:                          "Gjenopprett",
    tipWinClose:                            "Lukk",

    tipHdrHelp:                             "Hjelp",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Innstillinger",
    tipStgBack:                             "Tilbake",
    tabStgAbout:                            "Om",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Generelt",
    lblStgGeneralLang:                      "Språk",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Mørk",
    btnStgGeneralThemeLight:                "Lys",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown-redigerer med direkte forhåndsvisning som leser åtte markeringsspråk og eksporterer til over 20 formater.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alternativ tekst",
    plhDlgLinkText:                         "Tekst",
    plhDlgLinkUrlOrPath:                    "URL eller lokal bane",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Bla etter et bilde",
    btnDlgLinkImageModeLinked:              "Lenket",
    btnDlgLinkImageModeEmbedded:            "Innebygd",
    tipDlgLinkImageFolder:                  "Bildet må ligge i dokumentmappen eller en undermappe.",
    lblDlgLinkRelativePath:                 "Relativ bane",
    btnDlgLinkInsert:                       "Sett inn",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Ulagrede endringer -",
    btnDlgUnsavedDiscard:                   "Forkast",
    cfmDlgUnsavedReload:                    "Last inn på nytt? Endringer vil gå tapt",
    btnDlgUnsavedReload:                    "Last inn på nytt",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Fet (Ctrl+B)",
    tipEditorItalic:                        "Kursiv (Ctrl+I)",
    tipEditorStrikethrough:                 "Gjennomstreking (Ctrl+D)",
    tipEditorHeading:                       "Overskrift (Ctrl+H)",
    tipEditorBulletList:                    "Punktliste (Ctrl+L)",
    tipEditorNumberedList:                  "Nummerert liste (Ctrl+U)",
    tipEditorBlockquote:                    "Blokksitat (Ctrl+Q)",
    tipEditorInlineCode:                    "Innebygd kode (Ctrl+E)",
    tipEditorCodeBlock:                     "Kodeblokk (Ctrl+M)",
    tipEditorLink:                          "Lenke (Ctrl+K)",
    tipEditorImage:                         "Bilde",
    tipEditorHorizontalRule:                "Horisontal linje (Ctrl+R)",
    tipEditorAlignLeft:                     "Venstrejuster",
    tipEditorAlignCenter:                   "Midtstill",
    tipEditorAlignRight:                    "Høyrejuster",
    tipEditorTable:                         "Sett inn tabell",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Finn i forhåndsvisning…",
    lblPreviewNoResults:                    "0 resultater",
    tipPreviewFindPrev:                     "Forrige (Skift+Enter)",
    tipPreviewFindNext:                     "Neste (Enter)",
    tipPreviewFindClose:                    "Lukk (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "justering",
    lblImagePropsWidth:                     "bredde",
    lblImagePropsHeight:                    "høyde",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  tr: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "İptal",
    lblStgBackup:                           "Ayarlar",
    msgStgBackupHint:                       "Ayarlarınızı ve listelerinizi yedek olarak saklamak veya başka bir bilgisayara taşımak için tek bir dosyada kaydeder.",
    btnStgBackupExport:                     "Dışa aktar…",
    btnStgBackupImport:                     "İçe aktar…",
    ttlStgBackupAsk:                        "Ayarlar içe aktarılsın mı?",
    msgStgBackupAsk:                        "Mevcut ayarlarınız ve listeleriniz dosyadakilerle değiştirilecektir. Mevcut olanların bir kopyası uygulamanın veri klasöründe saklanır.",
    btnStgBackupCancel:                     "İptal",
    btnStgBackupReplace:                    "Değiştir",
    msgStgBackupImported:                   "Ayarlar içeri aktarıldı.",
    msgStgBackupOtherApp:                   "Bu dosya başka bir uygulama tarafından dışa aktarıldı.",
    msgStgBackupBadFile:                    "Bu dosya okunabilir bir ayar dışa aktarımı değil. Hiçbir şey değiştirilmedi.",
    msgStgBackupFailed:                     "Dosya yazılamadı. Hiçbir şey değiştirilmedi.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Yeni sürüm mevcut:",
    btnUpdateDownload:                      "İndir",
    lblNewsHideForever:                     "Bir daha gösterme",
    btnNewsOpenLink:                        "Daha fazla bilgi edin",
    tipNewsDismiss:                         "Kapat",
    tipNewsShow:                            "Haberler",
    lblStgGeneralNews:                      "yaiol'dan haberleri göster",
    btnNewsClose:                           "Kapat",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Burada görüntülemek/düzenlemek için bir Markdown dosyası açın veya bırakın.",
    empAppDropFile:                         "Markdown dosyasını buraya bırakın",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown Dosyası Aç",
    ttlOsdSaveMd:                           "Markdown Dosyası Kaydet",
    ttlOsdOpenImage:                        "Resim Seç",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Yeni belge",
    tipHdrOpen:                             "Bir Markdown dosyası aç",
    lblHdrNewDoc:                           "Yeni oluştur",
    btnHdrSave:                             "Kaydet",
    tipHdrSave:                             "Kaydet",
    tipHdrSaveAs:                           "Farklı kaydet",
    tipHdrConvertFormat:                    "Başka bir biçime dönüştür",
    lblHdrConvertTo:                        "Dönüştür:",
    lblHdrConvertMarkup:                    "Hafif işaretleme",
    lblHdrConvertEbooks:                    "E-kitaplar",
    lblHdrConvertWordProcessor:             "Kelime işlemci",
    lblHdrConvertPresentation:              "Sunum",
    lblHdrConvertTypesetting:               "Dizgi",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Defter",
    lblHdrConvertOutline:                   "Anahat",
    ttlHdrConvertSave:                      "Dönüştürülen belgeyi kaydet",
    tipHdrPrint:                            "Yazdır",
    tipHdrSaveHtml:                         "HTML olarak kaydet",
    ttlHdrSaveHtml:                         "HTML olarak kaydet",
    tipHdrSavePdf:                          "PDF olarak kaydet",
    ttlHdrSavePdf:                          "PDF olarak kaydet",
    tipHdrZoomOut:                          "Yazı küçült",
    tipHdrZoomIn:                           "Yazı büyüt",
    tipHdrModeSplit:                        "Bölünmüş görünüm",
    tipHdrShowEditor:                       "Editörü göster",
    tipHdrViewRender:                       "Önizlemeyi göster",
    tipHdrToc:                              "İçindekiler",
    tipHdrTocLevel:                         "Seviye {n} ile sınırla",
    tipHdrTocCollapse:                      "Daralt",
    tipHdrTocExpand:                        "Genişlet",
    tipHdrAppearance:                       "Stil ve yazı tipleri",
    lblHdrAppearanceStyle:                  "Stil",
    lblHdrAppearanceFontHeading:            "Başlık",
    lblHdrAppearanceFontBody:               "Gövde",
    lblHdrAppearanceFontCode:               "Kod",
    tipHdrSettings:                         "Ayarlar",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Küçült",
    tipWinMaximize:                         "Ekranı kapla",
    tipWinRestore:                          "Geri yükle",
    tipWinClose:                            "Kapat",

    tipHdrHelp:                             "Yardım",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Ayarlar",
    tipStgBack:                             "Geri",
    tabStgAbout:                            "Hakkında",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Genel",
    lblStgGeneralLang:                      "Dil",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Koyu",
    btnStgGeneralThemeLight:                "Açık",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Sekiz işaretleme dilini okuyan ve 20'den fazla formata dışa aktaran canlı önizlemeli Markdown düzenleyici.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alternatif metin",
    plhDlgLinkText:                         "Metin",
    plhDlgLinkUrlOrPath:                    "URL veya yerel yol",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Görsel ara",
    btnDlgLinkImageModeLinked:              "Bağlantılı",
    btnDlgLinkImageModeEmbedded:            "Gömülü",
    tipDlgLinkImageFolder:                  "Resim, belge klasöründe veya bir alt klasörde olmalıdır.",
    lblDlgLinkRelativePath:                 "Göreceli yol",
    btnDlgLinkInsert:                       "Ekle",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Kaydedilmemiş değişiklikler -",
    btnDlgUnsavedDiscard:                   "Vazgeç",
    cfmDlgUnsavedReload:                    "Yeniden yükle? Değişiklikler kaybolacak",
    btnDlgUnsavedReload:                    "Yeniden yükle",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Kalın (Ctrl+B)",
    tipEditorItalic:                        "İtalik (Ctrl+I)",
    tipEditorStrikethrough:                 "Üstü Çizili (Ctrl+D)",
    tipEditorHeading:                       "Başlık (Ctrl+H)",
    tipEditorBulletList:                    "Madde İşaretli Liste (Ctrl+L)",
    tipEditorNumberedList:                  "Numaralı liste (Ctrl+U)",
    tipEditorBlockquote:                    "Alıntı bloğu (Ctrl+Q)",
    tipEditorInlineCode:                    "Satır içi kod (Ctrl+E)",
    tipEditorCodeBlock:                     "Kod bloğu (Ctrl+M)",
    tipEditorLink:                          "Bağlantı (Ctrl+K)",
    tipEditorImage:                         "Resim",
    tipEditorHorizontalRule:                "Yatay çizgi (Ctrl+R)",
    tipEditorAlignLeft:                     "Sola hizala",
    tipEditorAlignCenter:                   "Ortala",
    tipEditorAlignRight:                    "Sağa hizala",
    tipEditorTable:                         "Tablo ekle",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Önizlemede bul…",
    lblPreviewNoResults:                    "0 sonuç",
    tipPreviewFindPrev:                     "Önceki (Shift+Enter)",
    tipPreviewFindNext:                     "Sonraki (Enter)",
    tipPreviewFindClose:                    "Kapat (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "hizalama",
    lblImagePropsWidth:                     "genişlik",
    lblImagePropsHeight:                    "yükseklik",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  hr: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Odustani",
    lblStgBackup:                           "Postavke",
    msgStgBackupHint:                       "Sprema vaše postavke i liste u jednu datoteku, kako biste je zadržali kao sigurnosnu kopiju ili prenijeli na drugo računalo.",
    btnStgBackupExport:                     "Izvezi…",
    btnStgBackupImport:                     "Uvezi…",
    ttlStgBackupAsk:                        "Uvesti postavke?",
    msgStgBackupAsk:                        "Vaše trenutne postavke i liste bit će zamijenjene onima u datoteci. Kopija trenutnih pohranjena je u mapu s podacima aplikacije.",
    btnStgBackupCancel:                     "Odustani",
    btnStgBackupReplace:                    "Zamijeni",
    msgStgBackupImported:                   "Postavke uvezene.",
    msgStgBackupOtherApp:                   "Ovu je datoteku izvezla druga aplikacija.",
    msgStgBackupBadFile:                    "Ova datoteka nije čitljiv izvoz postavki. Ništa nije promijenjeno.",
    msgStgBackupFailed:                     "Nije moguće zapisati datoteku. Ništa nije promijenjeno.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Nova verzija dostupna:",
    btnUpdateDownload:                      "Preuzmi",
    lblNewsHideForever:                     "Ne prikazuj ponovno",
    btnNewsOpenLink:                        "Saznajte više",
    tipNewsDismiss:                         "Zatvori",
    tipNewsShow:                            "Vijesti",
    lblStgGeneralNews:                      "Prikaži vijesti iz yaiol",
    btnNewsClose:                           "Zatvori",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Otvori ili ispusti Markdown datoteku ovdje za prikaz/uređivanje.",
    empAppDropFile:                         "Ovdje ispustite Markdown datoteku",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Otvori Markdown datoteku",
    ttlOsdSaveMd:                           "Spremi Markdown datoteku",
    ttlOsdOpenImage:                        "Odaberi sliku",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Novi dokument",
    tipHdrOpen:                             "Otvori Markdown datoteku",
    lblHdrNewDoc:                           "Stvori novo",
    btnHdrSave:                             "Spremi",
    tipHdrSave:                             "Spremi",
    tipHdrSaveAs:                           "Spremi kao",
    tipHdrConvertFormat:                    "Pretvori u drugi format",
    lblHdrConvertTo:                        "Pretvori u",
    lblHdrConvertMarkup:                    "Lagano označavanje",
    lblHdrConvertEbooks:                    "E-knjige",
    lblHdrConvertWordProcessor:             "Obrada teksta",
    lblHdrConvertPresentation:              "Prezentacija",
    lblHdrConvertTypesetting:               "Slog",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Bilježnica",
    lblHdrConvertOutline:                   "Obris",
    ttlHdrConvertSave:                      "Spremi pretvoreni dokument",
    tipHdrPrint:                            "Ispis",
    tipHdrSaveHtml:                         "Spremi kao HTML",
    ttlHdrSaveHtml:                         "Spremi kao HTML",
    tipHdrSavePdf:                          "Spremi kao PDF",
    ttlHdrSavePdf:                          "Spremi kao PDF",
    tipHdrZoomOut:                          "Smanji font",
    tipHdrZoomIn:                           "Povećaj font",
    tipHdrModeSplit:                        "Podijeljeni prikaz",
    tipHdrShowEditor:                       "Prikaži uređivač",
    tipHdrViewRender:                       "Prikaži pregled",
    tipHdrToc:                              "Sadržaj",
    tipHdrTocLevel:                         "Ograniči na razinu {n}",
    tipHdrTocCollapse:                      "Sažmi",
    tipHdrTocExpand:                        "Proširi",
    tipHdrAppearance:                       "Stil i fontovi",
    lblHdrAppearanceStyle:                  "Stil",
    lblHdrAppearanceFontHeading:            "Naslov",
    lblHdrAppearanceFontBody:               "Tijelo",
    lblHdrAppearanceFontCode:               "Kod",
    tipHdrSettings:                         "Postavke",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimiziraj",
    tipWinMaximize:                         "Maksimiziraj",
    tipWinRestore:                          "Vrati",
    tipWinClose:                            "Zatvori",

    tipHdrHelp:                             "Pomoć",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Postavke",
    tipStgBack:                             "Natrag",
    tabStgAbout:                            "O programu",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Općenito",
    lblStgGeneralLang:                      "Jezik",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Tamna",
    btnStgGeneralThemeLight:                "Svijetla",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown uređivač s pregledom uživo koji čita osam jezika za označavanje i izvozi u više od 20 formata.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Zamjenski tekst",
    plhDlgLinkText:                         "Tekst",
    plhDlgLinkUrlOrPath:                    "URL ili lokalna putanja",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Potraži sliku",
    btnDlgLinkImageModeLinked:              "Povezano",
    btnDlgLinkImageModeEmbedded:            "Ugrađeno",
    tipDlgLinkImageFolder:                  "Slika mora biti u mapi dokumenta ili podmapi.",
    lblDlgLinkRelativePath:                 "Relativna putanja",
    btnDlgLinkInsert:                       "Umetni",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Nespremljene promjene -",
    btnDlgUnsavedDiscard:                   "Odbaci",
    cfmDlgUnsavedReload:                    "Ponovo učitati? Promjene će biti izgubljene",
    btnDlgUnsavedReload:                    "Učitaj ponovo",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Podebljano (Ctrl+B)",
    tipEditorItalic:                        "Kurziv (Ctrl+I)",
    tipEditorStrikethrough:                 "Prekriženo (Ctrl+D)",
    tipEditorHeading:                       "Naslov (Ctrl+H)",
    tipEditorBulletList:                    "Popis s oznakama (Ctrl+L)",
    tipEditorNumberedList:                  "Numerirani popis (Ctrl+U)",
    tipEditorBlockquote:                    "Blok citat (Ctrl+Q)",
    tipEditorInlineCode:                    "Ugrađeni kod (Ctrl+E)",
    tipEditorCodeBlock:                     "Blok koda (Ctrl+M)",
    tipEditorLink:                          "Poveznica (Ctrl+K)",
    tipEditorImage:                         "Slika",
    tipEditorHorizontalRule:                "Vodoravna crta (Ctrl+R)",
    tipEditorAlignLeft:                     "Poravnaj lijevo",
    tipEditorAlignCenter:                   "Poravnaj centrirano",
    tipEditorAlignRight:                    "Poravnaj desno",
    tipEditorTable:                         "Umetni tablicu",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Pronađi u pregledu…",
    lblPreviewNoResults:                    "0 rezultata",
    tipPreviewFindPrev:                     "Prethodno (Shift+Enter)",
    tipPreviewFindNext:                     "Sljedeće (Enter)",
    tipPreviewFindClose:                    "Zatvori (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "poravnanje",
    lblImagePropsWidth:                     "širina",
    lblImagePropsHeight:                    "visina",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  el: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Ακύρωση",
    lblStgBackup:                           "Ρυθμίσεις",
    msgStgBackupHint:                       "Αποθηκεύει τις ρυθμίσεις και τις λίστες σας σε ένα αρχείο, για φύλαξη ως αντίγραφο ασφαλείας ή μεταφορά σε άλλο υπολογιστή.",
    btnStgBackupExport:                     "Εξαγωγή…",
    btnStgBackupImport:                     "Εισαγωγή…",
    ttlStgBackupAsk:                        "Εισαγωγή ρυθμίσεων;",
    msgStgBackupAsk:                        "Οι τρέχουσες ρυθμίσεις και λίστες σας θα αντικατασταθούν από αυτές στο αρχείο. Ένα αντίγραφο των τρεχουσών διατηρείται στον φάκελο δεδομένων της εφαρμογής.",
    btnStgBackupCancel:                     "Άκυρο",
    btnStgBackupReplace:                    "Αντικατάσταση",
    msgStgBackupImported:                   "Οι ρυθμίσεις εισήχθησαν.",
    msgStgBackupOtherApp:                   "Αυτό το αρχείο εξήχθη από άλλη εφαρμογή.",
    msgStgBackupBadFile:                    "Αυτό το αρχείο δεν είναι έγκυρη εξαγωγή ρυθμίσεων. Δεν άλλαξε τίποτα.",
    msgStgBackupFailed:                     "Δεν ήταν δυνατή η εγγραφή του αρχείου. Δεν άλλαξε τίποτα.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Νέα έκδοση διαθέσιμη:",
    btnUpdateDownload:                      "Λήψη",
    lblNewsHideForever:                     "Να μην εμφανιστεί ξανά",
    btnNewsOpenLink:                        "Μάθετε περισσότερα",
    tipNewsDismiss:                         "Κλείσιμο",
    tipNewsShow:                            "Ειδήσεις",
    lblStgGeneralNews:                      "Εμφάνιση ειδήσεων από το yaiol",
    btnNewsClose:                           "Κλείσιμο",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Ανοίξτε ή αποθέστε ένα αρχείο Markdown εδώ για προβολή/επεξεργασία.",
    empAppDropFile:                         "Αποθέστε ένα αρχείο Markdown εδώ",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Άνοιγμα αρχείου Markdown",
    ttlOsdSaveMd:                           "Αποθήκευση αρχείου Markdown",
    ttlOsdOpenImage:                        "Επιλογή εικόνας",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Νέο έγγραφο",
    tipHdrOpen:                             "Άνοιγμα αρχείου Markdown",
    lblHdrNewDoc:                           "Δημιουργία νέου",
    btnHdrSave:                             "Αποθήκευση",
    tipHdrSave:                             "Αποθήκευση",
    tipHdrSaveAs:                           "Αποθήκευση ως",
    tipHdrConvertFormat:                    "Μετατροπή σε άλλη μορφή",
    lblHdrConvertTo:                        "Μετατροπή σε",
    lblHdrConvertMarkup:                    "Ελαφριά σήμανση",
    lblHdrConvertEbooks:                    "Ηλεκτρονικά βιβλία",
    lblHdrConvertWordProcessor:             "Επεξεργαστής κειμένου",
    lblHdrConvertPresentation:              "Παρουσίαση",
    lblHdrConvertTypesetting:               "Στοιχειοθεσία",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Σημειωματάριο",
    lblHdrConvertOutline:                   "Περίγραμμα",
    ttlHdrConvertSave:                      "Αποθήκευση μετατραπέντος εγγράφου",
    tipHdrPrint:                            "Εκτύπωση",
    tipHdrSaveHtml:                         "Αποθήκευση ως HTML",
    ttlHdrSaveHtml:                         "Αποθήκευση ως HTML",
    tipHdrSavePdf:                          "Αποθήκευση ως PDF",
    ttlHdrSavePdf:                          "Αποθήκευση ως PDF",
    tipHdrZoomOut:                          "Σμίκρυνση κειμένου",
    tipHdrZoomIn:                           "Μεγέθυνση κειμένου",
    tipHdrModeSplit:                        "Διαιρεμένη προβολή",
    tipHdrShowEditor:                       "Εμφάνιση επεξεργαστή",
    tipHdrViewRender:                       "Εμφάνιση προεπισκόπησης",
    tipHdrToc:                              "Πίνακας περιεχομένων",
    tipHdrTocLevel:                         "Περιορισμός στο επίπεδο {n}",
    tipHdrTocCollapse:                      "Σύμπτυξη",
    tipHdrTocExpand:                        "Ανάπτυξη",
    tipHdrAppearance:                       "Στυλ και γραμματοσειρές",
    lblHdrAppearanceStyle:                  "Στυλ",
    lblHdrAppearanceFontHeading:            "Επικεφαλίδα",
    lblHdrAppearanceFontBody:               "Κείμενο",
    lblHdrAppearanceFontCode:               "Κώδικας",
    tipHdrSettings:                         "Ρυθμίσεις",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Ελαχιστοποίηση",
    tipWinMaximize:                         "Μεγιστοποίηση",
    tipWinRestore:                          "Επαναφορά",
    tipWinClose:                            "Κλείσιμο",

    tipHdrHelp:                             "Βοήθεια",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Ρυθμίσεις",
    tipStgBack:                             "Πίσω",
    tabStgAbout:                            "Σχετικά",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Γενικά",
    lblStgGeneralLang:                      "Γλώσσα",
    lblStgGeneralTheme:                     "Θέμα",
    btnStgGeneralThemeDark:                 "Σκοτεινό",
    btnStgGeneralThemeLight:                "Φωτεινό",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Επεξεργαστής Markdown με ζωντανή προεπισκόπηση που διαβάζει οκτώ γλώσσες σήμανσης και εξάγει σε 20+ μορφές.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Εναλλακτικό κείμενο",
    plhDlgLinkText:                         "Κείμενο",
    plhDlgLinkUrlOrPath:                    "URL ή τοπική διαδρομή",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Αναζήτηση εικόνας",
    btnDlgLinkImageModeLinked:              "Συνδεδεμένο",
    btnDlgLinkImageModeEmbedded:            "Ενσωματωμένο",
    tipDlgLinkImageFolder:                  "Η εικόνα πρέπει να βρίσκεται στον φάκελο εγγράφων ή σε έναν υποφάκελο.",
    lblDlgLinkRelativePath:                 "Σχετική διαδρομή",
    btnDlgLinkInsert:                       "Εισαγωγή",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Μη αποθηκευμένες αλλαγές -",
    btnDlgUnsavedDiscard:                   "Απόρριψη",
    cfmDlgUnsavedReload:                    "Επαναφόρτωση; Οι αλλαγές θα χαθούν",
    btnDlgUnsavedReload:                    "Επαναφόρτωση",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Έντονη (Ctrl+B)",
    tipEditorItalic:                        "Πλάγια (Ctrl+I)",
    tipEditorStrikethrough:                 "Διαγραμμισμένο (Ctrl+D)",
    tipEditorHeading:                       "Επικεφαλίδα (Ctrl+H)",
    tipEditorBulletList:                    "Λίστα με κουκκίδες (Ctrl+L)",
    tipEditorNumberedList:                  "Αριθμημένη λίστα (Ctrl+U)",
    tipEditorBlockquote:                    "Παράθεση (Ctrl+Q)",
    tipEditorInlineCode:                    "Ενσωματωμένος κώδικας (Ctrl+E)",
    tipEditorCodeBlock:                     "Μπλοκ κώδικα (Ctrl+M)",
    tipEditorLink:                          "Σύνδεσμος (Ctrl+K)",
    tipEditorImage:                         "Εικόνα",
    tipEditorHorizontalRule:                "Οριζόντια γραμμή (Ctrl+R)",
    tipEditorAlignLeft:                     "Στοίχιση αριστερά",
    tipEditorAlignCenter:                   "Στοίχιση στο κέντρο",
    tipEditorAlignRight:                    "Στοίχιση δεξιά",
    tipEditorTable:                         "Εισαγωγή πίνακα",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Εύρεση στην προεπισκόπηση…",
    lblPreviewNoResults:                    "0 αποτελέσματα",
    tipPreviewFindPrev:                     "Προηγούμενο (Shift+Enter)",
    tipPreviewFindNext:                     "Επόμενο (Enter)",
    tipPreviewFindClose:                    "Κλείσιμο (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "στοίχιση",
    lblImagePropsWidth:                     "πλάτος",
    lblImagePropsHeight:                    "ύψος",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  he: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "ביטול",
    lblStgBackup:                           "הגדרות",
    msgStgBackupHint:                       "שומר את ההגדרות והרשימות שלך בקובץ אחד, לשמירה כגיבוי או להעברה למחשב אחר.",
    btnStgBackupExport:                     "ייצוא…",
    btnStgBackupImport:                     "ייבוא…",
    ttlStgBackupAsk:                        "ייבוא הגדרות?",
    msgStgBackupAsk:                        "ההגדרות והרשימות הנוכחיות שלך יוחלפו באלו שקובץ. עותק של הנוכחיים נשמר בתיקיית הנתונים של האפליקציה.",
    btnStgBackupCancel:                     "ביטול",
    btnStgBackupReplace:                    "החلاف",
    msgStgBackupImported:                   "ההגדרות יובא.",
    msgStgBackupOtherApp:                   "קובץ זה יוצא על ידי יישום אחר.",
    msgStgBackupBadFile:                    "קובץ זה אינו ייצוא הגדרות שניתן לקרוא. דבר לא שונה.",
    msgStgBackupFailed:                     "לא ניתן לכתוב את הקובץ. דבר לא שונה.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "גרסה חדשה זמינה:",
    btnUpdateDownload:                      "הורדה",
    lblNewsHideForever:                     "אל תציג שוב",
    btnNewsOpenLink:                        "למידע נוסף",
    tipNewsDismiss:                         "סגור",
    tipNewsShow:                            "חדשות",
    lblStgGeneralNews:                      "הצג חדשות מ-yaiol",
    btnNewsClose:                           "סגור",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "פתח או שחרר קובץ Markdown כאן כדי להציגו/לערוך אותו.",
    empAppDropFile:                         "גרור קובץ Markdown לכאן",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "פתח קובץ Markdown",
    ttlOsdSaveMd:                           "שמור קובץ Markdown",
    ttlOsdOpenImage:                        "בחר תמונה",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "מסמך חדש",
    tipHdrOpen:                             "פתח קובץ Markdown",
    lblHdrNewDoc:                           "יצירת חדש",
    btnHdrSave:                             "שמור",
    tipHdrSave:                             "שמור",
    tipHdrSaveAs:                           "שמור בשם",
    tipHdrConvertFormat:                    "המר לפורמט אחר",
    lblHdrConvertTo:                        "המר ל",
    lblHdrConvertMarkup:                    "סימון קל",
    lblHdrConvertEbooks:                    "ספרים אלקטרוניים",
    lblHdrConvertWordProcessor:             "מעבד תמלילים",
    lblHdrConvertPresentation:              "מצגת",
    lblHdrConvertTypesetting:               "סידור דפוס",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "מחברת",
    lblHdrConvertOutline:                   "מתווה",
    ttlHdrConvertSave:                      "שמור מסמך מומר",
    tipHdrPrint:                            "הדפס",
    tipHdrSaveHtml:                         "שמור כ-HTML",
    ttlHdrSaveHtml:                         "שמור כ-HTML",
    tipHdrSavePdf:                          "שמור כ-PDF",
    ttlHdrSavePdf:                          "שמור כ-PDF",
    tipHdrZoomOut:                          "הקטן גופן",
    tipHdrZoomIn:                           "הגדל גופן",
    tipHdrModeSplit:                        "תצוגה מפוצלת",
    tipHdrShowEditor:                       "הצג עורך",
    tipHdrViewRender:                       "הצג תצוגה מקדימה",
    tipHdrToc:                              "תוכן עניינים",
    tipHdrTocLevel:                         "הגבל לרמה {n}",
    tipHdrTocCollapse:                      "כווץ",
    tipHdrTocExpand:                        "הרחב",
    tipHdrAppearance:                       "סגנון וגופנים",
    lblHdrAppearanceStyle:                  "סגנון",
    lblHdrAppearanceFontHeading:            "כותרת",
    lblHdrAppearanceFontBody:               "גוף טקסט",
    lblHdrAppearanceFontCode:               "קוד",
    tipHdrSettings:                         "הגדרות",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "מזער",
    tipWinMaximize:                         "הגדל",
    tipWinRestore:                          "שחזר",
    tipWinClose:                            "סגור",

    tipHdrHelp:                             "עזרה",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "הגדרות",
    tipStgBack:                             "חזור",
    tabStgAbout:                            "אודות",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "כללי",
    lblStgGeneralLang:                      "שפה",
    lblStgGeneralTheme:                     "ערכת נושא",
    btnStgGeneralThemeDark:                 "כהה",
    btnStgGeneralThemeLight:                "בהיר",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "עורך Markdown עם תצוגה מקדימה חיה שקורא שמונה שפות סימון ומייצא ל-20+ פורמטים.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "טקסט חלופי",
    plhDlgLinkText:                         "טקסט",
    plhDlgLinkUrlOrPath:                    "כתובת URL או נתיב מקומי",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "חפש תמונה",
    btnDlgLinkImageModeLinked:              "מקושר",
    btnDlgLinkImageModeEmbedded:            "מוטמע",
    tipDlgLinkImageFolder:                  "התמונה חייבת להיות בתיקיית המסמכים או בתיקיית משנה.",
    lblDlgLinkRelativePath:                 "נתיב יחסי",
    btnDlgLinkInsert:                       "הוסף",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "שינויים לא שמורים -",
    btnDlgUnsavedDiscard:                   "בטל",
    cfmDlgUnsavedReload:                    "לטעון מחדש? השינויים יאבדו",
    btnDlgUnsavedReload:                    "טען מחדש",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "מודגש (Ctrl+B)",
    tipEditorItalic:                        "נטוי (Ctrl+I)",
    tipEditorStrikethrough:                 "קו מחיקה (Ctrl+D)",
    tipEditorHeading:                       "כותרת (Ctrl+H)",
    tipEditorBulletList:                    "רשימה עם תבליטים (Ctrl+L)",
    tipEditorNumberedList:                  "רשימה ממוספרת (Ctrl+U)",
    tipEditorBlockquote:                    "ציטוט בלוק (Ctrl+Q)",
    tipEditorInlineCode:                    "קוד מוטבע (Ctrl+E)",
    tipEditorCodeBlock:                     "בלוק קוד (Ctrl+M)",
    tipEditorLink:                          "קישור (Ctrl+K)",
    tipEditorImage:                         "תמונה",
    tipEditorHorizontalRule:                "קו אופקי (Ctrl+R)",
    tipEditorAlignLeft:                     "יישר לשמאל",
    tipEditorAlignCenter:                   "יישר למרכז",
    tipEditorAlignRight:                    "יישר לימין",
    tipEditorTable:                         "הוסף טבלה",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "חפש בתצוגה מקדימה…",
    lblPreviewNoResults:                    "0 תוצאות",
    tipPreviewFindPrev:                     "קודם (Shift+Enter)",
    tipPreviewFindNext:                     "הבא (Enter)",
    tipPreviewFindClose:                    "סגור (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "יישור",
    lblImagePropsWidth:                     "רוחב",
    lblImagePropsHeight:                    "גובה",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  ar: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "إلغاء",
    lblStgBackup:                           "الإعدادات",
    msgStgBackupHint:                       "يحفظ إعداداتك وقوائمك في ملف واحد للاحتفاظ به كنسخة احتياطية أو للانتقال إلى جهاز آخر.",
    btnStgBackupExport:                     "تصدير…",
    btnStgBackupImport:                     "استيراد…",
    ttlStgBackupAsk:                        "استيراد الإعدادات؟",
    msgStgBackupAsk:                        "سيتم استبدال إعداداتك وقوائمك الحالية بالملف الموجود. تم الاحتفاظ بننسخة من الإعدادات الحالية في مجلد بيانات التطبيق.",
    btnStgBackupCancel:                     "إلغاء",
    btnStgBackupReplace:                    "استبدال",
    msgStgBackupImported:                   "تم استيراد الإعدادات.",
    msgStgBackupOtherApp:                   "تم تصدير هذا الملف بواسطة تطبيق آخر.",
    msgStgBackupBadFile:                    "هذا الملف ليس تصديراً للإعدادات يمكن قراءته. لم يتم تغيير شيء.",
    msgStgBackupFailed:                     "تعذر كتابة الملف. لم يتم تغيير شيء.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "إصدار جديد متوفر:",
    btnUpdateDownload:                      "تنزيل",
    lblNewsHideForever:                     "عدم الإظهار مرة أخرى",
    btnNewsOpenLink:                        "تعرّف على المزيد",
    tipNewsDismiss:                         "إغلاق",
    tipNewsShow:                            "الأخبار",
    lblStgGeneralNews:                      "إظهار الأخبار من yaiol",
    btnNewsClose:                           "إغلاق",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "افتح أو أفلت ملف Markdown هنا لعرضه/تحريره.",
    empAppDropFile:                         "أفلت ملف Markdown هنا",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "فتح ملف Markdown",
    ttlOsdSaveMd:                           "حفظ ملف Markdown",
    ttlOsdOpenImage:                        "تحديد صورة",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "مستند جديد",
    tipHdrOpen:                             "فتح ملف Markdown",
    lblHdrNewDoc:                           "إنشاء جديد",
    btnHdrSave:                             "حفظ",
    tipHdrSave:                             "حفظ",
    tipHdrSaveAs:                           "حفظ باسم",
    tipHdrConvertFormat:                    "تحويل إلى تنسيق آخر",
    lblHdrConvertTo:                        "تحويل إلى",
    lblHdrConvertMarkup:                    "ترميز خفيف",
    lblHdrConvertEbooks:                    "كتب إلكترونية",
    lblHdrConvertWordProcessor:             "معالج نصوص",
    lblHdrConvertPresentation:              "عرض تقديمي",
    lblHdrConvertTypesetting:               "تنضيد",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "دفتر ملاحظات",
    lblHdrConvertOutline:                   "مخطط تفصيلي",
    ttlHdrConvertSave:                      "حفظ المستند المحوَّل",
    tipHdrPrint:                            "طباعة",
    tipHdrSaveHtml:                         "حفظ بصيغة HTML",
    ttlHdrSaveHtml:                         "حفظ بصيغة HTML",
    tipHdrSavePdf:                          "حفظ بصيغة PDF",
    ttlHdrSavePdf:                          "حفظ بصيغة PDF",
    tipHdrZoomOut:                          "تصغير الخط",
    tipHdrZoomIn:                           "تكبير الخط",
    tipHdrModeSplit:                        "عرض مقسم",
    tipHdrShowEditor:                       "إظهار المحرر",
    tipHdrViewRender:                       "إظهار المعاينة",
    tipHdrToc:                              "جدول المحتويات",
    tipHdrTocLevel:                         "الحد إلى المستوى {n}",
    tipHdrTocCollapse:                      "طي",
    tipHdrTocExpand:                        "توسيع",
    tipHdrAppearance:                       "النمط والخطوط",
    lblHdrAppearanceStyle:                  "النمط",
    lblHdrAppearanceFontHeading:            "عنوان",
    lblHdrAppearanceFontBody:               "نص أساسي",
    lblHdrAppearanceFontCode:               "رمز",
    tipHdrSettings:                         "الإعدادات",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "تصغير",
    tipWinMaximize:                         "تكبير",
    tipWinRestore:                          "استعادة",
    tipWinClose:                            "إغلاق",

    tipHdrHelp:                             "مساعدة",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "الإعدادات",
    tipStgBack:                             "رجوع",
    tabStgAbout:                            "حول",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "عام",
    lblStgGeneralLang:                      "اللغة",
    lblStgGeneralTheme:                     "السمة",
    btnStgGeneralThemeDark:                 "داكن",
    btnStgGeneralThemeLight:                "فاتح",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "محرر Markdown بمعاينة مباشرة يقرأ ثماني لغات ترميز ويصدر إلى أكثر من 20 تنسيقًا.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "نص بديل",
    plhDlgLinkText:                         "نص",
    plhDlgLinkUrlOrPath:                    "عنوان URL أو مسار محلي",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "استعراض صورة",
    btnDlgLinkImageModeLinked:              "مرتبط",
    btnDlgLinkImageModeEmbedded:            "مضمن",
    tipDlgLinkImageFolder:                  "يجب أن تكون الصورة في مجلد المستند أو مجلد فرعي.",
    lblDlgLinkRelativePath:                 "مسار نسبي",
    btnDlgLinkInsert:                       "إدراج",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "تغييرات غير محفوظة -",
    btnDlgUnsavedDiscard:                   "تجاهل",
    cfmDlgUnsavedReload:                    "إعادة تحميل؟ ستُفقد التغييرات",
    btnDlgUnsavedReload:                    "إعادة تحميل",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "غامق (Ctrl+B)",
    tipEditorItalic:                        "مائل (Ctrl+I)",
    tipEditorStrikethrough:                 "يتوسطه خط (Ctrl+D)",
    tipEditorHeading:                       "عنوان (Ctrl+H)",
    tipEditorBulletList:                    "قائمة نقطية (Ctrl+L)",
    tipEditorNumberedList:                  "قائمة مرقمة (Ctrl+U)",
    tipEditorBlockquote:                    "اقتباس (Ctrl+Q)",
    tipEditorInlineCode:                    "رمز مضمن (Ctrl+E)",
    tipEditorCodeBlock:                     "كتلة رمز (Ctrl+M)",
    tipEditorLink:                          "رابط (Ctrl+K)",
    tipEditorImage:                         "صورة",
    tipEditorHorizontalRule:                "خط أفقي (Ctrl+R)",
    tipEditorAlignLeft:                     "محاذاة لليسار",
    tipEditorAlignCenter:                   "محاذاة للوسط",
    tipEditorAlignRight:                    "محاذاة لليمين",
    tipEditorTable:                         "إدراج جدول",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "البحث في المعاينة…",
    lblPreviewNoResults:                    "0 نتائج",
    tipPreviewFindPrev:                     "السابق (Shift+Enter)",
    tipPreviewFindNext:                     "التالي (Enter)",
    tipPreviewFindClose:                    "إغلاق (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "محاذاة",
    lblImagePropsWidth:                     "عرض",
    lblImagePropsHeight:                    "ارتفاع",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  fa: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "لغو",
    lblStgBackup:                           "تنظیمات",
    msgStgBackupHint:                       "تنظیمات و فهرست‌های شما را در یک فایل ذخیره می‌کند تا به‌عنوان نسخه پشتیبان نگه دارید یا به رایانه دیگری منتقل کنید.",
    btnStgBackupExport:                     "صصدور…",
    btnStgBackupImport:                     "وارد کردن…",
    ttlStgBackupAsk:                        "تنظیمات وارد شوند؟",
    msgStgBackupAsk:                        "تنظیمات و فهرست‌های فعلی شما با موارد موجود در فایل جایگزین می‌شوند. یک نسخه از تنظیمات فعلی در پوشه داده‌های برنامه ذخیره می‌شود.",
    btnStgBackupCancel:                     "لغو",
    btnStgBackupReplace:                    "جایگزین کردن",
    msgStgBackupImported:                   "تنظیمات وارد شد.",
    msgStgBackupOtherApp:                   "این فایل توسط برنامه دیگری صادر شده است.",
    msgStgBackupBadFile:                    "این فایل خروجی تنظیمات قابل خواندنی نیست. چیزی تغییر نکرد.",
    msgStgBackupFailed:                     "نوشتن فایل امکان‌پذیر نبود. چیزی تغییر نکرد.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "نسخه جدید موجود است:",
    btnUpdateDownload:                      "دانلود",
    lblNewsHideForever:                     "دیگر نمایش نده",
    btnNewsOpenLink:                        "بیشتر بدانید",
    tipNewsDismiss:                         "بستن",
    tipNewsShow:                            "اخبار",
    lblStgGeneralNews:                      "نمایش اخبار از yaiol",
    btnNewsClose:                           "بستن",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "یک فایل Markdown را اینجا باز کنید یا رها کنید تا نمایش/ویرایش شود.",
    empAppDropFile:                         "فایل Markdown را اینجا رها کنید",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "باز کردن فایل Markdown",
    ttlOsdSaveMd:                           "ذخیره فایل Markdown",
    ttlOsdOpenImage:                        "انتخاب تصویر",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "سند جدید",
    tipHdrOpen:                             "باز کردن فایل Markdown",
    lblHdrNewDoc:                           "ایجاد جدید",
    btnHdrSave:                             "ذخیره",
    tipHdrSave:                             "ذخیره",
    tipHdrSaveAs:                           "ذخیره با نام",
    tipHdrConvertFormat:                    "تبدیل به فرمت دیگر",
    lblHdrConvertTo:                        "تبدیل به",
    lblHdrConvertMarkup:                    "نشانه‌گذاری سبک",
    lblHdrConvertEbooks:                    "کتاب‌های الکترونیکی",
    lblHdrConvertWordProcessor:             "واژه‌پرداز",
    lblHdrConvertPresentation:              "ارائه",
    lblHdrConvertTypesetting:               "حروف‌چینی",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "دفترچه یادداشت",
    lblHdrConvertOutline:                   "طرح کلی",
    ttlHdrConvertSave:                      "ذخیره سند تبدیل‌شده",
    tipHdrPrint:                            "چاپ",
    tipHdrSaveHtml:                         "ذخیره به عنوان HTML",
    ttlHdrSaveHtml:                         "ذخیره به عنوان HTML",
    tipHdrSavePdf:                          "ذخیره به عنوان PDF",
    ttlHdrSavePdf:                          "ذخیره به عنوان PDF",
    tipHdrZoomOut:                          "کوچک‌تر کردن متن",
    tipHdrZoomIn:                           "بزرگ‌تر کردن متن",
    tipHdrModeSplit:                        "نمای تقسیم‌شده",
    tipHdrShowEditor:                       "نمایش ویرایشگر",
    tipHdrViewRender:                       "نمایش پیش‌نمایش",
    tipHdrToc:                              "فهرست مطالب",
    tipHdrTocLevel:                         "محدود کردن به سطح {n}",
    tipHdrTocCollapse:                      "جمع کردن",
    tipHdrTocExpand:                        "گسترش",
    tipHdrAppearance:                       "سبک و قلم‌ها",
    lblHdrAppearanceStyle:                  "سبک",
    lblHdrAppearanceFontHeading:            "عنوان",
    lblHdrAppearanceFontBody:               "متن اصلی",
    lblHdrAppearanceFontCode:               "کد",
    tipHdrSettings:                         "تنظیمات",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "کوچک‌نمایی",
    tipWinMaximize:                         "بزرگ‌نمایی",
    tipWinRestore:                          "بازیابی",
    tipWinClose:                            "بستن",

    tipHdrHelp:                             "راهنما",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "تنظیمات",
    tipStgBack:                             "بازگشت",
    tabStgAbout:                            "درباره",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "عمومی",
    lblStgGeneralLang:                      "زبان",
    lblStgGeneralTheme:                     "پوسته",
    btnStgGeneralThemeDark:                 "تاریک",
    btnStgGeneralThemeLight:                "روشن",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "ویرایشگر Markdown با پیش‌نمایش زنده که هشت زبان نشانه‌گذاری را می‌خواند و به بیش از ۲۰ فرمت خروجی می‌گیرد.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "متن جایگزین",
    plhDlgLinkText:                         "متن",
    plhDlgLinkUrlOrPath:                    "نشانی اینترنتی یا مسیر محلی",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "جستجوی تصویر",
    btnDlgLinkImageModeLinked:              "مرتبط",
    btnDlgLinkImageModeEmbedded:            "تعبیه شده",
    tipDlgLinkImageFolder:                  "تصویر باید در پوشه سند یا یک زیرپوشه باشد.",
    lblDlgLinkRelativePath:                 "مسیر نسبی",
    btnDlgLinkInsert:                       "درج",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "تغییرات ذخیره‌نشده -",
    btnDlgUnsavedDiscard:                   "رد کردن",
    cfmDlgUnsavedReload:                    "بارگذاری مجدد؟ تغییرات از دست خواهند رفت",
    btnDlgUnsavedReload:                    "بارگذاری مجدد",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "پررنگ (Ctrl+B)",
    tipEditorItalic:                        "کج (Ctrl+I)",
    tipEditorStrikethrough:                 "خط‌خورده (Ctrl+D)",
    tipEditorHeading:                       "عنوان (Ctrl+H)",
    tipEditorBulletList:                    "فهرست گلوله‌ای (Ctrl+L)",
    tipEditorNumberedList:                  "لیست شماره‌دار (Ctrl+U)",
    tipEditorBlockquote:                    "نقل قول بلوکی (Ctrl+Q)",
    tipEditorInlineCode:                    "کد درون‌خطی (Ctrl+E)",
    tipEditorCodeBlock:                     "بلوک کد (Ctrl+M)",
    tipEditorLink:                          "پیوند (Ctrl+K)",
    tipEditorImage:                         "تصویر",
    tipEditorHorizontalRule:                "خط افقی (Ctrl+R)",
    tipEditorAlignLeft:                     "تراز به چپ",
    tipEditorAlignCenter:                   "تراز وسط",
    tipEditorAlignRight:                    "تراز به راست",
    tipEditorTable:                         "درج جدول",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "یافتن در پیش‌نمایش…",
    lblPreviewNoResults:                    "0 نتیجه",
    tipPreviewFindPrev:                     "قبلی (Shift+Enter)",
    tipPreviewFindNext:                     "بعدی (Enter)",
    tipPreviewFindClose:                    "بستن (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "تراز",
    lblImagePropsWidth:                     "عرض",
    lblImagePropsHeight:                    "ارتفاع",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  zh_CN: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "取消",
    lblStgBackup:                           "设置",
    msgStgBackupHint:                       "将你的设置和列表保存到一个文件中，以便用作备份或转移到另一台电脑上。",
    btnStgBackupExport:                     "导出…",
    btnStgBackupImport:                     "导入…",
    ttlStgBackupAsk:                        "导入设置？",
    msgStgBackupAsk:                        "当前的设置和列表将被文件中的内容替换。当前设置的副本将保留在应用的数据文件夹中。",
    btnStgBackupCancel:                     "取消",
    btnStgBackupReplace:                    "替换",
    msgStgBackupImported:                   "设置已导入。",
    msgStgBackupOtherApp:                   "此文件由另一个应用导出。",
    msgStgBackupBadFile:                    "此文件不是可读取的设置导出文件。未做任何更改。",
    msgStgBackupFailed:                     "无法写入文件。未做任何更改。",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "新版本可用:",
    btnUpdateDownload:                      "下载",
    lblNewsHideForever:                     "不再显示",
    btnNewsOpenLink:                        "了解更多",
    tipNewsDismiss:                         "关闭",
    tipNewsShow:                            "新闻",
    lblStgGeneralNews:                      "显示来自 yaiol 的新闻",
    btnNewsClose:                           "关闭",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "在此打开或拖放 Markdown 文件以查看/编辑。",
    empAppDropFile:                         "将 Markdown 文件拖放到此处",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "打开 Markdown 文件",
    ttlOsdSaveMd:                           "保存 Markdown 文件",
    ttlOsdOpenImage:                        "选择图片",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "新建文档",
    tipHdrOpen:                             "打开 Markdown 文件",
    lblHdrNewDoc:                           "新建",
    btnHdrSave:                             "保存",
    tipHdrSave:                             "保存",
    tipHdrSaveAs:                           "另存为",
    tipHdrConvertFormat:                    "转换为其他格式",
    lblHdrConvertTo:                        "转换为",
    lblHdrConvertMarkup:                    "轻量级标记",
    lblHdrConvertEbooks:                    "电子书",
    lblHdrConvertWordProcessor:             "文字处理",
    lblHdrConvertPresentation:              "演示文稿",
    lblHdrConvertTypesetting:               "排版",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "笔记本",
    lblHdrConvertOutline:                   "大纲",
    ttlHdrConvertSave:                      "保存已转换文档",
    tipHdrPrint:                            "打印",
    tipHdrSaveHtml:                         "保存为 HTML",
    ttlHdrSaveHtml:                         "保存为 HTML",
    tipHdrSavePdf:                          "保存为 PDF",
    ttlHdrSavePdf:                          "保存为 PDF",
    tipHdrZoomOut:                          "缩小字体",
    tipHdrZoomIn:                           "放大字体",
    tipHdrModeSplit:                        "分屏视图",
    tipHdrShowEditor:                       "显示编辑器",
    tipHdrViewRender:                       "显示预览",
    tipHdrToc:                              "目录",
    tipHdrTocLevel:                         "限制到级别 {n}",
    tipHdrTocCollapse:                      "折叠",
    tipHdrTocExpand:                        "展开",
    tipHdrAppearance:                       "样式和字体",
    lblHdrAppearanceStyle:                  "样式",
    lblHdrAppearanceFontHeading:            "标题",
    lblHdrAppearanceFontBody:               "正文",
    lblHdrAppearanceFontCode:               "代码",
    tipHdrSettings:                         "设置",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "最小化",
    tipWinMaximize:                         "最大化",
    tipWinRestore:                          "还原",
    tipWinClose:                            "关闭",

    tipHdrHelp:                             "帮助",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "设置",
    tipStgBack:                             "返回",
    tabStgAbout:                            "关于",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "常规",
    lblStgGeneralLang:                      "语言",
    lblStgGeneralTheme:                     "主题",
    btnStgGeneralThemeDark:                 "深色",
    btnStgGeneralThemeLight:                "浅色",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown 编辑器，支持实时预览，可读取八种标记语言并导出为 20 多种格式。",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "替代文本",
    plhDlgLinkText:                         "文本",
    plhDlgLinkUrlOrPath:                    "URL 或本地路径",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "浏览图片",
    btnDlgLinkImageModeLinked:              "链接",
    btnDlgLinkImageModeEmbedded:            "嵌入",
    tipDlgLinkImageFolder:                  "图片必须位于文档文件夹或其子文件夹中。",
    lblDlgLinkRelativePath:                 "相对路径",
    btnDlgLinkInsert:                       "插入",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "未保存的更改 -",
    btnDlgUnsavedDiscard:                   "放弃",
    cfmDlgUnsavedReload:                    "重新加载？更改将丢失",
    btnDlgUnsavedReload:                    "重新加载",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "加粗 (Ctrl+B)",
    tipEditorItalic:                        "斜体 (Ctrl+I)",
    tipEditorStrikethrough:                 "删除线 (Ctrl+D)",
    tipEditorHeading:                       "标题 (Ctrl+H)",
    tipEditorBulletList:                    "无序列表 (Ctrl+L)",
    tipEditorNumberedList:                  "编号列表 (Ctrl+U)",
    tipEditorBlockquote:                    "块引用 (Ctrl+Q)",
    tipEditorInlineCode:                    "行内代码 (Ctrl+E)",
    tipEditorCodeBlock:                     "代码块 (Ctrl+M)",
    tipEditorLink:                          "链接 (Ctrl+K)",
    tipEditorImage:                         "图片",
    tipEditorHorizontalRule:                "水平线 (Ctrl+R)",
    tipEditorAlignLeft:                     "左对齐",
    tipEditorAlignCenter:                   "居中对齐",
    tipEditorAlignRight:                    "右对齐",
    tipEditorTable:                         "插入表格",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "在预览中查找…",
    lblPreviewNoResults:                    "0 个结果",
    tipPreviewFindPrev:                     "上一个 (Shift+Enter)",
    tipPreviewFindNext:                     "下一个 (Enter)",
    tipPreviewFindClose:                    "关闭 (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "对齐",
    lblImagePropsWidth:                     "宽度",
    lblImagePropsHeight:                    "高度",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  zh_TW: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "取消",
    lblStgBackup:                           "設定",
    msgStgBackupHint:                       "將您的設定與清單儲存至單一檔案中，以便作為備份保留或移至另一部電腦。",
    btnStgBackupExport:                     "匯出…",
    btnStgBackupImport:                     "匯入…",
    ttlStgBackupAsk:                        "要匯入設定嗎？",
    msgStgBackupAsk:                        "您目前的設定和清單將被檔案中的內容取代。目前設定的副本將保留在應用程式的資料資料夾中。",
    btnStgBackupCancel:                     "取消",
    btnStgBackupReplace:                    "取代",
    msgStgBackupImported:                   "設定已匯入。",
    msgStgBackupOtherApp:                   "此檔案由其他應用程式匯出。",
    msgStgBackupBadFile:                    "此檔案不是可讀取的設定匯出檔。未做任何變更。",
    msgStgBackupFailed:                     "無法寫入檔案。未做任何變更。",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "新版本可用:",
    btnUpdateDownload:                      "下載",
    lblNewsHideForever:                     "不再顯示",
    btnNewsOpenLink:                        "了解更多",
    tipNewsDismiss:                         "關閉",
    tipNewsShow:                            "新聞",
    lblStgGeneralNews:                      "顯示來自 yaiol 的新聞",
    btnNewsClose:                           "關閉",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "在此開啟或拖放 Markdown 檔案以檢視/編輯。",
    empAppDropFile:                         "將 Markdown 檔案拖放到此處",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "開啟 Markdown 檔案",
    ttlOsdSaveMd:                           "儲存 Markdown 檔案",
    ttlOsdOpenImage:                        "選擇圖片",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "新增文件",
    tipHdrOpen:                             "開啟 Markdown 檔案",
    lblHdrNewDoc:                           "建立新",
    btnHdrSave:                             "儲存",
    tipHdrSave:                             "儲存",
    tipHdrSaveAs:                           "另存新檔",
    tipHdrConvertFormat:                    "轉換為其他格式",
    lblHdrConvertTo:                        "轉換為",
    lblHdrConvertMarkup:                    "輕量標記",
    lblHdrConvertEbooks:                    "電子書",
    lblHdrConvertWordProcessor:             "文書處理",
    lblHdrConvertPresentation:              "簡報",
    lblHdrConvertTypesetting:               "排版",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "筆記本",
    lblHdrConvertOutline:                   "大綱",
    ttlHdrConvertSave:                      "儲存已轉換文件",
    tipHdrPrint:                            "列印",
    tipHdrSaveHtml:                         "儲存為 HTML",
    ttlHdrSaveHtml:                         "儲存為 HTML",
    tipHdrSavePdf:                          "儲存為 PDF",
    ttlHdrSavePdf:                          "儲存為 PDF",
    tipHdrZoomOut:                          "縮小字體",
    tipHdrZoomIn:                           "放大字體",
    tipHdrModeSplit:                        "分割畫面",
    tipHdrShowEditor:                       "顯示編輯器",
    tipHdrViewRender:                       "顯示預覽",
    tipHdrToc:                              "目錄",
    tipHdrTocLevel:                         "限制為級別 {n}",
    tipHdrTocCollapse:                      "收合",
    tipHdrTocExpand:                        "展開",
    tipHdrAppearance:                       "樣式與字型",
    lblHdrAppearanceStyle:                  "樣式",
    lblHdrAppearanceFontHeading:            "標題",
    lblHdrAppearanceFontBody:               "內文",
    lblHdrAppearanceFontCode:               "程式碼",
    tipHdrSettings:                         "設定",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "最小化",
    tipWinMaximize:                         "最大化",
    tipWinRestore:                          "還原",
    tipWinClose:                            "關閉",

    tipHdrHelp:                             "說明",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "設定",
    tipStgBack:                             "返回",
    tabStgAbout:                            "關於",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "一般",
    lblStgGeneralLang:                      "語言",
    lblStgGeneralTheme:                     "主題",
    btnStgGeneralThemeDark:                 "深色",
    btnStgGeneralThemeLight:                "淺色",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown 編輯器，支援即時預覽，可讀取八種標記語言並匯出為 20 多種格式。",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "替代文字",
    plhDlgLinkText:                         "文字",
    plhDlgLinkUrlOrPath:                    "URL 或本機路徑",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "瀏覽圖片",
    btnDlgLinkImageModeLinked:              "連結",
    btnDlgLinkImageModeEmbedded:            "嵌入",
    tipDlgLinkImageFolder:                  "圖片必須位於文件資料夾或其子資料夾中。",
    lblDlgLinkRelativePath:                 "相對路徑",
    btnDlgLinkInsert:                       "插入",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "未儲存的變更 -",
    btnDlgUnsavedDiscard:                   "放棄",
    cfmDlgUnsavedReload:                    "重新載入？變更將遺失",
    btnDlgUnsavedReload:                    "重新載入",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "粗體 (Ctrl+B)",
    tipEditorItalic:                        "斜體 (Ctrl+I)",
    tipEditorStrikethrough:                 "刪除線 (Ctrl+D)",
    tipEditorHeading:                       "標題 (Ctrl+H)",
    tipEditorBulletList:                    "項目符號清單 (Ctrl+L)",
    tipEditorNumberedList:                  "編號清單 (Ctrl+U)",
    tipEditorBlockquote:                    "引言區塊 (Ctrl+Q)",
    tipEditorInlineCode:                    "行內程式碼 (Ctrl+E)",
    tipEditorCodeBlock:                     "程式碼區塊 (Ctrl+M)",
    tipEditorLink:                          "連結 (Ctrl+K)",
    tipEditorImage:                         "圖片",
    tipEditorHorizontalRule:                "水平線 (Ctrl+R)",
    tipEditorAlignLeft:                     "靠左對齊",
    tipEditorAlignCenter:                   "置中對齊",
    tipEditorAlignRight:                    "靠右對齊",
    tipEditorTable:                         "插入表格",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "在預覽中尋找…",
    lblPreviewNoResults:                    "0 個結果",
    tipPreviewFindPrev:                     "上一個 (Shift+Enter)",
    tipPreviewFindNext:                     "下一個 (Enter)",
    tipPreviewFindClose:                    "關閉 (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "對齊",
    lblImagePropsWidth:                     "寬度",
    lblImagePropsHeight:                    "高度",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "套用",
    tipImagePropsClear:                     "清除",
    btnImagePropsRemoveStyle:               "移除樣式區塊",

  },

  ja: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "キャンセル",
    lblStgBackup:                           "設定",
    msgStgBackupHint:                       "設定とリストを1つのファイルに保存し、バックアップとして保管したり別のパソコンに移行したりできます。",
    btnStgBackupExport:                     "エクスポート…",
    btnStgBackupImport:                     "インポート…",
    ttlStgBackupAsk:                        "設定をインポートしますか？",
    msgStgBackupAsk:                        "現在の設定とリストはファイル内のものに置き換えられます。現在の設定のコピーはアプリのデータフォルダに保存されます。",
    btnStgBackupCancel:                     "キャンセル",
    btnStgBackupReplace:                    "置き換え",
    msgStgBackupImported:                   "設定をインポートしました。",
    msgStgBackupOtherApp:                   "このファイルは別のアプリによってエクスポートされました。",
    msgStgBackupBadFile:                    "このファイルは読み込み可能な設定のエクスポートではありません。何も変更されませんでした。",
    msgStgBackupFailed:                     "ファイルを書き込めませんでした。何も変更されませんでした。",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "新しいバージョンが利用可能です:",
    btnUpdateDownload:                      "ダウンロード",
    lblNewsHideForever:                     "今後表示しない",
    btnNewsOpenLink:                        "詳細を見る",
    tipNewsDismiss:                         "閉じる",
    tipNewsShow:                            "ニュース",
    lblStgGeneralNews:                      "yaiol からのニュースを表示",
    btnNewsClose:                           "閉じる",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Markdown ファイルをここで開くかドロップして表示/編集します。",
    empAppDropFile:                         "Markdown ファイルをここにドロップ",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown ファイルを開く",
    ttlOsdSaveMd:                           "Markdown ファイルを保存",
    ttlOsdOpenImage:                        "画像を選択",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "新規ドキュメント",
    tipHdrOpen:                             "Markdown ファイルを開く",
    lblHdrNewDoc:                           "新規作成",
    btnHdrSave:                             "保存",
    tipHdrSave:                             "保存",
    tipHdrSaveAs:                           "名前を付けて保存",
    tipHdrConvertFormat:                    "別の形式に変換",
    lblHdrConvertTo:                        "変換先",
    lblHdrConvertMarkup:                    "軽量マークアップ",
    lblHdrConvertEbooks:                    "電子書籍",
    lblHdrConvertWordProcessor:             "ワープロ",
    lblHdrConvertPresentation:              "プレゼンテーション",
    lblHdrConvertTypesetting:               "組版",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "ノートブック",
    lblHdrConvertOutline:                   "アウトライン",
    ttlHdrConvertSave:                      "変換済みドキュメントを保存",
    tipHdrPrint:                            "印刷",
    tipHdrSaveHtml:                         "HTMLとして保存",
    ttlHdrSaveHtml:                         "HTMLとして保存",
    tipHdrSavePdf:                          "PDFとして保存",
    ttlHdrSavePdf:                          "PDFとして保存",
    tipHdrZoomOut:                          "文字を小さく",
    tipHdrZoomIn:                           "文字を大きく",
    tipHdrModeSplit:                        "分割ビュー",
    tipHdrShowEditor:                       "エディタを表示",
    tipHdrViewRender:                       "プレビューを表示",
    tipHdrToc:                              "目次",
    tipHdrTocLevel:                         "レベル {n} に制限",
    tipHdrTocCollapse:                      "折りたたむ",
    tipHdrTocExpand:                        "展開",
    tipHdrAppearance:                       "スタイルとフォント",
    lblHdrAppearanceStyle:                  "スタイル",
    lblHdrAppearanceFontHeading:            "見出し",
    lblHdrAppearanceFontBody:               "本文",
    lblHdrAppearanceFontCode:               "コード",
    tipHdrSettings:                         "設定",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "最小化",
    tipWinMaximize:                         "最大化",
    tipWinRestore:                          "元に戻す",
    tipWinClose:                            "閉じる",

    tipHdrHelp:                             "ヘルプ",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "設定",
    tipStgBack:                             "戻る",
    tabStgAbout:                            "概要",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "一般",
    lblStgGeneralLang:                      "言語",
    lblStgGeneralTheme:                     "テーマ",
    btnStgGeneralThemeDark:                 "ダーク",
    btnStgGeneralThemeLight:                "ライト",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "8つのマークアップ言語を読み込み、20以上の形式にエクスポートできるライブプレビュー付きMarkdownエディター。",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "代替テキスト",
    plhDlgLinkText:                         "テキスト",
    plhDlgLinkUrlOrPath:                    "URL またはローカルパス",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "画像を参照",
    btnDlgLinkImageModeLinked:              "リンク済み",
    btnDlgLinkImageModeEmbedded:            "埋め込み",
    tipDlgLinkImageFolder:                  "画像はドキュメントフォルダーまたはサブフォルダー内にある必要があります。",
    lblDlgLinkRelativePath:                 "相対パス",
    btnDlgLinkInsert:                       "挿入",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "未保存の変更 -",
    btnDlgUnsavedDiscard:                   "破棄",
    cfmDlgUnsavedReload:                    "再読み込み？変更は失われます",
    btnDlgUnsavedReload:                    "再読み込み",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "太字 (Ctrl+B)",
    tipEditorItalic:                        "斜体 (Ctrl+I)",
    tipEditorStrikethrough:                 "取り消し線 (Ctrl+D)",
    tipEditorHeading:                       "見出し (Ctrl+H)",
    tipEditorBulletList:                    "箇条書き (Ctrl+L)",
    tipEditorNumberedList:                  "番号付きリスト (Ctrl+U)",
    tipEditorBlockquote:                    "引用ブロック (Ctrl+Q)",
    tipEditorInlineCode:                    "インラインコード (Ctrl+E)",
    tipEditorCodeBlock:                     "コードブロック (Ctrl+M)",
    tipEditorLink:                          "リンク (Ctrl+K)",
    tipEditorImage:                         "画像",
    tipEditorHorizontalRule:                "水平線 (Ctrl+R)",
    tipEditorAlignLeft:                     "左揃え",
    tipEditorAlignCenter:                   "中央揃え",
    tipEditorAlignRight:                    "右揃え",
    tipEditorTable:                         "テーブルを挿入",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "プレビューで検索…",
    lblPreviewNoResults:                    "0 件の結果",
    tipPreviewFindPrev:                     "前へ (Shift+Enter)",
    tipPreviewFindNext:                     "次へ (Enter)",
    tipPreviewFindClose:                    "閉じる (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "配置",
    lblImagePropsWidth:                     "幅",
    lblImagePropsHeight:                    "高さ",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  ko: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "취소",
    lblStgBackup:                           "설정",
    msgStgBackupHint:                       "설정과 목록을 하나의 파일로 저장하여 백업용으로 보관하거나 다른 컴퓨터로 옮길 수 있습니다.",
    btnStgBackupExport:                     "내보내기…",
    btnStgBackupImport:                     "가져오기…",
    ttlStgBackupAsk:                        "설정을 가져오시겠습니까?",
    msgStgBackupAsk:                        "현재 설정과 목록이 파일에 있는 항목으로 바뀝니다. 현재 설정의 사본은 앱 데이터 폴더에 보관됩니다.",
    btnStgBackupCancel:                     "취소",
    btnStgBackupReplace:                    "바꾸기",
    msgStgBackupImported:                   "설정을 가져왔습니다.",
    msgStgBackupOtherApp:                   "이 파일은 다른 앱에서 내보낸 파일입니다.",
    msgStgBackupBadFile:                    "이 파일은 읽을 수 있는 설정 내보내기가 아닙니다. 변경된 내용이 없습니다.",
    msgStgBackupFailed:                     "파일을 쓸 수 없습니다. 변경된 내용이 없습니다.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "새 버전 사용 가능:",
    btnUpdateDownload:                      "다운로드",
    lblNewsHideForever:                     "다시 표시 안 함",
    btnNewsOpenLink:                        "자세히 알아보기",
    tipNewsDismiss:                         "닫기",
    tipNewsShow:                            "뉴스",
    lblStgGeneralNews:                      "yaiol 뉴스 표시",
    btnNewsClose:                           "닫기",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Markdown 파일을 여기서 열거나 드롭하여 보기/편집하세요.",
    empAppDropFile:                         "여기에 Markdown 파일을 놓으세요",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown 파일 열기",
    ttlOsdSaveMd:                           "Markdown 파일 저장",
    ttlOsdOpenImage:                        "이미지 선택",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "새 문서",
    tipHdrOpen:                             "Markdown 파일 열기",
    lblHdrNewDoc:                           "새로 만들기",
    btnHdrSave:                             "저장",
    tipHdrSave:                             "저장",
    tipHdrSaveAs:                           "다른 이름으로 저장",
    tipHdrConvertFormat:                    "다른 형식으로 변환",
    lblHdrConvertTo:                        "변환:",
    lblHdrConvertMarkup:                    "경량 마크업",
    lblHdrConvertEbooks:                    "전자책",
    lblHdrConvertWordProcessor:             "워드 프로세서",
    lblHdrConvertPresentation:              "프레젠테이션",
    lblHdrConvertTypesetting:               "조판",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "노트북",
    lblHdrConvertOutline:                   "개요",
    ttlHdrConvertSave:                      "변환된 문서 저장",
    tipHdrPrint:                            "인쇄",
    tipHdrSaveHtml:                         "HTML로 저장",
    ttlHdrSaveHtml:                         "HTML로 저장",
    tipHdrSavePdf:                          "PDF로 저장",
    ttlHdrSavePdf:                          "PDF로 저장",
    tipHdrZoomOut:                          "글자 작게",
    tipHdrZoomIn:                           "글자 크게",
    tipHdrModeSplit:                        "분할 보기",
    tipHdrShowEditor:                       "편집기 표시",
    tipHdrViewRender:                       "미리보기 표시",
    tipHdrToc:                              "목차",
    tipHdrTocLevel:                         "레벨 {n}으로 제한",
    tipHdrTocCollapse:                      "접기",
    tipHdrTocExpand:                        "펼치기",
    tipHdrAppearance:                       "스타일 및 글꼴",
    lblHdrAppearanceStyle:                  "스타일",
    lblHdrAppearanceFontHeading:            "제목",
    lblHdrAppearanceFontBody:               "본문",
    lblHdrAppearanceFontCode:               "코드",
    tipHdrSettings:                         "설정",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "최소화",
    tipWinMaximize:                         "최대화",
    tipWinRestore:                          "이전 크기로",
    tipWinClose:                            "닫기",

    tipHdrHelp:                             "도움말",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "설정",
    tipStgBack:                             "뒤로",
    tabStgAbout:                            "정보",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "일반",
    lblStgGeneralLang:                      "언어",
    lblStgGeneralTheme:                     "테마",
    btnStgGeneralThemeDark:                 "어둡게",
    btnStgGeneralThemeLight:                "밝게",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "실시간 미리보기를 제공하며 8가지 마크업 언어를 읽고 20가지 이상의 형식으로 내보낼 수 있는 Markdown 편집기.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "대체 텍스트",
    plhDlgLinkText:                         "텍스트",
    plhDlgLinkUrlOrPath:                    "URL 또는 로컬 경로",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "이미지 찾아보기",
    btnDlgLinkImageModeLinked:              "연결됨",
    btnDlgLinkImageModeEmbedded:            "포함됨",
    tipDlgLinkImageFolder:                  "이미지는 문서 폴더 또는 하위 폴더에 있어야 합니다.",
    lblDlgLinkRelativePath:                 "상대 경로",
    btnDlgLinkInsert:                       "삽입",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "저장되지 않은 변경 사항 -",
    btnDlgUnsavedDiscard:                   "삭제",
    cfmDlgUnsavedReload:                    "다시 로드? 변경 사항이 손실됩니다",
    btnDlgUnsavedReload:                    "다시 로드",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "굵게 (Ctrl+B)",
    tipEditorItalic:                        "기울임꼴 (Ctrl+I)",
    tipEditorStrikethrough:                 "취소선 (Ctrl+D)",
    tipEditorHeading:                       "제목 (Ctrl+H)",
    tipEditorBulletList:                    "글머리 기호 목록 (Ctrl+L)",
    tipEditorNumberedList:                  "번호 매기기 목록 (Ctrl+U)",
    tipEditorBlockquote:                    "인용 블록 (Ctrl+Q)",
    tipEditorInlineCode:                    "인라인 코드 (Ctrl+E)",
    tipEditorCodeBlock:                     "코드 블록 (Ctrl+M)",
    tipEditorLink:                          "링크 (Ctrl+K)",
    tipEditorImage:                         "이미지",
    tipEditorHorizontalRule:                "가로선 (Ctrl+R)",
    tipEditorAlignLeft:                     "왼쪽 정렬",
    tipEditorAlignCenter:                   "가운데 정렬",
    tipEditorAlignRight:                    "오른쪽 정렬",
    tipEditorTable:                         "표 삽입",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "미리 보기에서 찾기…",
    lblPreviewNoResults:                    "0개 결과",
    tipPreviewFindPrev:                     "이전 (Shift+Enter)",
    tipPreviewFindNext:                     "다음 (Enter)",
    tipPreviewFindClose:                    "닫기 (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "정렬",
    lblImagePropsWidth:                     "너비",
    lblImagePropsHeight:                    "높이",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  vi: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Hủy",
    lblStgBackup:                           "Cài đặt",
    msgStgBackupHint:                       "Lưu cài đặt và danh sách của bạn vào một tệp duy nhất, để giữ làm bản sao lưu hoặc chuyển sang máy tính khác.",
    btnStgBackupExport:                     "Xuất…",
    btnStgBackupImport:                     "Nhập…",
    ttlStgBackupAsk:                        "Nhập cài đặt?",
    msgStgBackupAsk:                        "Cài đặt và danh sách hiện tại của bạn sẽ được thay thế bằng dữ liệu trong tệp. Một bản sao của dữ liệu hiện tại sẽ được lưu trong thư mục dữ liệu của ứng dụng.",
    btnStgBackupCancel:                     "Hủy",
    btnStgBackupReplace:                    "Thay thế",
    msgStgBackupImported:                   "Đã nhập cài đặt.",
    msgStgBackupOtherApp:                   "Tệp này đã được xuất bởi một ứng dụng khác.",
    msgStgBackupBadFile:                    "Tệp này không phải là bản xuất cài đặt có thể đọc được. Không có gì thay đổi.",
    msgStgBackupFailed:                     "Không thể ghi tệp. Không có gì thay đổi.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Phiên bản mới có sẵn:",
    btnUpdateDownload:                      "Tải xuống",
    lblNewsHideForever:                     "Không hiển thị lại",
    btnNewsOpenLink:                        "Tìm hiểu thêm",
    tipNewsDismiss:                         "Đóng",
    tipNewsShow:                            "Tin tức",
    lblStgGeneralNews:                      "Hiển thị tin tức từ yaiol",
    btnNewsClose:                           "Đóng",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Mở hoặc thả tệp Markdown vào đây để xem/chỉnh sửa.",
    empAppDropFile:                         "Thả tệp Markdown vào đây",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Mở tệp Markdown",
    ttlOsdSaveMd:                           "Lưu tệp Markdown",
    ttlOsdOpenImage:                        "Chọn ảnh",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Tài liệu mới",
    tipHdrOpen:                             "Mở tệp Markdown",
    lblHdrNewDoc:                           "Tạo mới",
    btnHdrSave:                             "Lưu",
    tipHdrSave:                             "Lưu",
    tipHdrSaveAs:                           "Lưu dưới dạng",
    tipHdrConvertFormat:                    "Chuyển đổi sang định dạng khác",
    lblHdrConvertTo:                        "Chuyển đổi sang",
    lblHdrConvertMarkup:                    "Đánh dấu nhẹ",
    lblHdrConvertEbooks:                    "Sách điện tử",
    lblHdrConvertWordProcessor:             "Trình xử lý văn bản",
    lblHdrConvertPresentation:              "Trình chiếu",
    lblHdrConvertTypesetting:               "Dàn trang",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Sổ tay",
    lblHdrConvertOutline:                   "Dàn ý",
    ttlHdrConvertSave:                      "Lưu tài liệu đã chuyển đổi",
    tipHdrPrint:                            "In",
    tipHdrSaveHtml:                         "Lưu dưới dạng HTML",
    ttlHdrSaveHtml:                         "Lưu dưới dạng HTML",
    tipHdrSavePdf:                          "Lưu dưới dạng PDF",
    ttlHdrSavePdf:                          "Lưu dưới dạng PDF",
    tipHdrZoomOut:                          "Thu nhỏ chữ",
    tipHdrZoomIn:                           "Phóng to chữ",
    tipHdrModeSplit:                        "Chế độ xem chia đôi",
    tipHdrShowEditor:                       "Hiện trình soạn thảo",
    tipHdrViewRender:                       "Hiện bản xem trước",
    tipHdrToc:                              "Mục lục",
    tipHdrTocLevel:                         "Giới hạn ở cấp {n}",
    tipHdrTocCollapse:                      "Thu gọn",
    tipHdrTocExpand:                        "Mở rộng",
    tipHdrAppearance:                       "Kiểu và phông chữ",
    lblHdrAppearanceStyle:                  "Kiểu",
    lblHdrAppearanceFontHeading:            "Tiêu đề",
    lblHdrAppearanceFontBody:               "Nội dung",
    lblHdrAppearanceFontCode:               "Mã",
    tipHdrSettings:                         "Cài đặt",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Thu nhỏ",
    tipWinMaximize:                         "Phóng to",
    tipWinRestore:                          "Khôi phục",
    tipWinClose:                            "Đóng",

    tipHdrHelp:                             "Trợ giúp",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Cài đặt",
    tipStgBack:                             "Quay lại",
    tabStgAbout:                            "Giới thiệu",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Chung",
    lblStgGeneralLang:                      "Ngôn ngữ",
    lblStgGeneralTheme:                     "Giao diện",
    btnStgGeneralThemeDark:                 "Tối",
    btnStgGeneralThemeLight:                "Sáng",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Trình chỉnh sửa Markdown với tính năng xem trước trực tiếp, đọc tám ngôn ngữ đánh dấu và xuất ra hơn 20 định dạng.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Văn bản thay thế",
    plhDlgLinkText:                         "Văn bản",
    plhDlgLinkUrlOrPath:                    "URL hoặc đường dẫn cục bộ",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Tìm hình ảnh",
    btnDlgLinkImageModeLinked:              "Đã liên kết",
    btnDlgLinkImageModeEmbedded:            "Đã nhúng",
    tipDlgLinkImageFolder:                  "Hình ảnh phải nằm trong thư mục tài liệu hoặc thư mục con.",
    lblDlgLinkRelativePath:                 "Đường dẫn tương đối",
    btnDlgLinkInsert:                       "Chèn",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Thay đổi chưa lưu -",
    btnDlgUnsavedDiscard:                   "Bỏ qua",
    cfmDlgUnsavedReload:                    "Tải lại? Các thay đổi sẽ bị mất",
    btnDlgUnsavedReload:                    "Tải lại",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "In đậm (Ctrl+B)",
    tipEditorItalic:                        "In nghiêng (Ctrl+I)",
    tipEditorStrikethrough:                 "Gạch ngang (Ctrl+D)",
    tipEditorHeading:                       "Tiêu đề (Ctrl+H)",
    tipEditorBulletList:                    "Danh sách dấu đầu dòng (Ctrl+L)",
    tipEditorNumberedList:                  "Danh sách có số thứ tự (Ctrl+U)",
    tipEditorBlockquote:                    "Trích dẫn khối (Ctrl+Q)",
    tipEditorInlineCode:                    "Mã nội tuyến (Ctrl+E)",
    tipEditorCodeBlock:                     "Khối mã (Ctrl+M)",
    tipEditorLink:                          "Liên kết (Ctrl+K)",
    tipEditorImage:                         "Hình ảnh",
    tipEditorHorizontalRule:                "Đường kẻ ngang (Ctrl+R)",
    tipEditorAlignLeft:                     "Căn trái",
    tipEditorAlignCenter:                   "Căn giữa",
    tipEditorAlignRight:                    "Căn phải",
    tipEditorTable:                         "Chèn bảng",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Tìm trong bản xem trước…",
    lblPreviewNoResults:                    "0 kết quả",
    tipPreviewFindPrev:                     "Trước (Shift+Enter)",
    tipPreviewFindNext:                     "Tiếp theo (Enter)",
    tipPreviewFindClose:                    "Đóng (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "căn chỉnh",
    lblImagePropsWidth:                     "chiều rộng",
    lblImagePropsHeight:                    "chiều cao",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  th: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "ยกเลิก",
    lblStgBackup:                           "การตั้งค่า",
    msgStgBackupHint:                       "บันทึกการตั้งค่าและรายการของคุณไว้ในไฟล์เดียวเพื่อเก็บไว้เป็นข้อมูลสำรองหรือย้ายไปยังคอมพิวเตอร์เครื่องอื่น",
    btnStgBackupExport:                     "ส่งออก…",
    btnStgBackupImport:                     "นำเข้า…",
    ttlStgBackupAsk:                        "นำเข้าการตั้งค่าหรือไม่",
    msgStgBackupAsk:                        "การตั้งค่าและรายการปัจจุบันของคุณจะถูกแทนที่ด้วยข้อมูลในไฟล์ สำเนาของข้อมูลปัจจุบันจะถูกเก็บไว้ในโฟลเดอร์ข้อมูลของแอป",
    btnStgBackupCancel:                     "ยกเลิก",
    btnStgBackupReplace:                    "แทนที่",
    msgStgBackupImported:                   "นำเข้าการตั้งค่าแล้ว",
    msgStgBackupOtherApp:                   "ไฟล์นี้ถูกส่งออกโดยแอปอื่น",
    msgStgBackupBadFile:                    "ไฟล์นี้ไม่ใช่การส่งออกการตั้งค่าที่อ่านได้ ไม่มีอะไรเปลี่ยนแปลง",
    msgStgBackupFailed:                     "ไม่สามารถเขียนไฟล์ได้ ไม่มีอะไรเปลี่ยนแปลง",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "มีเวอร์ชันใหม่:",
    btnUpdateDownload:                      "ดาวน์โหลด",
    lblNewsHideForever:                     "ไม่ต้องแสดงอีก",
    btnNewsOpenLink:                        "เรียนรู้เพิ่มเติม",
    tipNewsDismiss:                         "ปิด",
    tipNewsShow:                            "ข่าว",
    lblStgGeneralNews:                      "แสดงข่าวสารจาก yaiol",
    btnNewsClose:                           "ปิด",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "เปิดหรือวางไฟล์ Markdown ที่นี่เพื่อดู/แก้ไข",
    empAppDropFile:                         "วางไฟล์ Markdown ที่นี่",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "เปิดไฟล์ Markdown",
    ttlOsdSaveMd:                           "บันทึกไฟล์ Markdown",
    ttlOsdOpenImage:                        "เลือกรูปภาพ",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "เอกสารใหม่",
    tipHdrOpen:                             "เปิดไฟล์ Markdown",
    lblHdrNewDoc:                           "สร้างใหม่",
    btnHdrSave:                             "บันทึก",
    tipHdrSave:                             "บันทึก",
    tipHdrSaveAs:                           "บันทึกเป็น",
    tipHdrConvertFormat:                    "แปลงเป็นรูปแบบอื่น",
    lblHdrConvertTo:                        "แปลงเป็น",
    lblHdrConvertMarkup:                    "มาร์กอัปน้ำหนักเบา",
    lblHdrConvertEbooks:                    "อีบุ๊ก",
    lblHdrConvertWordProcessor:             "โปรแกรมประมวลผลคำ",
    lblHdrConvertPresentation:              "งานนำเสนอ",
    lblHdrConvertTypesetting:               "การเรียงพิมพ์",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "สมุดบันทึก",
    lblHdrConvertOutline:                   "โครงร่าง",
    ttlHdrConvertSave:                      "บันทึกเอกสารที่แปลงแล้ว",
    tipHdrPrint:                            "พิมพ์",
    tipHdrSaveHtml:                         "บันทึกเป็น HTML",
    ttlHdrSaveHtml:                         "บันทึกเป็น HTML",
    tipHdrSavePdf:                          "บันทึกเป็น PDF",
    ttlHdrSavePdf:                          "บันทึกเป็น PDF",
    tipHdrZoomOut:                          "ย่อตัวอักษร",
    tipHdrZoomIn:                           "ขยายตัวอักษร",
    tipHdrModeSplit:                        "มุมมองแบบแบ่ง",
    tipHdrShowEditor:                       "แสดงตัวแก้ไข",
    tipHdrViewRender:                       "แสดงตัวอย่าง",
    tipHdrToc:                              "สารบัญ",
    tipHdrTocLevel:                         "จำกัดที่ระดับ {n}",
    tipHdrTocCollapse:                      "ยุบ",
    tipHdrTocExpand:                        "ขยาย",
    tipHdrAppearance:                       "สไตล์และแบบอักษร",
    lblHdrAppearanceStyle:                  "สไตล์",
    lblHdrAppearanceFontHeading:            "หัวเรื่อง",
    lblHdrAppearanceFontBody:               "เนื้อหา",
    lblHdrAppearanceFontCode:               "โค้ด",
    tipHdrSettings:                         "การตั้งค่า",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "ย่อ",
    tipWinMaximize:                         "ขยาย",
    tipWinRestore:                          "คืนค่า",
    tipWinClose:                            "ปิด",

    tipHdrHelp:                             "ช่วยเหลือ",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "การตั้งค่า",
    tipStgBack:                             "ย้อนกลับ",
    tabStgAbout:                            "เกี่ยวกับ",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "ทั่วไป",
    lblStgGeneralLang:                      "ภาษา",
    lblStgGeneralTheme:                     "ธีม",
    btnStgGeneralThemeDark:                 "มืด",
    btnStgGeneralThemeLight:                "สว่าง",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "โปรแกรมแก้ไข Markdown พร้อมการแสดงตัวอย่างแบบสดที่อ่านภาษา Markup ได้แปดภาษา และส่งออกได้มากกว่า 20 รูปแบบ",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "ข้อความแสดงแทน",
    plhDlgLinkText:                         "ข้อความ",
    plhDlgLinkUrlOrPath:                    "URL หรือพาธภายใน",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "ค้นหารูปภาพ",
    btnDlgLinkImageModeLinked:              "เชื่อมโยง",
    btnDlgLinkImageModeEmbedded:            "ฝังตัว",
    tipDlgLinkImageFolder:                  "รูปภาพต้องอยู่ในโฟลเดอร์เอกสารหรือโฟลเดอร์ย่อย",
    lblDlgLinkRelativePath:                 "พาธสัมพัทธ์",
    btnDlgLinkInsert:                       "แทรก",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "การเปลี่ยนแปลงที่ยังไม่ได้บันทึก -",
    btnDlgUnsavedDiscard:                   "ยกเลิก",
    cfmDlgUnsavedReload:                    "โหลดใหม่? การเปลี่ยนแปลงจะสูญหาย",
    btnDlgUnsavedReload:                    "โหลดใหม่",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "ตัวหนา (Ctrl+B)",
    tipEditorItalic:                        "ตัวเอียง (Ctrl+I)",
    tipEditorStrikethrough:                 "ขีดทับ (Ctrl+D)",
    tipEditorHeading:                       "หัวเรื่อง (Ctrl+H)",
    tipEditorBulletList:                    "รายการหัวข้อย่อย (Ctrl+L)",
    tipEditorNumberedList:                  "รายการลำดับเลข (Ctrl+U)",
    tipEditorBlockquote:                    "บล็อกคำพูด (Ctrl+Q)",
    tipEditorInlineCode:                    "โค้ดในบรรทัด (Ctrl+E)",
    tipEditorCodeBlock:                     "บล็อกโค้ด (Ctrl+M)",
    tipEditorLink:                          "ลิงก์ (Ctrl+K)",
    tipEditorImage:                         "รูปภาพ",
    tipEditorHorizontalRule:                "เส้นแนวนอน (Ctrl+R)",
    tipEditorAlignLeft:                     "จัดชิดซ้าย",
    tipEditorAlignCenter:                   "จัดกึ่งกลาง",
    tipEditorAlignRight:                    "จัดชิดขวา",
    tipEditorTable:                         "แทรกตาราง",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "ค้นหาในหน้าตัวอย่าง…",
    lblPreviewNoResults:                    "0 ผลลัพธ์",
    tipPreviewFindPrev:                     "ก่อนหน้า (Shift+Enter)",
    tipPreviewFindNext:                     "ถัดไป (Enter)",
    tipPreviewFindClose:                    "ปิด (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "จัดแนว",
    lblImagePropsWidth:                     "ความกว้าง",
    lblImagePropsHeight:                    "ความสูง",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  id: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Batal",
    lblStgBackup:                           "Pengaturan",
    msgStgBackupHint:                       "Menyimpan pengaturan dan daftar Anda dalam satu file, untuk disimpan sebagai cadangan atau dipindah ke komputer lain.",
    btnStgBackupExport:                     "Ekspor…",
    btnStgBackupImport:                     "Impor…",
    ttlStgBackupAsk:                        "Impor pengaturan?",
    msgStgBackupAsk:                        "Pengaturan dan daftar Anda saat ini akan digantikan oleh yang ada di file. Salinan pengaturan saat ini disimpan di folder data aplikasi.",
    btnStgBackupCancel:                     "Batal",
    btnStgBackupReplace:                    "Ganti",
    msgStgBackupImported:                   "Pengaturan berhasil diimpor.",
    msgStgBackupOtherApp:                   "Berkas ini diekspor oleh aplikasi lain.",
    msgStgBackupBadFile:                    "Berkas ini bukan ekspor pengaturan yang dapat dibaca. Tidak ada yang diubah.",
    msgStgBackupFailed:                     "Berkas tidak dapat ditulis. Tidak ada yang diubah.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Versi baru tersedia:",
    btnUpdateDownload:                      "Unduh",
    lblNewsHideForever:                     "Jangan tampilkan lagi",
    btnNewsOpenLink:                        "Pelajari lebih lanjut",
    tipNewsDismiss:                         "Tutup",
    tipNewsShow:                            "Berita",
    lblStgGeneralNews:                      "Tampilkan berita dari yaiol",
    btnNewsClose:                           "Tutup",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Buka atau lepaskan file Markdown di sini untuk melihat/mengeditnya.",
    empAppDropFile:                         "Letakkan file Markdown di sini",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Buka file Markdown",
    ttlOsdSaveMd:                           "Simpan file Markdown",
    ttlOsdOpenImage:                        "Pilih Gambar",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Dokumen baru",
    tipHdrOpen:                             "Buka file Markdown",
    lblHdrNewDoc:                           "Buat baru",
    btnHdrSave:                             "Simpan",
    tipHdrSave:                             "Simpan",
    tipHdrSaveAs:                           "Simpan sebagai",
    tipHdrConvertFormat:                    "Konversi ke format lain",
    lblHdrConvertTo:                        "Konversi ke",
    lblHdrConvertMarkup:                    "Markah ringan",
    lblHdrConvertEbooks:                    "E-book",
    lblHdrConvertWordProcessor:             "Pengolah kata",
    lblHdrConvertPresentation:              "Presentasi",
    lblHdrConvertTypesetting:               "Penataan huruf",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Buku Catatan",
    lblHdrConvertOutline:                   "Garis Besar",
    ttlHdrConvertSave:                      "Simpan dokumen yang dikonversi",
    tipHdrPrint:                            "Cetak",
    tipHdrSaveHtml:                         "Simpan sebagai HTML",
    ttlHdrSaveHtml:                         "Simpan sebagai HTML",
    tipHdrSavePdf:                          "Simpan sebagai PDF",
    ttlHdrSavePdf:                          "Simpan sebagai PDF",
    tipHdrZoomOut:                          "Perkecil teks",
    tipHdrZoomIn:                           "Perbesar teks",
    tipHdrModeSplit:                        "Tampilan terpisah",
    tipHdrShowEditor:                       "Tampilkan editor",
    tipHdrViewRender:                       "Tampilkan pratinjau",
    tipHdrToc:                              "Daftar isi",
    tipHdrTocLevel:                         "Batasi hingga level {n}",
    tipHdrTocCollapse:                      "Ciutkan",
    tipHdrTocExpand:                        "Perluas",
    tipHdrAppearance:                       "Gaya dan font",
    lblHdrAppearanceStyle:                  "Gaya",
    lblHdrAppearanceFontHeading:            "Judul",
    lblHdrAppearanceFontBody:               "Isi",
    lblHdrAppearanceFontCode:               "Kode",
    tipHdrSettings:                         "Pengaturan",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimalkan",
    tipWinMaximize:                         "Maksimalkan",
    tipWinRestore:                          "Pulihkan",
    tipWinClose:                            "Tutup",

    tipHdrHelp:                             "Bantuan",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Pengaturan",
    tipStgBack:                             "Kembali",
    tabStgAbout:                            "Tentang",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Umum",
    lblStgGeneralLang:                      "Bahasa",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Gelap",
    btnStgGeneralThemeLight:                "Terang",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Editor Markdown dengan pratinjau langsung yang membaca delapan bahasa markup dan mengekspor ke 20+ format.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Teks alternatif",
    plhDlgLinkText:                         "Teks",
    plhDlgLinkUrlOrPath:                    "URL atau jalur lokal",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Cari gambar",
    btnDlgLinkImageModeLinked:              "Tertaut",
    btnDlgLinkImageModeEmbedded:            "Tersemat",
    tipDlgLinkImageFolder:                  "Gambar harus berada di folder dokumen atau subfolder.",
    lblDlgLinkRelativePath:                 "Jalur relatif",
    btnDlgLinkInsert:                       "Sisipkan",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Perubahan belum disimpan -",
    btnDlgUnsavedDiscard:                   "Buang",
    cfmDlgUnsavedReload:                    "Muat ulang? Perubahan akan hilang",
    btnDlgUnsavedReload:                    "Muat ulang",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Tebal (Ctrl+B)",
    tipEditorItalic:                        "Miring (Ctrl+I)",
    tipEditorStrikethrough:                 "Coret (Ctrl+D)",
    tipEditorHeading:                       "Judul (Ctrl+H)",
    tipEditorBulletList:                    "Daftar Berpoin (Ctrl+L)",
    tipEditorNumberedList:                  "Daftar bernomor (Ctrl+U)",
    tipEditorBlockquote:                    "Kutipan blok (Ctrl+Q)",
    tipEditorInlineCode:                    "Kode sebaris (Ctrl+E)",
    tipEditorCodeBlock:                     "Blok kode (Ctrl+M)",
    tipEditorLink:                          "Tautan (Ctrl+K)",
    tipEditorImage:                         "Gambar",
    tipEditorHorizontalRule:                "Garis horizontal (Ctrl+R)",
    tipEditorAlignLeft:                     "Rata kiri",
    tipEditorAlignCenter:                   "Rata tengah",
    tipEditorAlignRight:                    "Rata kanan",
    tipEditorTable:                         "Sisipkan tabel",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Cari di pratinjau…",
    lblPreviewNoResults:                    "0 hasil",
    tipPreviewFindPrev:                     "Sebelumnya (Shift+Enter)",
    tipPreviewFindNext:                     "Berikutnya (Enter)",
    tipPreviewFindClose:                    "Tutup (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "perataan",
    lblImagePropsWidth:                     "lebar",
    lblImagePropsHeight:                    "tinggi",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  ca: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Cancel·la",
    lblStgBackup:                           "Configuració",
    msgStgBackupHint:                       "Desa la configuració i les llistes en un sol fitxer, per desar-la com a còpia de seguretat o moure-la a un altre ordinador.",
    btnStgBackupExport:                     "Exporta…",
    btnStgBackupImport:                     "Importa…",
    ttlStgBackupAsk:                        "Voleu importar la configuració?",
    msgStgBackupAsk:                        "La configuració i les llistes actuals se substituiran per les del fitxer. Se n'ha guardat una còpia a la carpeta de dades de l'aplicació.",
    btnStgBackupCancel:                     "Cancel·la",
    btnStgBackupReplace:                    "Reemplaça",
    msgStgBackupImported:                   "Configuració importada.",
    msgStgBackupOtherApp:                   "Aquest fitxer l'ha exportat una altra aplicació.",
    msgStgBackupBadFile:                    "Aquest fitxer no és una exportació de configuració llegible. No s'ha canviat res.",
    msgStgBackupFailed:                     "No s'ha pogut escriure el fitxer. No s'ha canviat res.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Nova versió disponible:",
    btnUpdateDownload:                      "Baixa",
    lblNewsHideForever:                     "No tornar a mostrar",
    btnNewsOpenLink:                        "Més informació",
    tipNewsDismiss:                         "Tancar",
    tipNewsShow:                            "Notícies",
    lblStgGeneralNews:                      "Mostrar notícies de yaiol",
    btnNewsClose:                           "Tancar",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Obre o deixa anar un fitxer Markdown aquí per visualitzar-lo/editar-lo.",
    empAppDropFile:                         "Deixa anar un fitxer Markdown aquí",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Obre un fitxer Markdown",
    ttlOsdSaveMd:                           "Desa el fitxer Markdown",
    ttlOsdOpenImage:                        "Selecciona una imatge",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Nou document",
    tipHdrOpen:                             "Obrir un fitxer Markdown",
    lblHdrNewDoc:                           "Crea'n un de nou",
    btnHdrSave:                             "Desa",
    tipHdrSave:                             "Desa",
    tipHdrSaveAs:                           "Desa com a",
    tipHdrConvertFormat:                    "Converteix a un altre format",
    lblHdrConvertTo:                        "Converteix a",
    lblHdrConvertMarkup:                    "Marques lleugeres",
    lblHdrConvertEbooks:                    "Llibres electrònics",
    lblHdrConvertWordProcessor:             "Processador de text",
    lblHdrConvertPresentation:              "Presentació",
    lblHdrConvertTypesetting:               "Composició tipogràfica",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Llibreta",
    lblHdrConvertOutline:                   "Esquema",
    ttlHdrConvertSave:                      "Desa el document convertit",
    tipHdrPrint:                            "Imprimeix",
    tipHdrSaveHtml:                         "Desa com a HTML",
    ttlHdrSaveHtml:                         "Desa com a HTML",
    tipHdrSavePdf:                          "Desa com a PDF",
    ttlHdrSavePdf:                          "Desa com a PDF",
    tipHdrZoomOut:                          "Reduir la mida del text",
    tipHdrZoomIn:                           "Augmentar la mida del text",
    tipHdrModeSplit:                        "Vista dividida",
    tipHdrShowEditor:                       "Mostra l'editor",
    tipHdrViewRender:                       "Mostra la previsualització",
    tipHdrToc:                              "Taula de continguts",
    tipHdrTocLevel:                         "Limita al nivell {n}",
    tipHdrTocCollapse:                      "Replega",
    tipHdrTocExpand:                        "Desplega",
    tipHdrAppearance:                       "Estil i tipus de lletra",
    lblHdrAppearanceStyle:                  "Estil",
    lblHdrAppearanceFontHeading:            "Encapçalament",
    lblHdrAppearanceFontBody:               "Cos",
    lblHdrAppearanceFontCode:               "Codi",
    tipHdrSettings:                         "Configuració",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimitzar",
    tipWinMaximize:                         "Maximitzar",
    tipWinRestore:                          "Restaurar",
    tipWinClose:                            "Tancar",

    tipHdrHelp:                             "Ajuda",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Configuració",
    tipStgBack:                             "Enrere",
    tabStgAbout:                            "Quant a",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "General",
    lblStgGeneralLang:                      "Idioma",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Fosc",
    btnStgGeneralThemeLight:                "Clar",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Editor de Markdown amb previsualització en directe que llegeix vuit llenguatges de marcatge i exporta a més de 20 formats.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Text alternatiu",
    plhDlgLinkText:                         "Text",
    plhDlgLinkUrlOrPath:                    "URL o ruta local",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Cerca una imatge",
    btnDlgLinkImageModeLinked:              "Enllaçat",
    btnDlgLinkImageModeEmbedded:            "Incrustat",
    tipDlgLinkImageFolder:                  "La imatge ha de ser a la carpeta del document o en una subcarpeta.",
    lblDlgLinkRelativePath:                 "Ruta relativa",
    btnDlgLinkInsert:                       "Insereix",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Canvis no desats -",
    btnDlgUnsavedDiscard:                   "Descarta",
    cfmDlgUnsavedReload:                    "Recarregar? Els canvis es perdran",
    btnDlgUnsavedReload:                    "Recarregar",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Negreta (Ctrl+B)",
    tipEditorItalic:                        "Cursiva (Ctrl+I)",
    tipEditorStrikethrough:                 "Ratllat (Ctrl+D)",
    tipEditorHeading:                       "Títol (Ctrl+H)",
    tipEditorBulletList:                    "Llista amb vinyetes (Ctrl+L)",
    tipEditorNumberedList:                  "Llista numerada (Ctrl+U)",
    tipEditorBlockquote:                    "Citació en bloc (Ctrl+Q)",
    tipEditorInlineCode:                    "Codi en línia (Ctrl+E)",
    tipEditorCodeBlock:                     "Bloc de codi (Ctrl+M)",
    tipEditorLink:                          "Enllaç (Ctrl+K)",
    tipEditorImage:                         "Imatge",
    tipEditorHorizontalRule:                "Línia horitzontal (Ctrl+R)",
    tipEditorAlignLeft:                     "Alinea a l'esquerra",
    tipEditorAlignCenter:                   "Centra",
    tipEditorAlignRight:                    "Alinea a la dreta",
    tipEditorTable:                         "Insereix taula",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Cerca a la previsualització…",
    lblPreviewNoResults:                    "0 resultats",
    tipPreviewFindPrev:                     "Anterior (Maj+Retorn)",
    tipPreviewFindNext:                     "Següent (Retorn)",
    tipPreviewFindClose:                    "Tancar (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "alineació",
    lblImagePropsWidth:                     "amplada",
    lblImagePropsHeight:                    "alçada",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  cs: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Zrušit",
    lblStgBackup:                           "Nastavení",
    msgStgBackupHint:                       "Uloží vaše nastavení a seznamy do jednoho souboru pro použití jako záloha nebo přenos do jiného počítače.",
    btnStgBackupExport:                     "Exportovat…",
    btnStgBackupImport:                     "Importovat…",
    ttlStgBackupAsk:                        "Importovat nastavení?",
    msgStgBackupAsk:                        "Vaše aktuální nastavení a seznamy budou nahrazeny těmi v souboru. Kopie aktuálních je uložena ve složce dat aplikace.",
    btnStgBackupCancel:                     "Zrušit",
    btnStgBackupReplace:                    "Nahradit",
    msgStgBackupImported:                   "Nastavení bylo importováno.",
    msgStgBackupOtherApp:                   "Tento soubor byl exportován jinou aplikací.",
    msgStgBackupBadFile:                    "Tento soubor není čitelným exportem nastavení. Nic nebylo změněno.",
    msgStgBackupFailed:                     "Soubor se nepodařilo zapsat. Nic nebylo změněno.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Nová verze je k dispozici:",
    btnUpdateDownload:                      "Stáhnout",
    lblNewsHideForever:                     "Nezobrazovat znovu",
    btnNewsOpenLink:                        "Další informace",
    tipNewsDismiss:                         "Zavřít",
    tipNewsShow:                            "Zprávy",
    lblStgGeneralNews:                      "Zobrazovat zprávy z yaiol",
    btnNewsClose:                           "Zavřít",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Otevřete nebo přetáhněte soubor Markdown sem pro zobrazení/úpravu.",
    empAppDropFile:                         "Přetáhněte soubor Markdown sem",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Otevřít soubor Markdown",
    ttlOsdSaveMd:                           "Uložit soubor Markdown",
    ttlOsdOpenImage:                        "Vybrat obrázek",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Nový dokument",
    tipHdrOpen:                             "Otevřít soubor Markdown",
    lblHdrNewDoc:                           "Vytvořit nový",
    btnHdrSave:                             "Uložit",
    tipHdrSave:                             "Uložit",
    tipHdrSaveAs:                           "Uložit jako",
    tipHdrConvertFormat:                    "Převést do jiného formátu",
    lblHdrConvertTo:                        "Převést do",
    lblHdrConvertMarkup:                    "Lehké značkování",
    lblHdrConvertEbooks:                    "E-knihy",
    lblHdrConvertWordProcessor:             "Textový procesor",
    lblHdrConvertPresentation:              "Prezentace",
    lblHdrConvertTypesetting:               "Sazba",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Zápisník",
    lblHdrConvertOutline:                   "Osnova",
    ttlHdrConvertSave:                      "Uložit převedený dokument",
    tipHdrPrint:                            "Tisk",
    tipHdrSaveHtml:                         "Uložit jako HTML",
    ttlHdrSaveHtml:                         "Uložit jako HTML",
    tipHdrSavePdf:                          "Uložit jako PDF",
    ttlHdrSavePdf:                          "Uložit jako PDF",
    tipHdrZoomOut:                          "Zmenšit text",
    tipHdrZoomIn:                           "Zvětšit text",
    tipHdrModeSplit:                        "Rozdělené zobrazení",
    tipHdrShowEditor:                       "Zobrazit editor",
    tipHdrViewRender:                       "Zobrazit náhled",
    tipHdrToc:                              "Obsah",
    tipHdrTocLevel:                         "Omezit na úroveň {n}",
    tipHdrTocCollapse:                      "Sbalit",
    tipHdrTocExpand:                        "Rozbalit",
    tipHdrAppearance:                       "Styl a písma",
    lblHdrAppearanceStyle:                  "Styl",
    lblHdrAppearanceFontHeading:            "Nadpis",
    lblHdrAppearanceFontBody:               "Text",
    lblHdrAppearanceFontCode:               "Kód",
    tipHdrSettings:                         "Nastavení",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimalizovat",
    tipWinMaximize:                         "Maximalizovat",
    tipWinRestore:                          "Obnovit",
    tipWinClose:                            "Zavřít",

    tipHdrHelp:                             "Nápověda",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Nastavení",
    tipStgBack:                             "Zpět",
    tabStgAbout:                            "O aplikaci",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Obecné",
    lblStgGeneralLang:                      "Jazyk",
    lblStgGeneralTheme:                     "Motiv",
    btnStgGeneralThemeDark:                 "Tmavý",
    btnStgGeneralThemeLight:                "Světlý",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Editor Markdown s živým náhledem, který čte osm značkovacích jazyků a exportuje do více než 20 formátů.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alternativní text",
    plhDlgLinkText:                         "Text",
    plhDlgLinkUrlOrPath:                    "URL nebo místní cesta",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Vyhledat obrázek",
    btnDlgLinkImageModeLinked:              "Propojeno",
    btnDlgLinkImageModeEmbedded:            "Vloženo",
    tipDlgLinkImageFolder:                  "Obrázek musí být ve složce dokumentu nebo podsložce.",
    lblDlgLinkRelativePath:                 "Relativní cesta",
    btnDlgLinkInsert:                       "Vložit",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Neuložené změny -",
    btnDlgUnsavedDiscard:                   "Zahodit",
    cfmDlgUnsavedReload:                    "Znovu načíst? Změny budou ztraceny",
    btnDlgUnsavedReload:                    "Znovu načíst",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Tučné (Ctrl+B)",
    tipEditorItalic:                        "Kurzíva (Ctrl+I)",
    tipEditorStrikethrough:                 "Přeškrtnuté (Ctrl+D)",
    tipEditorHeading:                       "Nadpis (Ctrl+H)",
    tipEditorBulletList:                    "Seznam s odrážkami (Ctrl+L)",
    tipEditorNumberedList:                  "Číslovaný seznam (Ctrl+U)",
    tipEditorBlockquote:                    "Bloková citace (Ctrl+Q)",
    tipEditorInlineCode:                    "Vložený kód (Ctrl+E)",
    tipEditorCodeBlock:                     "Blok kódu (Ctrl+M)",
    tipEditorLink:                          "Odkaz (Ctrl+K)",
    tipEditorImage:                         "Obrázek",
    tipEditorHorizontalRule:                "Vodorovná čára (Ctrl+R)",
    tipEditorAlignLeft:                     "Zarovnat vlevo",
    tipEditorAlignCenter:                   "Zarovnat na střed",
    tipEditorAlignRight:                    "Zarovnat vpravo",
    tipEditorTable:                         "Vložit tabulku",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Najít v náhledu…",
    lblPreviewNoResults:                    "0 výsledků",
    tipPreviewFindPrev:                     "Předchozí (Shift+Enter)",
    tipPreviewFindNext:                     "Další (Enter)",
    tipPreviewFindClose:                    "Zavřít (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "zarovnání",
    lblImagePropsWidth:                     "šířka",
    lblImagePropsHeight:                    "výška",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  da: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Annuller",
    lblStgBackup:                           "Indstillinger",
    msgStgBackupHint:                       "Gemmer dine indstillinger og lister i én fil, så du kan beholde den som en sikkerhedskopi eller flytte den til en anden computer.",
    btnStgBackupExport:                     "Eksporter…",
    btnStgBackupImport:                     "Importer…",
    ttlStgBackupAsk:                        "Vil du importere indstillinger?",
    msgStgBackupAsk:                        "Dine nuværende indstillinger og lister erstattes af dem i filen. En kopi af de nuværende gemmes i appens datamappe.",
    btnStgBackupCancel:                     "Annuller",
    btnStgBackupReplace:                    "Erstat",
    msgStgBackupImported:                   "Indstillinger importeret.",
    msgStgBackupOtherApp:                   "Denne fil blev eksporteret af en anden app.",
    msgStgBackupBadFile:                    "Denne fil er ikke et indstillingsexport, der kan læses. Intet blev ændret.",
    msgStgBackupFailed:                     "Filen kunne ikke skrives. Intet blev ændret.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Ny version tilgængelig:",
    btnUpdateDownload:                      "Download",
    lblNewsHideForever:                     "Vis ikke igen",
    btnNewsOpenLink:                        "Læs mere",
    tipNewsDismiss:                         "Luk",
    tipNewsShow:                            "Nyheder",
    lblStgGeneralNews:                      "Vis nyheder fra yaiol",
    btnNewsClose:                           "Luk",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Åbn eller slip en Markdown-fil her for at se/redigere den.",
    empAppDropFile:                         "Slip en Markdown-fil her",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Åbn Markdown-fil",
    ttlOsdSaveMd:                           "Gem Markdown-fil",
    ttlOsdOpenImage:                        "Vælg billede",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Nyt dokument",
    tipHdrOpen:                             "Åbn en Markdown-fil",
    lblHdrNewDoc:                           "Opret ny",
    btnHdrSave:                             "Gem",
    tipHdrSave:                             "Gem",
    tipHdrSaveAs:                           "Gem som",
    tipHdrConvertFormat:                    "Konverter til andet format",
    lblHdrConvertTo:                        "Konverter til",
    lblHdrConvertMarkup:                    "Let markering",
    lblHdrConvertEbooks:                    "E-bøger",
    lblHdrConvertWordProcessor:             "Tekstbehandling",
    lblHdrConvertPresentation:              "Præsentation",
    lblHdrConvertTypesetting:               "Sats",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Notesbog",
    lblHdrConvertOutline:                   "Dispositionsplan",
    ttlHdrConvertSave:                      "Gem konverteret dokument",
    tipHdrPrint:                            "Udskriv",
    tipHdrSaveHtml:                         "Gem som HTML",
    ttlHdrSaveHtml:                         "Gem som HTML",
    tipHdrSavePdf:                          "Gem som PDF",
    ttlHdrSavePdf:                          "Gem som PDF",
    tipHdrZoomOut:                          "Reducer tekststørrelse",
    tipHdrZoomIn:                           "Øg tekststørrelse",
    tipHdrModeSplit:                        "Delt visning",
    tipHdrShowEditor:                       "Vis editor",
    tipHdrViewRender:                       "Vis forhåndsvisning",
    tipHdrToc:                              "Indholdsfortegnelse",
    tipHdrTocLevel:                         "Begræns til niveau {n}",
    tipHdrTocCollapse:                      "Fold sammen",
    tipHdrTocExpand:                        "Fold ud",
    tipHdrAppearance:                       "Stil og skrifttyper",
    lblHdrAppearanceStyle:                  "Stil",
    lblHdrAppearanceFontHeading:            "Overskrift",
    lblHdrAppearanceFontBody:               "Brødtekst",
    lblHdrAppearanceFontCode:               "Kode",
    tipHdrSettings:                         "Indstillinger",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimer",
    tipWinMaximize:                         "Maksimer",
    tipWinRestore:                          "Gendan",
    tipWinClose:                            "Luk",

    tipHdrHelp:                             "Hjælp",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Indstillinger",
    tipStgBack:                             "Tilbage",
    tabStgAbout:                            "Om",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Generelt",
    lblStgGeneralLang:                      "Sprog",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Mørkt",
    btnStgGeneralThemeLight:                "Lyst",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown-editor med live-forhåndsvisning, der læser otte markup-sprog og eksporterer til over 20 formater.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alternativ tekst",
    plhDlgLinkText:                         "Tekst",
    plhDlgLinkUrlOrPath:                    "URL eller lokal sti",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Søg efter et billede",
    btnDlgLinkImageModeLinked:              "Linket",
    btnDlgLinkImageModeEmbedded:            "Indlejret",
    tipDlgLinkImageFolder:                  "Billedet skal være i dokumentmappen eller en undermappe.",
    lblDlgLinkRelativePath:                 "Relativ sti",
    btnDlgLinkInsert:                       "Indsæt",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Ugemte ændringer -",
    btnDlgUnsavedDiscard:                   "Kassér",
    cfmDlgUnsavedReload:                    "Genindlæs? Ændringer mistes",
    btnDlgUnsavedReload:                    "Genindlæs",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Fed (Ctrl+B)",
    tipEditorItalic:                        "Kursiv (Ctrl+I)",
    tipEditorStrikethrough:                 "Gennemstreget (Ctrl+D)",
    tipEditorHeading:                       "Overskrift (Ctrl+H)",
    tipEditorBulletList:                    "Punktopstilling (Ctrl+L)",
    tipEditorNumberedList:                  "Nummereret liste (Ctrl+U)",
    tipEditorBlockquote:                    "Blokcitat (Ctrl+Q)",
    tipEditorInlineCode:                    "Inline-kode (Ctrl+E)",
    tipEditorCodeBlock:                     "Kodeblok (Ctrl+M)",
    tipEditorLink:                          "Link (Ctrl+K)",
    tipEditorImage:                         "Billede",
    tipEditorHorizontalRule:                "Vandret streg (Ctrl+R)",
    tipEditorAlignLeft:                     "Venstrejuster",
    tipEditorAlignCenter:                   "Centrer",
    tipEditorAlignRight:                    "Højrejuster",
    tipEditorTable:                         "Indsæt tabel",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Find i forhåndsvisning…",
    lblPreviewNoResults:                    "0 resultater",
    tipPreviewFindPrev:                     "Forrige (Skift+Enter)",
    tipPreviewFindNext:                     "Næste (Enter)",
    tipPreviewFindClose:                    "Luk (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "justering",
    lblImagePropsWidth:                     "bredde",
    lblImagePropsHeight:                    "højde",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  fi: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Peruuta",
    lblStgBackup:                           "Asetukset",
    msgStgBackupHint:                       "Tallentaa asetukset ja luettelot yhteen tiedostoon varmuuskopioksi tai toiselle tietokoneelle siirrettäväksi.",
    btnStgBackupExport:                     "Vie…",
    btnStgBackupImport:                     "Tuo…",
    ttlStgBackupAsk:                        "Tuodaanko asetukset?",
    msgStgBackupAsk:                        "Nykyiset asetuksesi ja luettelosi korvataan tiedoston tiedoilla. Kopio nykyisistä säilytetään sovelluksen datakansiossa.",
    btnStgBackupCancel:                     "Peruuta",
    btnStgBackupReplace:                    "Korvaa",
    msgStgBackupImported:                   "Asetukset tuotu.",
    msgStgBackupOtherApp:                   "Tämän tiedoston on vienyt toinen sovellus.",
    msgStgBackupBadFile:                    "Tämä tiedosto ei ole luettavissa oleva asetusten vientitiedosto. Mitään ei muutettu.",
    msgStgBackupFailed:                     "Tiedostoon kirjoittaminen epäonnistui. Mitään ei muutettu.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Uusi versio saatavilla:",
    btnUpdateDownload:                      "Lataa",
    lblNewsHideForever:                     "Älä näytä uudelleen",
    btnNewsOpenLink:                        "Lue lisää",
    tipNewsDismiss:                         "Sulje",
    tipNewsShow:                            "Uutiset",
    lblStgGeneralNews:                      "Näytä uutiset yaiolista",
    btnNewsClose:                           "Sulje",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Avaa tai pudota Markdown-tiedosto tähän nähdäksesi/muokataksesi sitä.",
    empAppDropFile:                         "Pudota Markdown-tiedosto tähän",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Avaa Markdown-tiedosto",
    ttlOsdSaveMd:                           "Tallenna Markdown-tiedosto",
    ttlOsdOpenImage:                        "Valitse kuva",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Uusi asiakirja",
    tipHdrOpen:                             "Avaa Markdown-tiedosto",
    lblHdrNewDoc:                           "Luo uusi",
    btnHdrSave:                             "Tallenna",
    tipHdrSave:                             "Tallenna",
    tipHdrSaveAs:                           "Tallenna nimellä",
    tipHdrConvertFormat:                    "Muunna toiseen muotoon",
    lblHdrConvertTo:                        "Muunna muotoon",
    lblHdrConvertMarkup:                    "Kevyt merkintä",
    lblHdrConvertEbooks:                    "E-kirjat",
    lblHdrConvertWordProcessor:             "Tekstinkäsittely",
    lblHdrConvertPresentation:              "Esitys",
    lblHdrConvertTypesetting:               "Ladonta",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Muistikirja",
    lblHdrConvertOutline:                   "Jäsennys",
    ttlHdrConvertSave:                      "Tallenna muunnettu asiakirja",
    tipHdrPrint:                            "Tulosta",
    tipHdrSaveHtml:                         "Tallenna HTML-muodossa",
    ttlHdrSaveHtml:                         "Tallenna HTML-muodossa",
    tipHdrSavePdf:                          "Tallenna PDF-muodossa",
    ttlHdrSavePdf:                          "Tallenna PDF-muodossa",
    tipHdrZoomOut:                          "Pienennä tekstiä",
    tipHdrZoomIn:                           "Suurenna tekstiä",
    tipHdrModeSplit:                        "Jaettu näkymä",
    tipHdrShowEditor:                       "Näytä editori",
    tipHdrViewRender:                       "Näytä esikatselu",
    tipHdrToc:                              "Sisällysluettelo",
    tipHdrTocLevel:                         "Rajoita tasoon {n}",
    tipHdrTocCollapse:                      "Tiivistä",
    tipHdrTocExpand:                        "Laajenna",
    tipHdrAppearance:                       "Tyyli ja fontit",
    lblHdrAppearanceStyle:                  "Tyyli",
    lblHdrAppearanceFontHeading:            "Otsikko",
    lblHdrAppearanceFontBody:               "Leipäteksti",
    lblHdrAppearanceFontCode:               "Koodi",
    tipHdrSettings:                         "Asetukset",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Pienennä",
    tipWinMaximize:                         "Suurenna",
    tipWinRestore:                          "Palauta",
    tipWinClose:                            "Sulje",

    tipHdrHelp:                             "Ohje",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Asetukset",
    tipStgBack:                             "Takaisin",
    tabStgAbout:                            "Tietoja",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Yleiset",
    lblStgGeneralLang:                      "Kieli",
    lblStgGeneralTheme:                     "Teema",
    btnStgGeneralThemeDark:                 "Tumma",
    btnStgGeneralThemeLight:                "Vaalea",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown-editori live-esikatselulla, joka lukee kahdeksaa merkintäkieltä ja vie yli 20 muotoon.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alt-teksti",
    plhDlgLinkText:                         "Teksti",
    plhDlgLinkUrlOrPath:                    "URL tai paikallinen polku",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Etsi kuva",
    btnDlgLinkImageModeLinked:              "Linkitetty",
    btnDlgLinkImageModeEmbedded:            "Upotettu",
    tipDlgLinkImageFolder:                  "Kuvan on oltava asiakirjakansiossa tai alikansiossa.",
    lblDlgLinkRelativePath:                 "Suhteellinen polku",
    btnDlgLinkInsert:                       "Lisää",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Tallentamattomat muutokset -",
    btnDlgUnsavedDiscard:                   "Hylkää",
    cfmDlgUnsavedReload:                    "Lataa uudelleen? Muutokset menetetään",
    btnDlgUnsavedReload:                    "Lataa uudelleen",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Lihavointi (Ctrl+B)",
    tipEditorItalic:                        "Kursivointi (Ctrl+I)",
    tipEditorStrikethrough:                 "Yliviivaus (Ctrl+D)",
    tipEditorHeading:                       "Otsikko (Ctrl+H)",
    tipEditorBulletList:                    "Luettelomerkitty luettelo (Ctrl+L)",
    tipEditorNumberedList:                  "Numeroitu luettelo (Ctrl+U)",
    tipEditorBlockquote:                    "Lohkolainaus (Ctrl+Q)",
    tipEditorInlineCode:                    "Rivinkoodi (Ctrl+E)",
    tipEditorCodeBlock:                     "Koodilohko (Ctrl+M)",
    tipEditorLink:                          "Linkki (Ctrl+K)",
    tipEditorImage:                         "Kuva",
    tipEditorHorizontalRule:                "Vaakaviiva (Ctrl+R)",
    tipEditorAlignLeft:                     "Tasaa vasemmalle",
    tipEditorAlignCenter:                   "Keskitä",
    tipEditorAlignRight:                    "Tasaa oikealle",
    tipEditorTable:                         "Lisää taulukko",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Etsi esikatselusta…",
    lblPreviewNoResults:                    "0 tulosta",
    tipPreviewFindPrev:                     "Edellinen (Vaihto+Enter)",
    tipPreviewFindNext:                     "Seuraava (Enter)",
    tipPreviewFindClose:                    "Sulje (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "tasaus",
    lblImagePropsWidth:                     "leveys",
    lblImagePropsHeight:                    "korkeus",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  ms: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Batal",
    lblStgBackup:                           "Tetapan",
    msgStgBackupHint:                       "Menyimpan tetapan dan senarai anda dalam satu fail, untuk disimpan sebagai sandaran atau dipindahkan ke komputer lain.",
    btnStgBackupExport:                     "Eksport…",
    btnStgBackupImport:                     "Import…",
    ttlStgBackupAsk:                        "Import tetapan?",
    msgStgBackupAsk:                        "Tetapan dan senarai semasa anda akan digantikan dengan yang ada dalam fail. Salinan tetapan semasa disimpan dalam folder data apl.",
    btnStgBackupCancel:                     "Batal",
    btnStgBackupReplace:                    "Ganti",
    msgStgBackupImported:                   "Tetapan diimport.",
    msgStgBackupOtherApp:                   "Fail ini dieksport oleh apl lain.",
    msgStgBackupBadFile:                    "Fail ini bukan eksport tetapan yang boleh dibaca. Tiada apa yang diubah.",
    msgStgBackupFailed:                     "Fail tidak dapat ditulis. Tiada apa yang diubah.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Versi baharu tersedia:",
    btnUpdateDownload:                      "Muat turun",
    lblNewsHideForever:                     "Jangan tunjuk lagi",
    btnNewsOpenLink:                        "Ketahui lebih lanjut",
    tipNewsDismiss:                         "Tutup",
    tipNewsShow:                            "Berita",
    lblStgGeneralNews:                      "Tunjukkan berita dari yaiol",
    btnNewsClose:                           "Tutup",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Buka atau lepaskan fail Markdown di sini untuk melihat/mengeditnya.",
    empAppDropFile:                         "Lepaskan fail Markdown di sini",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Buka fail Markdown",
    ttlOsdSaveMd:                           "Simpan fail Markdown",
    ttlOsdOpenImage:                        "Pilih Imej",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Dokumen baharu",
    tipHdrOpen:                             "Buka fail Markdown",
    lblHdrNewDoc:                           "Cipta baharu",
    btnHdrSave:                             "Simpan",
    tipHdrSave:                             "Simpan",
    tipHdrSaveAs:                           "Simpan sebagai",
    tipHdrConvertFormat:                    "Tukar ke format lain",
    lblHdrConvertTo:                        "Tukar ke",
    lblHdrConvertMarkup:                    "Penandaan ringan",
    lblHdrConvertEbooks:                    "E-buku",
    lblHdrConvertWordProcessor:             "Pemproses perkataan",
    lblHdrConvertPresentation:              "Persembahan",
    lblHdrConvertTypesetting:               "Penyusunan huruf",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Buku nota",
    lblHdrConvertOutline:                   "Garis besar",
    ttlHdrConvertSave:                      "Simpan dokumen yang ditukar",
    tipHdrPrint:                            "Cetak",
    tipHdrSaveHtml:                         "Simpan sebagai HTML",
    ttlHdrSaveHtml:                         "Simpan sebagai HTML",
    tipHdrSavePdf:                          "Simpan sebagai PDF",
    ttlHdrSavePdf:                          "Simpan sebagai PDF",
    tipHdrZoomOut:                          "Kecilkan teks",
    tipHdrZoomIn:                           "Besarkan teks",
    tipHdrModeSplit:                        "Paparan dibahagikan",
    tipHdrShowEditor:                       "Tunjukkan editor",
    tipHdrViewRender:                       "Tunjukkan pratonton",
    tipHdrToc:                              "Jadual kandungan",
    tipHdrTocLevel:                         "Hadkan kepada tahap {n}",
    tipHdrTocCollapse:                      "Runtuhkan",
    tipHdrTocExpand:                        "Kembangkan",
    tipHdrAppearance:                       "Gaya dan fon",
    lblHdrAppearanceStyle:                  "Gaya",
    lblHdrAppearanceFontHeading:            "Tajuk",
    lblHdrAppearanceFontBody:               "Isi",
    lblHdrAppearanceFontCode:               "Kod",
    tipHdrSettings:                         "Tetapan",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimumkan",
    tipWinMaximize:                         "Maksimumkan",
    tipWinRestore:                          "Pulihkan",
    tipWinClose:                            "Tutup",

    tipHdrHelp:                             "Bantuan",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Tetapan",
    tipStgBack:                             "Kembali",
    tabStgAbout:                            "Tentang",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Umum",
    lblStgGeneralLang:                      "Bahasa",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Gelap",
    btnStgGeneralThemeLight:                "Cerah",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Penyunting Markdown dengan pratonton langsung yang membaca lapan bahasa penandaan dan mengeksport ke 20+ format.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Teks alternatif",
    plhDlgLinkText:                         "Teks",
    plhDlgLinkUrlOrPath:                    "URL atau laluan tempatan",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Cari imej",
    btnDlgLinkImageModeLinked:              "Dipautkan",
    btnDlgLinkImageModeEmbedded:            "Terbenam",
    tipDlgLinkImageFolder:                  "Imej mesti berada dalam folder dokumen atau subfolder.",
    lblDlgLinkRelativePath:                 "Laluan relatif",
    btnDlgLinkInsert:                       "Sisip",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Perubahan belum disimpan -",
    btnDlgUnsavedDiscard:                   "Buang",
    cfmDlgUnsavedReload:                    "Muat semula? Perubahan akan hilang",
    btnDlgUnsavedReload:                    "Muat semula",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Tebal (Ctrl+B)",
    tipEditorItalic:                        "Italik (Ctrl+I)",
    tipEditorStrikethrough:                 "Garis tengah (Ctrl+D)",
    tipEditorHeading:                       "Tajuk (Ctrl+H)",
    tipEditorBulletList:                    "Senarai Berbulet (Ctrl+L)",
    tipEditorNumberedList:                  "Senarai bernombor (Ctrl+U)",
    tipEditorBlockquote:                    "Petikan blok (Ctrl+Q)",
    tipEditorInlineCode:                    "Kod sebaris (Ctrl+E)",
    tipEditorCodeBlock:                     "Blok kod (Ctrl+M)",
    tipEditorLink:                          "Pautan (Ctrl+K)",
    tipEditorImage:                         "Imej",
    tipEditorHorizontalRule:                "Garis mendatar (Ctrl+R)",
    tipEditorAlignLeft:                     "Jajar kiri",
    tipEditorAlignCenter:                   "Jajar tengah",
    tipEditorAlignRight:                    "Jajar kanan",
    tipEditorTable:                         "Sisipkan jadual",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Cari dalam pratonton…",
    lblPreviewNoResults:                    "0 hasil",
    tipPreviewFindPrev:                     "Sebelumnya (Shift+Enter)",
    tipPreviewFindNext:                     "Seterusnya (Enter)",
    tipPreviewFindClose:                    "Tutup (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "jajar",
    lblImagePropsWidth:                     "lebar",
    lblImagePropsHeight:                    "tinggi",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  hy: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Չեղարկել",
    lblStgBackup:                           "Կարգավորումներ",
    msgStgBackupHint:                       "Պահպանում է ձեր կարգավորումներն ու ցուցակները մեկ ֆայլում՝ որպես պահուստային պատճեն պահելու կամ այլ համակարգիչ տեղափոխելու համար:",
    btnStgBackupExport:                     "Արտահանել…",
    btnStgBackupImport:                     "Ներմուծել…",
    ttlStgBackupAsk:                        "Ներմուծե՞լ կարգավորումները:",
    msgStgBackupAsk:                        "Ձեր ընթացիկ կարգավորումներն ու ցանկերը կփոխարինվեն ֆայլի պարունակությամբ: Ընթացիկների պատճենը պահվում է հավելվածի տվյալների պանակում:",
    btnStgBackupCancel:                     "Չեղարկել",
    btnStgBackupReplace:                    "Փոխարինել",
    msgStgBackupImported:                   "Կարգավորումները ներմուծված են:",
    msgStgBackupOtherApp:                   "Այս ֆայլն արտահանվել է այլ հավելվածի կողմից:",
    msgStgBackupBadFile:                    "Այս ֆայլը կարգավորումների ընթեռնելի արտահանում չէ: Ոչինչ չի փոխվել:",
    msgStgBackupFailed:                     "Հնարավոր չեղավ գրել ֆայլը: Ոչինչ չի փոխվել:",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Նոր տարբերակ հասանելի է:",
    btnUpdateDownload:                      "Ներբեռնել",
    lblNewsHideForever:                     "Այլևս չցուցադրել",
    btnNewsOpenLink:                        "Իմանալ ավելին",
    tipNewsDismiss:                         "Փակել",
    tipNewsShow:                            "Նորություններ",
    lblStgGeneralNews:                      "Ցուցադրել նորություններ yaiol-ից",
    btnNewsClose:                           "Փակել",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Բացեք կամ գցեք Markdown ֆայլ այստեղ՝ դիտելու/խմբագրելու համար։",
    empAppDropFile:                         "Գցեք Markdown ֆայլ այստեղ",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Բացել Markdown ֆայլ",
    ttlOsdSaveMd:                           "Պահպանել Markdown ֆայլ",
    ttlOsdOpenImage:                        "Ընտրել նկար",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Նոր փաստաթուղթ",
    tipHdrOpen:                             "Բացել Markdown ֆայլ",
    lblHdrNewDoc:                           "Ստեղծել նոր",
    btnHdrSave:                             "Պահպանել",
    tipHdrSave:                             "Պահպանել",
    tipHdrSaveAs:                           "Պահպանել որպես",
    tipHdrConvertFormat:                    "Փոխակերպել այլ ձևաչափի",
    lblHdrConvertTo:                        "Փոխակերպել",
    lblHdrConvertMarkup:                    "Թեթև նշագրում",
    lblHdrConvertEbooks:                    "Էլեկտրոնային գրքեր",
    lblHdrConvertWordProcessor:             "Տեքստային խմբագրիչ",
    lblHdrConvertPresentation:              "Շնորհանդես",
    lblHdrConvertTypesetting:               "Շարվածք",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Նոթբուք",
    lblHdrConvertOutline:                   "Ուրվագիծ",
    ttlHdrConvertSave:                      "Պահպանել փոխակերպված փաստաթուղթը",
    tipHdrPrint:                            "Տպել",
    tipHdrSaveHtml:                         "Պահպանել որպես HTML",
    ttlHdrSaveHtml:                         "Պահպանել որպես HTML",
    tipHdrSavePdf:                          "Պահպանել որպես PDF",
    ttlHdrSavePdf:                          "Պահպանել որպես PDF",
    tipHdrZoomOut:                          "Փոքրացնել տառատեսակը",
    tipHdrZoomIn:                           "Մեծացնել տառատեսակը",
    tipHdrModeSplit:                        "Բաժանված տեսք",
    tipHdrShowEditor:                       "Ցուցադրել խմբագիրը",
    tipHdrViewRender:                       "Ցուցադրել նախադիտումը",
    tipHdrToc:                              "Բովանդակության աղյուսակ",
    tipHdrTocLevel:                         "Սահմանափակել մինչև մակարդակ {n}",
    tipHdrTocCollapse:                      "Ծալել",
    tipHdrTocExpand:                        "Ընդլայնել",
    tipHdrAppearance:                       "Ոճ և տառատեսակներ",
    lblHdrAppearanceStyle:                  "Ոճ",
    lblHdrAppearanceFontHeading:            "Վերնագիր",
    lblHdrAppearanceFontBody:               "Հիմնական տեքստ",
    lblHdrAppearanceFontCode:               "Կոդ",
    tipHdrSettings:                         "Կարգավորումներ",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Նվազեցնել",
    tipWinMaximize:                         "Առավելագույնի հասցնել",
    tipWinRestore:                          "Վերականգնել",
    tipWinClose:                            "Փակել",

    tipHdrHelp:                             "Օգնություն",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Կարգավորումներ",
    tipStgBack:                             "Հետ",
    tabStgAbout:                            "Մասին",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Ընդհանուր",
    lblStgGeneralLang:                      "Լեզու",
    lblStgGeneralTheme:                     "Թեմա",
    btnStgGeneralThemeDark:                 "Մուգ",
    btnStgGeneralThemeLight:                "Բաց",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown խմբագրիչ՝ կենդանի նախադիտմամբ, որը կարդում է ութ նշագրման լեզու և արտահանում է 20+ ձևաչափերով։",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Այլընտրանքային տեքստ",
    plhDlgLinkText:                         "Տեքստ",
    plhDlgLinkUrlOrPath:                    "URL կամ տեղական ուղի",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Փնտրել պատկեր",
    btnDlgLinkImageModeLinked:              "Հղված",
    btnDlgLinkImageModeEmbedded:            "Ներկառուցված",
    tipDlgLinkImageFolder:                  "Պատկերը պետք է լինի փաստաթղթի թղթապանակում կամ ենթաթղթապանակում։",
    lblDlgLinkRelativePath:                 "Հարաբերական ուղի",
    btnDlgLinkInsert:                       "Տեղադրել",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Չպահպանված փոփոխություններ -",
    btnDlgUnsavedDiscard:                   "Մերժել",
    cfmDlgUnsavedReload:                    "Վերաբեռնե՞լ։ Փոփոխությունները կկորչեն",
    btnDlgUnsavedReload:                    "Վերաբեռնել",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Թավ (Ctrl+B)",
    tipEditorItalic:                        "Շեղագիր (Ctrl+I)",
    tipEditorStrikethrough:                 "Գծանշում (Ctrl+D)",
    tipEditorHeading:                       "Վերնագիր (Ctrl+H)",
    tipEditorBulletList:                    "Ցուցակ կետերով (Ctrl+L)",
    tipEditorNumberedList:                  "Թվարկված ցուցակ (Ctrl+U)",
    tipEditorBlockquote:                    "Բլոկ մեջբերում (Ctrl+Q)",
    tipEditorInlineCode:                    "Ներքին կոդ (Ctrl+E)",
    tipEditorCodeBlock:                     "Կոդի բլոկ (Ctrl+M)",
    tipEditorLink:                          "Հղում (Ctrl+K)",
    tipEditorImage:                         "Պատկեր",
    tipEditorHorizontalRule:                "Հորիզոնական գիծ (Ctrl+R)",
    tipEditorAlignLeft:                     "Ձախից հավասարեցնել",
    tipEditorAlignCenter:                   "Կենտրոնացնել",
    tipEditorAlignRight:                    "Աջից հավասարեցնել",
    tipEditorTable:                         "Տեղադրել աղյուսակ",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Փնտրել նախադիտման մեջ…",
    lblPreviewNoResults:                    "0 արդյունք",
    tipPreviewFindPrev:                     "Նախորդ (Shift+Enter)",
    tipPreviewFindNext:                     "Հաջորդը (Enter)",
    tipPreviewFindClose:                    "Փակել (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "հավասարեցում",
    lblImagePropsWidth:                     "լայնություն",
    lblImagePropsHeight:                    "բարձրություն",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  bg: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Отказ",
    lblStgBackup:                           "Настройки",
    msgStgBackupHint:                       "Запазва вашите настройки и списъци в един файл за архивиране или прехвърляне на друг компютър.",
    btnStgBackupExport:                     "Експортиране…",
    btnStgBackupImport:                     "Импортиране…",
    ttlStgBackupAsk:                        "Импортиране на настройките?",
    msgStgBackupAsk:                        "Текущите ви настройки и списъци ще бъдат заменени с тези от файла. Копие от текущите е запазено в папката с данни на приложението.",
    btnStgBackupCancel:                     "Отказ",
    btnStgBackupReplace:                    "Замяна",
    msgStgBackupImported:                   "Настройките са импортирани.",
    msgStgBackupOtherApp:                   "Този файл е експортиран от друго приложение.",
    msgStgBackupBadFile:                    "Този файл не е валиден експорт на настройки. Нищо не е променено.",
    msgStgBackupFailed:                     "Файлът не можа да бъде записан. Нищо не е променено.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Налична е нова версия:",
    btnUpdateDownload:                      "Изтегли",
    lblNewsHideForever:                     "Не показвай отново",
    btnNewsOpenLink:                        "Научете повече",
    tipNewsDismiss:                         "Затвори",
    tipNewsShow:                            "Новини",
    lblStgGeneralNews:                      "Показвай новини от yaiol",
    btnNewsClose:                           "Затвори",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Отворете или пуснете Markdown файл тук, за да го прегледате/редактирате.",
    empAppDropFile:                         "Пуснете Markdown файл тук",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Отвори Markdown файл",
    ttlOsdSaveMd:                           "Запази Markdown файл",
    ttlOsdOpenImage:                        "Изберете изображение",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Нов документ",
    tipHdrOpen:                             "Отвори Markdown файл",
    lblHdrNewDoc:                           "Създаване на нов",
    btnHdrSave:                             "Запази",
    tipHdrSave:                             "Запази",
    tipHdrSaveAs:                           "Запази като",
    tipHdrConvertFormat:                    "Конвертирай в друг формат",
    lblHdrConvertTo:                        "Конвертирай в",
    lblHdrConvertMarkup:                    "Лека маркировка",
    lblHdrConvertEbooks:                    "Електронни книги",
    lblHdrConvertWordProcessor:             "Текстообработка",
    lblHdrConvertPresentation:              "Презентация",
    lblHdrConvertTypesetting:               "Набор",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Бележник",
    lblHdrConvertOutline:                   "Конспект",
    ttlHdrConvertSave:                      "Запази конвертирания документ",
    tipHdrPrint:                            "Печат",
    tipHdrSaveHtml:                         "Запази като HTML",
    ttlHdrSaveHtml:                         "Запази като HTML",
    tipHdrSavePdf:                          "Запази като PDF",
    ttlHdrSavePdf:                          "Запази като PDF",
    tipHdrZoomOut:                          "Намали шрифта",
    tipHdrZoomIn:                           "Увеличи шрифта",
    tipHdrModeSplit:                        "Разделен изглед",
    tipHdrShowEditor:                       "Покажи редактора",
    tipHdrViewRender:                       "Покажи предварителен преглед",
    tipHdrToc:                              "Съдържание",
    tipHdrTocLevel:                         "Ограничи до ниво {n}",
    tipHdrTocCollapse:                      "Свиване",
    tipHdrTocExpand:                        "Разширяване",
    tipHdrAppearance:                       "Стил и шрифтове",
    lblHdrAppearanceStyle:                  "Стил",
    lblHdrAppearanceFontHeading:            "Заглавие",
    lblHdrAppearanceFontBody:               "Основен текст",
    lblHdrAppearanceFontCode:               "Код",
    tipHdrSettings:                         "Настройки",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Минимизиране",
    tipWinMaximize:                         "Максимизиране",
    tipWinRestore:                          "Възстановяване",
    tipWinClose:                            "Затваряне",

    tipHdrHelp:                             "Помощ",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Настройки",
    tipStgBack:                             "Назад",
    tabStgAbout:                            "За програмата",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Общи",
    lblStgGeneralLang:                      "Език",
    lblStgGeneralTheme:                     "Тема",
    btnStgGeneralThemeDark:                 "Тъмна",
    btnStgGeneralThemeLight:                "Светла",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown редактор с преглед на живо, който чете осем езика за маркиране и експортира в над 20 формата.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Алтернативен текст",
    plhDlgLinkText:                         "Текст",
    plhDlgLinkUrlOrPath:                    "URL адрес или локален път",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Търсене на изображение",
    btnDlgLinkImageModeLinked:              "Свързано",
    btnDlgLinkImageModeEmbedded:            "Вградено",
    tipDlgLinkImageFolder:                  "Изображението трябва да е в папката с документи или в подпапка.",
    lblDlgLinkRelativePath:                 "Относителен път",
    btnDlgLinkInsert:                       "Вмъкване",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Незапазени промени -",
    btnDlgUnsavedDiscard:                   "Отхвърли",
    cfmDlgUnsavedReload:                    "Презареждане? Промените ще бъдат изгубени",
    btnDlgUnsavedReload:                    "Презареди",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Удебелен (Ctrl+B)",
    tipEditorItalic:                        "Курсив (Ctrl+I)",
    tipEditorStrikethrough:                 "Зачеркнат (Ctrl+D)",
    tipEditorHeading:                       "Заглавие (Ctrl+H)",
    tipEditorBulletList:                    "Списък с точки (Ctrl+L)",
    tipEditorNumberedList:                  "Номериран списък (Ctrl+U)",
    tipEditorBlockquote:                    "Блоков цитат (Ctrl+Q)",
    tipEditorInlineCode:                    "Вграден код (Ctrl+E)",
    tipEditorCodeBlock:                     "Кодов блок (Ctrl+M)",
    tipEditorLink:                          "Връзка (Ctrl+K)",
    tipEditorImage:                         "Изображение",
    tipEditorHorizontalRule:                "Хоризонтална линия (Ctrl+R)",
    tipEditorAlignLeft:                     "Подравняване вляво",
    tipEditorAlignCenter:                   "Подравняване в центъра",
    tipEditorAlignRight:                    "Подравняване вдясно",
    tipEditorTable:                         "Вмъкни таблица",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Търсене в преглед…",
    lblPreviewNoResults:                    "0 резултата",
    tipPreviewFindPrev:                     "Предишен (Shift+Enter)",
    tipPreviewFindNext:                     "Следващ (Enter)",
    tipPreviewFindClose:                    "Затвори (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "подравняване",
    lblImagePropsWidth:                     "ширина",
    lblImagePropsHeight:                    "височина",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  gl: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Cancelar",
    lblStgBackup:                           "Configuración",
    msgStgBackupHint:                       " Garda a túa configuración e as listas nun único ficheiro para conservalas como copia de seguranza ou levalas a outro ordenador.",
    btnStgBackupExport:                     "Exportar…",
    btnStgBackupImport:                     "Importar…",
    ttlStgBackupAsk:                        "Queres importar a configuración?",
    msgStgBackupAsk:                        "A súa configuración e listas actuais serán substituídas polas do ficheiro. Consérvase unha copia das actuais no cartafol de datos da aplicación.",
    btnStgBackupCancel:                     "Cancelar",
    btnStgBackupReplace:                    "Substituír",
    msgStgBackupImported:                   "Configuración importada.",
    msgStgBackupOtherApp:                   "Este ficheiro foi exportado por outra aplicación.",
    msgStgBackupBadFile:                    "Este ficheiro non é unha exportación de configuración lexible. Non se cambiou nada.",
    msgStgBackupFailed:                     "Non se puido escribir o ficheiro. Non se cambiou nada.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Nova versión dispoñible:",
    btnUpdateDownload:                      "Descargar",
    lblNewsHideForever:                     "Non mostrar de novo",
    btnNewsOpenLink:                        "Máis información",
    tipNewsDismiss:                         "Pechar",
    tipNewsShow:                            "Novas",
    lblStgGeneralNews:                      "Mostrar noticias de yaiol",
    btnNewsClose:                           "Pechar",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Abre ou solta un ficheiro Markdown aquí para velo/editalo.",
    empAppDropFile:                         "Solta un ficheiro Markdown aquí",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Abrir ficheiro Markdown",
    ttlOsdSaveMd:                           "Gardar ficheiro Markdown",
    ttlOsdOpenImage:                        "Seleccionar imaxe",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Novo documento",
    tipHdrOpen:                             "Abrir un ficheiro Markdown",
    lblHdrNewDoc:                           "Crear un novo",
    btnHdrSave:                             "Gardar",
    tipHdrSave:                             "Gardar",
    tipHdrSaveAs:                           "Gardar como",
    tipHdrConvertFormat:                    "Converter a outro formato",
    lblHdrConvertTo:                        "Converter a",
    lblHdrConvertMarkup:                    "Marcado lixeiro",
    lblHdrConvertEbooks:                    "Libros electrónicos",
    lblHdrConvertWordProcessor:             "Procesador de texto",
    lblHdrConvertPresentation:              "Presentación",
    lblHdrConvertTypesetting:               "Composición tipográfica",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Caderno",
    lblHdrConvertOutline:                   "Esquema",
    ttlHdrConvertSave:                      "Gardar documento convertido",
    tipHdrPrint:                            "Imprimir",
    tipHdrSaveHtml:                         "Gardar como HTML",
    ttlHdrSaveHtml:                         "Gardar como HTML",
    tipHdrSavePdf:                          "Gardar como PDF",
    ttlHdrSavePdf:                          "Gardar como PDF",
    tipHdrZoomOut:                          "Diminuír o tipo de letra",
    tipHdrZoomIn:                           "Aumentar o tipo de letra",
    tipHdrModeSplit:                        "Vista dividida",
    tipHdrShowEditor:                       "Mostrar o editor",
    tipHdrViewRender:                       "Mostrar vista previa",
    tipHdrToc:                              "Táboa de contidos",
    tipHdrTocLevel:                         "Limitar ao nivel {n}",
    tipHdrTocCollapse:                      "Contraer",
    tipHdrTocExpand:                        "Expandir",
    tipHdrAppearance:                       "Estilo e tipos de letra",
    lblHdrAppearanceStyle:                  "Estilo",
    lblHdrAppearanceFontHeading:            "Cabeceira",
    lblHdrAppearanceFontBody:               "Corpo",
    lblHdrAppearanceFontCode:               "Código",
    tipHdrSettings:                         "Configuración",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimizar",
    tipWinMaximize:                         "Maximizar",
    tipWinRestore:                          "Restaurar",
    tipWinClose:                            "Pechar",

    tipHdrHelp:                             "Axuda",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Configuración",
    tipStgBack:                             "Atrás",
    tabStgAbout:                            "Acerca de",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Xeral",
    lblStgGeneralLang:                      "Idioma",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Escuro",
    btnStgGeneralThemeLight:                "Claro",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Editor de Markdown con vista previa en vivo que le oito linguaxes de marcado e exporta a máis de 20 formatos.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Texto alternativo",
    plhDlgLinkText:                         "Texto",
    plhDlgLinkUrlOrPath:                    "URL ou ruta local",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Buscar unha imaxe",
    btnDlgLinkImageModeLinked:              "Ligado",
    btnDlgLinkImageModeEmbedded:            "Incrustado",
    tipDlgLinkImageFolder:                  "A imaxe debe estar no cartafol do documento ou nun subcartafol.",
    lblDlgLinkRelativePath:                 "Ruta relativa",
    btnDlgLinkInsert:                       "Inserir",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Cambios sen gardar -",
    btnDlgUnsavedDiscard:                   "Descartar",
    cfmDlgUnsavedReload:                    "Recargar? Os cambios perderanse",
    btnDlgUnsavedReload:                    "Recargar",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Negra (Ctrl+B)",
    tipEditorItalic:                        "Cursiva (Ctrl+I)",
    tipEditorStrikethrough:                 "Tachado (Ctrl+D)",
    tipEditorHeading:                       "Título (Ctrl+H)",
    tipEditorBulletList:                    "Lista con viñetas (Ctrl+L)",
    tipEditorNumberedList:                  "Lista numerada (Ctrl+U)",
    tipEditorBlockquote:                    "Cita en bloque (Ctrl+Q)",
    tipEditorInlineCode:                    "Código en liña (Ctrl+E)",
    tipEditorCodeBlock:                     "Bloque de código (Ctrl+M)",
    tipEditorLink:                          "Ligazón (Ctrl+K)",
    tipEditorImage:                         "Imaxe",
    tipEditorHorizontalRule:                "Liña horizontal (Ctrl+R)",
    tipEditorAlignLeft:                     "Aliñar á esquerda",
    tipEditorAlignCenter:                   "Aliñar ao centro",
    tipEditorAlignRight:                    "Aliñar á dereita",
    tipEditorTable:                         "Inserir táboa",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Buscar na vista previa…",
    lblPreviewNoResults:                    "0 resultados",
    tipPreviewFindPrev:                     "Anterior (Maiús+Intro)",
    tipPreviewFindNext:                     "Seguinte (Intro)",
    tipPreviewFindClose:                    "Pechar (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "aliñamento",
    lblImagePropsWidth:                     "ancho",
    lblImagePropsHeight:                    "alto",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  hu: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Mégse",
    lblStgBackup:                           "Beállítások",
    msgStgBackupHint:                       "Egyetlen fájlba menti a beállításokat és listákat biztonsági mentésként, vagy egy másik számítógépre való átvitelhez.",
    btnStgBackupExport:                     "Exportálás…",
    btnStgBackupImport:                     "Importálás…",
    ttlStgBackupAsk:                        "Beállítások importálása?",
    msgStgBackupAsk:                        "A jelenlegi beállításait és listáit a fájlban lévők váltják fel. A jelenlegiek egy másolata az alkalmazás adatmappájában marad.",
    btnStgBackupCancel:                     "Mégse",
    btnStgBackupReplace:                    "Csere",
    msgStgBackupImported:                   "Beállítások importálva.",
    msgStgBackupOtherApp:                   "Ezt a fájlt egy másik alkalmazás exportálta.",
    msgStgBackupBadFile:                    "Ez a fájl nem egy olvasható beállítás-export. Semmi sem változott.",
    msgStgBackupFailed:                     "A fájl írása sikertelen. Semmi sem változott.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Új verzió elérhető:",
    btnUpdateDownload:                      "Letöltés",
    lblNewsHideForever:                     "Ne mutasd újra",
    btnNewsOpenLink:                        "Tudjon meg többet",
    tipNewsDismiss:                         "Bezárás",
    tipNewsShow:                            "Hírek",
    lblStgGeneralNews:                      "Hírek megjelenítése a yaiol-tól",
    btnNewsClose:                           "Bezárás",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Nyisson meg vagy ejtsen ide egy Markdown fájlt a megtekintéshez/szerkesztéshez.",
    empAppDropFile:                         "Ejtsen ide egy Markdown fájlt",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown fájl megnyitása",
    ttlOsdSaveMd:                           "Markdown fájl mentése",
    ttlOsdOpenImage:                        "Kép kiválasztása",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Új dokumentum",
    tipHdrOpen:                             "Markdown fájl megnyitása",
    lblHdrNewDoc:                           "Új létrehozása",
    btnHdrSave:                             "Mentés",
    tipHdrSave:                             "Mentés",
    tipHdrSaveAs:                           "Mentés másként",
    tipHdrConvertFormat:                    "Konvertálás más formátumba",
    lblHdrConvertTo:                        "Konvertálás",
    lblHdrConvertMarkup:                    "Könnyű jelölés",
    lblHdrConvertEbooks:                    "E-könyvek",
    lblHdrConvertWordProcessor:             "Szövegszerkesztő",
    lblHdrConvertPresentation:              "Prezentáció",
    lblHdrConvertTypesetting:               "Szedés",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Jegyzetfüzet",
    lblHdrConvertOutline:                   "Vázlat",
    ttlHdrConvertSave:                      "Konvertált dokumentum mentése",
    tipHdrPrint:                            "Nyomtatás",
    tipHdrSaveHtml:                         "Mentés HTML-ként",
    ttlHdrSaveHtml:                         "Mentés HTML-ként",
    tipHdrSavePdf:                          "Mentés PDF-ként",
    ttlHdrSavePdf:                          "Mentés PDF-ként",
    tipHdrZoomOut:                          "Betűméret csökkentése",
    tipHdrZoomIn:                           "Betűméret növelése",
    tipHdrModeSplit:                        "Osztott nézet",
    tipHdrShowEditor:                       "Szerkesztő megjelenítése",
    tipHdrViewRender:                       "Előnézet megjelenítése",
    tipHdrToc:                              "Tartalomjegyzék",
    tipHdrTocLevel:                         "Korlátozás {n}. szintre",
    tipHdrTocCollapse:                      "Összecsukás",
    tipHdrTocExpand:                        "Kibontás",
    tipHdrAppearance:                       "Stílus és betűtípusok",
    lblHdrAppearanceStyle:                  "Stílus",
    lblHdrAppearanceFontHeading:            "Címsor",
    lblHdrAppearanceFontBody:               "Törzsszöveg",
    lblHdrAppearanceFontCode:               "Kód",
    tipHdrSettings:                         "Beállítások",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Kis méretre",
    tipWinMaximize:                         "Teljes méretre",
    tipWinRestore:                          "Visszaállítás",
    tipWinClose:                            "Bezárás",

    tipHdrHelp:                             "Súgó",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Beállítások",
    tipStgBack:                             "Vissza",
    tabStgAbout:                            "Névjegy",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Általános",
    lblStgGeneralLang:                      "Nyelv",
    lblStgGeneralTheme:                     "Téma",
    btnStgGeneralThemeDark:                 "Sötét",
    btnStgGeneralThemeLight:                "Világos",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown szerkesztő élő előnézettel, amely nyolc jelölőnyelvet olvas és több mint 20 formátumba exportál.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alternatív szöveg",
    plhDlgLinkText:                         "Szöveg",
    plhDlgLinkUrlOrPath:                    "URL vagy helyi elérési út",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Kép keresése",
    btnDlgLinkImageModeLinked:              "Hivatkozott",
    btnDlgLinkImageModeEmbedded:            "Beágyazott",
    tipDlgLinkImageFolder:                  "A képnek a dokumentum mappájában vagy egy almappájában kell lennie.",
    lblDlgLinkRelativePath:                 "Relatív elérési út",
    btnDlgLinkInsert:                       "Beszúrás",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Nem mentett változtatások -",
    btnDlgUnsavedDiscard:                   "Elvetés",
    cfmDlgUnsavedReload:                    "Újratöltés? A változtatások elvesznek",
    btnDlgUnsavedReload:                    "Újratöltés",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Félkövér (Ctrl+B)",
    tipEditorItalic:                        "Dőlt (Ctrl+I)",
    tipEditorStrikethrough:                 "Áthúzott (Ctrl+D)",
    tipEditorHeading:                       "Címsor (Ctrl+H)",
    tipEditorBulletList:                    "Felsorolás (Ctrl+L)",
    tipEditorNumberedList:                  "Számozott lista (Ctrl+U)",
    tipEditorBlockquote:                    "Blokkidézet (Ctrl+Q)",
    tipEditorInlineCode:                    "Beágyazott kód (Ctrl+E)",
    tipEditorCodeBlock:                     "Kódblokk (Ctrl+M)",
    tipEditorLink:                          "Hivatkozás (Ctrl+K)",
    tipEditorImage:                         "Kép",
    tipEditorHorizontalRule:                "Vízszintes vonal (Ctrl+R)",
    tipEditorAlignLeft:                     "Balra igazítás",
    tipEditorAlignCenter:                   "Középre igazítás",
    tipEditorAlignRight:                    "Jobbra igazítás",
    tipEditorTable:                         "Táblázat beszúrása",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Keresés az előnézetben…",
    lblPreviewNoResults:                    "0 találat",
    tipPreviewFindPrev:                     "Előző (Shift+Enter)",
    tipPreviewFindNext:                     "Következő (Enter)",
    tipPreviewFindClose:                    "Bezárás (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "igazítás",
    lblImagePropsWidth:                     "szélesség",
    lblImagePropsHeight:                    "magasság",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  lt: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Atšaukti",
    lblStgBackup:                           "Nustatymai",
    msgStgBackupHint:                       "Išsaugo jūsų nustatymus ir sąrašus viename faile, kad galėtumėte turėti atsarginę kopiją arba perkelti į kitą kompiuterį.",
    btnStgBackupExport:                     "Eksportuoti…",
    btnStgBackupImport:                     "Importuoti…",
    ttlStgBackupAsk:                        "Importuoti nustatymus?",
    msgStgBackupAsk:                        "Dabartiniai jūsų nustatymai ir sąrašai bus pakeisti esančiais faile. Dabartinių kopija saugoma programėlės duomenų aplanke.",
    btnStgBackupCancel:                     "Atšaukti",
    btnStgBackupReplace:                    "Pakeisti",
    msgStgBackupImported:                   "Nustatymai importuoti.",
    msgStgBackupOtherApp:                   "Šį failą eksportavo kita programa.",
    msgStgBackupBadFile:                    "Šis failas nėra skaitomas nustatymų eksportas. Niekas nebuvo pakeista.",
    msgStgBackupFailed:                     "Nepavyko įrašyti failo. Niekas nebuvo pakeista.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Yra nauja versija:",
    btnUpdateDownload:                      "Atsisiųsti",
    lblNewsHideForever:                     "Daugiau nerodyti",
    btnNewsOpenLink:                        "Sužinoti daugiau",
    tipNewsDismiss:                         "Uždaryti",
    tipNewsShow:                            "Naujienos",
    lblStgGeneralNews:                      "Rodyti naujienas iš yaiol",
    btnNewsClose:                           "Uždaryti",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Atidarykite arba numeskite Markdown failą čia, kad peržiūrėtumėte/redaguotumėte.",
    empAppDropFile:                         "Numeskite Markdown failą čia",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Atidaryti Markdown failą",
    ttlOsdSaveMd:                           "Išsaugoti Markdown failą",
    ttlOsdOpenImage:                        "Pasirinkti paveikslėlį",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Naujas dokumentas",
    tipHdrOpen:                             "Atidaryti Markdown failą",
    lblHdrNewDoc:                           "Sukurti naują",
    btnHdrSave:                             "Išsaugoti",
    tipHdrSave:                             "Išsaugoti",
    tipHdrSaveAs:                           "Išsaugoti kaip",
    tipHdrConvertFormat:                    "Konvertuoti į kitą formatą",
    lblHdrConvertTo:                        "Konvertuoti į",
    lblHdrConvertMarkup:                    "Lengvasis žymėjimas",
    lblHdrConvertEbooks:                    "Elektroninės knygos",
    lblHdrConvertWordProcessor:             "Teksto rengyklė",
    lblHdrConvertPresentation:              "Pristatymas",
    lblHdrConvertTypesetting:               "Rinkimas",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Užrašinė",
    lblHdrConvertOutline:                   "Kontūras",
    ttlHdrConvertSave:                      "Išsaugoti konvertuotą dokumentą",
    tipHdrPrint:                            "Spausdinti",
    tipHdrSaveHtml:                         "Išsaugoti kaip HTML",
    ttlHdrSaveHtml:                         "Išsaugoti kaip HTML",
    tipHdrSavePdf:                          "Išsaugoti kaip PDF",
    ttlHdrSavePdf:                          "Išsaugoti kaip PDF",
    tipHdrZoomOut:                          "Sumažinti šrifto dydį",
    tipHdrZoomIn:                           "Padidinti šrifto dydį",
    tipHdrModeSplit:                        "Padalintas vaizdas",
    tipHdrShowEditor:                       "Rodyti redaktorių",
    tipHdrViewRender:                       "Rodyti peržiūrą",
    tipHdrToc:                              "Turinys",
    tipHdrTocLevel:                         "Apriboti iki {n} lygio",
    tipHdrTocCollapse:                      "Sutraukti",
    tipHdrTocExpand:                        "Išskleisti",
    tipHdrAppearance:                       "Stilius ir šriftai",
    lblHdrAppearanceStyle:                  "Stilius",
    lblHdrAppearanceFontHeading:            "Antraštė",
    lblHdrAppearanceFontBody:               "Pagrindinis tekstas",
    lblHdrAppearanceFontCode:               "Kodas",
    tipHdrSettings:                         "Nustatymai",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Mažinti",
    tipWinMaximize:                         "Didinti",
    tipWinRestore:                          "Atkurti",
    tipWinClose:                            "Uždaryti",

    tipHdrHelp:                             "Pagalba",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Nustatymai",
    tipStgBack:                             "Atgal",
    tabStgAbout:                            "Apie",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Bendra",
    lblStgGeneralLang:                      "Kalba",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Tamsi",
    btnStgGeneralThemeLight:                "Šviesi",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown redaktorius su tiesiogine peržiūra, skaitantis aštuonias žymėjimo kalbas ir eksportuojantis į daugiau nei 20 formatų.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alternatyvusis tekstas",
    plhDlgLinkText:                         "Tekstas",
    plhDlgLinkUrlOrPath:                    "URL arba vietinis kelias",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Ieškoti paveikslėlio",
    btnDlgLinkImageModeLinked:              "Susietas",
    btnDlgLinkImageModeEmbedded:            "Įdėtas",
    tipDlgLinkImageFolder:                  "Paveikslėlis turi būti dokumentų aplanke arba poaplankyje.",
    lblDlgLinkRelativePath:                 "Santykinis kelias",
    btnDlgLinkInsert:                       "Įterpti",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Neišsaugoti pakeitimai -",
    btnDlgUnsavedDiscard:                   "Atmesti",
    cfmDlgUnsavedReload:                    "Perkrauti? Pakeitimai bus prarasti",
    btnDlgUnsavedReload:                    "Perkrauti",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Paryškintasis (Ctrl+B)",
    tipEditorItalic:                        "Kursyvas (Ctrl+I)",
    tipEditorStrikethrough:                 "Perbrauktas (Ctrl+D)",
    tipEditorHeading:                       "Antraštė (Ctrl+H)",
    tipEditorBulletList:                    "Ženklintasis sąrašas (Ctrl+L)",
    tipEditorNumberedList:                  "Numeruotas sąrašas (Ctrl+U)",
    tipEditorBlockquote:                    "Bloko citata (Ctrl+Q)",
    tipEditorInlineCode:                    "Eilutės kodas (Ctrl+E)",
    tipEditorCodeBlock:                     "Kodo blokas (Ctrl+M)",
    tipEditorLink:                          "Nuoroda (Ctrl+K)",
    tipEditorImage:                         "Paveikslėlis",
    tipEditorHorizontalRule:                "Horizontali linija (Ctrl+R)",
    tipEditorAlignLeft:                     "Lygiuoti kairėn",
    tipEditorAlignCenter:                   "Lygiuoti centre",
    tipEditorAlignRight:                    "Lygiuoti dešinėn",
    tipEditorTable:                         "Įterpti lentelę",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Ieškoti peržiūroje…",
    lblPreviewNoResults:                    "0 rezultatų",
    tipPreviewFindPrev:                     "Ankstesnis (Shift+Enter)",
    tipPreviewFindNext:                     "Kitas (Enter)",
    tipPreviewFindClose:                    "Uždaryti (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "lygiavimas",
    lblImagePropsWidth:                     "plotis",
    lblImagePropsHeight:                    "aukštis",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  mk: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Откажи",
    lblStgBackup:                           "Поставки",
    msgStgBackupHint:                       "Ги зачувува вашите поставки и листи во една датотека, за да ја чувате како резервна копија или да ја префрлите на друг компјутер.",
    btnStgBackupExport:                     "Исклучи…",
    btnStgBackupImport:                     "Внеси…",
    ttlStgBackupAsk:                        "Да се увозат поставките?",
    msgStgBackupAsk:                        "Вашите тековни поставки и листи ќе бидат заменети со оние во датотеката. Копија од тековните се чува во папка со податоци на апликацијата.",
    btnStgBackupCancel:                     "Откажи",
    btnStgBackupReplace:                    "Замени",
    msgStgBackupImported:                   "Поставките се увезени.",
    msgStgBackupOtherApp:                   "Оваа datoteka e exportirana od druga aplikacija.",
    msgStgBackupBadFile:                    "Оваа датотека не е читлив извоз на поставки. Ништо не е сменето.",
    msgStgBackupFailed:                     "Датотеката не може да се запише. Ништо не е сменето.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Достапна е нова верзија:",
    btnUpdateDownload:                      "Преземи",
    lblNewsHideForever:                     "Не прикажувај повторно",
    btnNewsOpenLink:                        "Дознајте повеќе",
    tipNewsDismiss:                         "Затвори",
    tipNewsShow:                            "Вести",
    lblStgGeneralNews:                      "Прикажи вести од yaiol",
    btnNewsClose:                           "Затвори",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Отворете или пуштете Markdown датотека овде за да ја прегледате/уредите.",
    empAppDropFile:                         "Пуштете Markdown датотека овде",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Отвори Markdown датотека",
    ttlOsdSaveMd:                           "Зачувај Markdown датотека",
    ttlOsdOpenImage:                        "Избери слика",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Нов документ",
    tipHdrOpen:                             "Отвори Markdown датотека",
    lblHdrNewDoc:                           "Креирај ново",
    btnHdrSave:                             "Зачувај",
    tipHdrSave:                             "Зачувај",
    tipHdrSaveAs:                           "Зачувај како",
    tipHdrConvertFormat:                    "Конвертирај во друг формат",
    lblHdrConvertTo:                        "Конвертирај во",
    lblHdrConvertMarkup:                    "Лесно означување",
    lblHdrConvertEbooks:                    "Е-книги",
    lblHdrConvertWordProcessor:             "Процесор на текст",
    lblHdrConvertPresentation:              "Презентација",
    lblHdrConvertTypesetting:               "Слагање",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Бележник",
    lblHdrConvertOutline:                   "Контура",
    ttlHdrConvertSave:                      "Зачувај конвертиран документ",
    tipHdrPrint:                            "Печати",
    tipHdrSaveHtml:                         "Зачувај како HTML",
    ttlHdrSaveHtml:                         "Зачувај како HTML",
    tipHdrSavePdf:                          "Зачувај како PDF",
    ttlHdrSavePdf:                          "Зачувај како PDF",
    tipHdrZoomOut:                          "Намали фонт",
    tipHdrZoomIn:                           "Зголеми фонт",
    tipHdrModeSplit:                        "Поделен приказ",
    tipHdrShowEditor:                       "Прикажи едитор",
    tipHdrViewRender:                       "Прикажи преглед",
    tipHdrToc:                              "Содржина",
    tipHdrTocLevel:                         "Ограничи до ниво {n}",
    tipHdrTocCollapse:                      "Собери",
    tipHdrTocExpand:                        "Прошири",
    tipHdrAppearance:                       "Стил и фонтови",
    lblHdrAppearanceStyle:                  "Стил",
    lblHdrAppearanceFontHeading:            "Наслов",
    lblHdrAppearanceFontBody:               "Главен текст",
    lblHdrAppearanceFontCode:               "Код",
    tipHdrSettings:                         "Поставки",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Минимизирај",
    tipWinMaximize:                         "Максимизирај",
    tipWinRestore:                          "Врати",
    tipWinClose:                            "Затвори",

    tipHdrHelp:                             "Помош",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Поставки",
    tipStgBack:                             "Назад",
    tabStgAbout:                            "За апликацијата",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Општо",
    lblStgGeneralLang:                      "Јазик",
    lblStgGeneralTheme:                     "Тема",
    btnStgGeneralThemeDark:                 "Темна",
    btnStgGeneralThemeLight:                "Светла",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown уредувач со преглед во живо што чита осум јазици за означување и извезува во над 20 формати.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Алтернативен текст",
    plhDlgLinkText:                         "Текст",
    plhDlgLinkUrlOrPath:                    "URL или локална патека",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Пребарај слика",
    btnDlgLinkImageModeLinked:              "Поврзано",
    btnDlgLinkImageModeEmbedded:            "Вградено",
    tipDlgLinkImageFolder:                  "Сликата мора да биде во папката со документи или во потпапка.",
    lblDlgLinkRelativePath:                 "Релативна патека",
    btnDlgLinkInsert:                       "Вметни",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Незачувани промени -",
    btnDlgUnsavedDiscard:                   "Отфрли",
    cfmDlgUnsavedReload:                    "Повторно вчитување? Промените ќе се изгубат",
    btnDlgUnsavedReload:                    "Повторно вчитај",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Задебелено (Ctrl+B)",
    tipEditorItalic:                        "Курзив (Ctrl+I)",
    tipEditorStrikethrough:                 "Прецртано (Ctrl+D)",
    tipEditorHeading:                       "Наслов (Ctrl+H)",
    tipEditorBulletList:                    "Список со точки (Ctrl+L)",
    tipEditorNumberedList:                  "Нумерирана листа (Ctrl+U)",
    tipEditorBlockquote:                    "Блок цитат (Ctrl+Q)",
    tipEditorInlineCode:                    "Вграден код (Ctrl+E)",
    tipEditorCodeBlock:                     "Код блок (Ctrl+M)",
    tipEditorLink:                          "Врска (Ctrl+K)",
    tipEditorImage:                         "Слика",
    tipEditorHorizontalRule:                "Хоризонтална линија (Ctrl+R)",
    tipEditorAlignLeft:                     "Порамни лево",
    tipEditorAlignCenter:                   "Порамни центар",
    tipEditorAlignRight:                    "Порамни десно",
    tipEditorTable:                         "Вметни табела",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Најди во преглед…",
    lblPreviewNoResults:                    "0 резултати",
    tipPreviewFindPrev:                     "Претходно (Shift+Enter)",
    tipPreviewFindNext:                     "Следно (Enter)",
    tipPreviewFindClose:                    "Затвори (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "порамнување",
    lblImagePropsWidth:                     "ширина",
    lblImagePropsHeight:                    "висина",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  sr: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Откажи",
    lblStgBackup:                           "Подешавања",
    msgStgBackupHint:                       "Чува ваша подешавања и листе у једној датотеци, ради чувања као резервне копије или преноса на други рачунар.",
    btnStgBackupExport:                     "Извези…",
    btnStgBackupImport:                     "Увези…",
    ttlStgBackupAsk:                        "Увести подешавања?",
    msgStgBackupAsk:                        "Vaša trenutna podešavanja i liste biće zamenjeni onima u datoteci. Kopija trenutnih je sačuvana u fascikli sa podacima aplikacije.",
    btnStgBackupCancel:                     "Otkaži",
    btnStgBackupReplace:                    "Zameni",
    msgStgBackupImported:                   "Podešavanja uvezena.",
    msgStgBackupOtherApp:                   "Ову датотеку је извезла друга апликација.",
    msgStgBackupBadFile:                    "Ова датотека није читљив извоз подешавања. Ништа није промењено.",
    msgStgBackupFailed:                     "Није могуће уписати датотеку. Ништа није промењено.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Доступна је нова верзија:",
    btnUpdateDownload:                      "Преузми",
    lblNewsHideForever:                     "Не приказуј поново",
    btnNewsOpenLink:                        "Сазнајте више",
    tipNewsDismiss:                         "Затвори",
    tipNewsShow:                            "Вести",
    lblStgGeneralNews:                      "Прикажи вести из yaiol",
    btnNewsClose:                           "Затвори",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Отворите или превуците Markdown датотеку овде да бисте је прегледали/уредили.",
    empAppDropFile:                         "Превуците Markdown датотеку овде",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Отвори Markdown датотеку",
    ttlOsdSaveMd:                           "Сачувај Markdown датотеку",
    ttlOsdOpenImage:                        "Изабери слику",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Нови документ",
    tipHdrOpen:                             "Отвори Markdown датотеку",
    lblHdrNewDoc:                           "Креирај ново",
    btnHdrSave:                             "Сачувај",
    tipHdrSave:                             "Сачувај",
    tipHdrSaveAs:                           "Сачувај као",
    tipHdrConvertFormat:                    "Конвертуј у други формат",
    lblHdrConvertTo:                        "Конвертуј у",
    lblHdrConvertMarkup:                    "Лако означавање",
    lblHdrConvertEbooks:                    "Е-књиге",
    lblHdrConvertWordProcessor:             "Процесор текста",
    lblHdrConvertPresentation:              "Презентација",
    lblHdrConvertTypesetting:               "Слог",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Бележница",
    lblHdrConvertOutline:                   "Обрис",
    ttlHdrConvertSave:                      "Сачувај конвертовани документ",
    tipHdrPrint:                            "Штампај",
    tipHdrSaveHtml:                         "Сачувај као HTML",
    ttlHdrSaveHtml:                         "Сачувај као HTML",
    tipHdrSavePdf:                          "Сачувај као PDF",
    ttlHdrSavePdf:                          "Сачувај као PDF",
    tipHdrZoomOut:                          "Смањи фонт",
    tipHdrZoomIn:                           "Повећај фонт",
    tipHdrModeSplit:                        "Подељени приказ",
    tipHdrShowEditor:                       "Прикажи едитор",
    tipHdrViewRender:                       "Прикажи преглед",
    tipHdrToc:                              "Садржај",
    tipHdrTocLevel:                         "Ограничи на ниво {n}",
    tipHdrTocCollapse:                      "Сажми",
    tipHdrTocExpand:                        "Прошири",
    tipHdrAppearance:                       "Стил и фонтови",
    lblHdrAppearanceStyle:                  "Стил",
    lblHdrAppearanceFontHeading:            "Наслов",
    lblHdrAppearanceFontBody:               "Основни текст",
    lblHdrAppearanceFontCode:               "Код",
    tipHdrSettings:                         "Подешавања",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Минимизуј",
    tipWinMaximize:                         "Максимизуј",
    tipWinRestore:                          "Врати",
    tipWinClose:                            "Затвори",

    tipHdrHelp:                             "Помоћ",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Подешавања",
    tipStgBack:                             "Назад",
    tabStgAbout:                            "О апликацији",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Опште",
    lblStgGeneralLang:                      "Језик",
    lblStgGeneralTheme:                     "Тема",
    btnStgGeneralThemeDark:                 "Тамна",
    btnStgGeneralThemeLight:                "Светла",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Маркдаун уређивач са прегледом уживо који чита осам језика за означавање и извози у преко 20 формата.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Алтернативни текст",
    plhDlgLinkText:                         "Текст",
    plhDlgLinkUrlOrPath:                    "URL или локална путања",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Потражи слику",
    btnDlgLinkImageModeLinked:              "Повезано",
    btnDlgLinkImageModeEmbedded:            "Уграђено",
    tipDlgLinkImageFolder:                  "Слика мора бити у фасцикли документа или подфасцикли.",
    lblDlgLinkRelativePath:                 "Релативна путања",
    btnDlgLinkInsert:                       "Уметни",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Несачуване измене -",
    btnDlgUnsavedDiscard:                   "Одбаци",
    cfmDlgUnsavedReload:                    "Поново учитати? Измене ће бити изгубљене",
    btnDlgUnsavedReload:                    "Поново учитај",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Подебљано (Ctrl+B)",
    tipEditorItalic:                        "Курзив (Ctrl+I)",
    tipEditorStrikethrough:                 "Прецртано (Ctrl+D)",
    tipEditorHeading:                       "Наслов (Ctrl+H)",
    tipEditorBulletList:                    "Листа са симболима (Ctrl+L)",
    tipEditorNumberedList:                  "Нумерисана листа (Ctrl+U)",
    tipEditorBlockquote:                    "Блок цитат (Ctrl+Q)",
    tipEditorInlineCode:                    "Уграђени код (Ctrl+E)",
    tipEditorCodeBlock:                     "Блок кода (Ctrl+M)",
    tipEditorLink:                          "Веза (Ctrl+K)",
    tipEditorImage:                         "Слика",
    tipEditorHorizontalRule:                "Хоризонтална линија (Ctrl+R)",
    tipEditorAlignLeft:                     "Поравнај лево",
    tipEditorAlignCenter:                   "Поравнај по средини",
    tipEditorAlignRight:                    "Поравнај десно",
    tipEditorTable:                         "Уметни табелу",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Пронађи у прегледу…",
    lblPreviewNoResults:                    "0 резултата",
    tipPreviewFindPrev:                     "Претходно (Shift+Enter)",
    tipPreviewFindNext:                     "Следеће (Enter)",
    tipPreviewFindClose:                    "Затвори (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "поравнање",
    lblImagePropsWidth:                     "ширина",
    lblImagePropsHeight:                    "висина",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  sk: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Zrušiť",
    lblStgBackup:                           "Nastavenia",
    msgStgBackupHint:                       "Uloží vaše nastavenia a zoznamy do jedného súboru ako zálohu alebo na prenesenie do iného počítača.",
    btnStgBackupExport:                     "Exportovať…",
    btnStgBackupImport:                     "Importovať…",
    ttlStgBackupAsk:                        "Importovať nastavenia?",
    msgStgBackupAsk:                        "Vaše aktuálne nastavenia a zoznamy budú nahradené tými v súbore. Kópia aktuálnych nastavení je uložená v dátovom priečinku aplikácie.",
    btnStgBackupCancel:                     "Zrušiť",
    btnStgBackupReplace:                    "Nahradiť",
    msgStgBackupImported:                   "Nastavenia boli importované.",
    msgStgBackupOtherApp:                   "Tento súbor bol exportovaný inou aplikáciou.",
    msgStgBackupBadFile:                    "Tento súbor nie je čitateľným exportom nastavení. Nic nebolo zmenené.",
    msgStgBackupFailed:                     "Súbor sa nepodarilo zapísať. Nic nebolo zmenené.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "K dispozícii je nová verzia:",
    btnUpdateDownload:                      "Stiahnuť",
    lblNewsHideForever:                     "Nezobrazovať znova",
    btnNewsOpenLink:                        "Zistiť viac",
    tipNewsDismiss:                         "Zavrieť",
    tipNewsShow:                            "Správy",
    lblStgGeneralNews:                      "Zobrazovať správy z yaiol",
    btnNewsClose:                           "Zavrieť",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Otvorte alebo presuňte Markdown súbor sem na zobrazenie/úpravu.",
    empAppDropFile:                         "Presuňte Markdown súbor sem",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Otvoriť Markdown súbor",
    ttlOsdSaveMd:                           "Uložiť Markdown súbor",
    ttlOsdOpenImage:                        "Vybrať obrázok",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Nový dokument",
    tipHdrOpen:                             "Otvoriť Markdown súbor",
    lblHdrNewDoc:                           "Vytvoriť nový",
    btnHdrSave:                             "Uložiť",
    tipHdrSave:                             "Uložiť",
    tipHdrSaveAs:                           "Uložiť ako",
    tipHdrConvertFormat:                    "Konvertovať do iného formátu",
    lblHdrConvertTo:                        "Konvertovať do",
    lblHdrConvertMarkup:                    "Ľahké značkovanie",
    lblHdrConvertEbooks:                    "E-knihy",
    lblHdrConvertWordProcessor:             "Textový procesor",
    lblHdrConvertPresentation:              "Prezentácia",
    lblHdrConvertTypesetting:               "Sadzba",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Zápisník",
    lblHdrConvertOutline:                   "Osnova",
    ttlHdrConvertSave:                      "Uložiť konvertovaný dokument",
    tipHdrPrint:                            "Tlačiť",
    tipHdrSaveHtml:                         "Uložiť ako HTML",
    ttlHdrSaveHtml:                         "Uložiť ako HTML",
    tipHdrSavePdf:                          "Uložiť ako PDF",
    ttlHdrSavePdf:                          "Uložiť ako PDF",
    tipHdrZoomOut:                          "Zmenšiť písmo",
    tipHdrZoomIn:                           "Zväčšiť písmo",
    tipHdrModeSplit:                        "Rozdelený pohľad",
    tipHdrShowEditor:                       "Zobraziť editor",
    tipHdrViewRender:                       "Zobraziť náhľad",
    tipHdrToc:                              "Obsah",
    tipHdrTocLevel:                         "Obmedziť na úroveň {n}",
    tipHdrTocCollapse:                      "Zbaliť",
    tipHdrTocExpand:                        "Rozbaliť",
    tipHdrAppearance:                       "Štýl a písma",
    lblHdrAppearanceStyle:                  "Štýl",
    lblHdrAppearanceFontHeading:            "Nadpis",
    lblHdrAppearanceFontBody:               "Text",
    lblHdrAppearanceFontCode:               "Kód",
    tipHdrSettings:                         "Nastavenia",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Minimalizovať",
    tipWinMaximize:                         "Maximalizovať",
    tipWinRestore:                          "Obnoviť",
    tipWinClose:                            "Zavrieť",

    tipHdrHelp:                             "Pomoc",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Nastavenia",
    tipStgBack:                             "Späť",
    tabStgAbout:                            "O aplikácii",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Všeobecné",
    lblStgGeneralLang:                      "Jazyk",
    lblStgGeneralTheme:                     "Motív",
    btnStgGeneralThemeDark:                 "Tmavý",
    btnStgGeneralThemeLight:                "Svetlý",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Editor Markdown so živým náhľadom, ktorý číta osem značkovacích jazykov a exportuje do viac ako 20 formátov.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alternatívny text",
    plhDlgLinkText:                         "Text",
    plhDlgLinkUrlOrPath:                    "URL alebo lokálna cesta",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Vyhľadať obrázok",
    btnDlgLinkImageModeLinked:              "Prepojené",
    btnDlgLinkImageModeEmbedded:            "Vložené",
    tipDlgLinkImageFolder:                  "Obrázok musí byť v priečinku dokumentu alebo v podpriečinku.",
    lblDlgLinkRelativePath:                 "Relatívna cesta",
    btnDlgLinkInsert:                       "Vložiť",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Neuložené zmeny -",
    btnDlgUnsavedDiscard:                   "Zahodiť",
    cfmDlgUnsavedReload:                    "Znovu načítať? Zmeny budú stratené",
    btnDlgUnsavedReload:                    "Znovu načítať",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Tučné (Ctrl+B)",
    tipEditorItalic:                        "Kurzíva (Ctrl+I)",
    tipEditorStrikethrough:                 "Prečiarknuté (Ctrl+D)",
    tipEditorHeading:                       "Nadpis (Ctrl+H)",
    tipEditorBulletList:                    "Zoznam s odrážkami (Ctrl+L)",
    tipEditorNumberedList:                  "Číslovaný zoznam (Ctrl+U)",
    tipEditorBlockquote:                    "Bloková citácia (Ctrl+Q)",
    tipEditorInlineCode:                    "Vložený kód (Ctrl+E)",
    tipEditorCodeBlock:                     "Blok kódu (Ctrl+M)",
    tipEditorLink:                          "Odkaz (Ctrl+K)",
    tipEditorImage:                         "Obrázok",
    tipEditorHorizontalRule:                "Vodorovná čiara (Ctrl+R)",
    tipEditorAlignLeft:                     "Zarovnať vľavo",
    tipEditorAlignCenter:                   "Zarovnať na stred",
    tipEditorAlignRight:                    "Zarovnať vpravo",
    tipEditorTable:                         "Vložiť tabuľku",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Nájsť v ukážke…",
    lblPreviewNoResults:                    "0 výsledkov",
    tipPreviewFindPrev:                     "Predchádzajúci (Shift+Enter)",
    tipPreviewFindNext:                     "Ďalší (Enter)",
    tipPreviewFindClose:                    "Zavrieť (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "zarovnanie",
    lblImagePropsWidth:                     "šírka",
    lblImagePropsHeight:                    "výška",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  sl: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Prekliči",
    lblStgBackup:                           "Nastavitve",
    msgStgBackupHint:                       "Shrani vaše nastavitve in sezname v eno datoteko za uporabo kot varnostno kopijo ali prenos na drug računalnik.",
    btnStgBackupExport:                     "Izvozi…",
    btnStgBackupImport:                     "Uvozi…",
    ttlStgBackupAsk:                        "Uvozi nastavitve?",
    msgStgBackupAsk:                        "Vaše trenutne nastavitve in seznami bodo nadomeščeni s tistimi v datoteki. Kopija trenutnih je shranjena v mapi s podatki aplikacije.",
    btnStgBackupCancel:                     "Prekliči",
    btnStgBackupReplace:                    "Zamenjaj",
    msgStgBackupImported:                   "Nastavitve uvožene.",
    msgStgBackupOtherApp:                   "To datoteko je izvozila druga aplikacija.",
    msgStgBackupBadFile:                    "Ta datoteka ni berljiv izvoz nastavitev. Nič ni bilo spremenjeno.",
    msgStgBackupFailed:                     "Datoteke ni mogoče zapisati. Nič ni bilo spremenjeno.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Na voljo je nova različica:",
    btnUpdateDownload:                      "Prenesi",
    lblNewsHideForever:                     "Ne prikazuj več",
    btnNewsOpenLink:                        "Več o tem",
    tipNewsDismiss:                         "Zapri",
    tipNewsShow:                            "Novice",
    lblStgGeneralNews:                      "Prikaži novice iz yaiol",
    btnNewsClose:                           "Zapri",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Odprite ali spustite datoteko Markdown sem za ogled/urejanje.",
    empAppDropFile:                         "Spustite datoteko Markdown sem",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Odpri datoteko Markdown",
    ttlOsdSaveMd:                           "Shrani datoteko Markdown",
    ttlOsdOpenImage:                        "Izberi sliko",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Nov dokument",
    tipHdrOpen:                             "Odpri datoteko Markdown",
    lblHdrNewDoc:                           "Ustvari novo",
    btnHdrSave:                             "Shrani",
    tipHdrSave:                             "Shrani",
    tipHdrSaveAs:                           "Shrani kot",
    tipHdrConvertFormat:                    "Pretvori v drug format",
    lblHdrConvertTo:                        "Pretvori v",
    lblHdrConvertMarkup:                    "Lahko označevanje",
    lblHdrConvertEbooks:                    "E-knjige",
    lblHdrConvertWordProcessor:             "Urejevalnik besedil",
    lblHdrConvertPresentation:              "Predstavitev",
    lblHdrConvertTypesetting:               "Stavba",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Beležnica",
    lblHdrConvertOutline:                   "Oris",
    ttlHdrConvertSave:                      "Shrani pretvorjen dokument",
    tipHdrPrint:                            "Natisni",
    tipHdrSaveHtml:                         "Shrani kot HTML",
    ttlHdrSaveHtml:                         "Shrani kot HTML",
    tipHdrSavePdf:                          "Shrani kot PDF",
    ttlHdrSavePdf:                          "Shrani kot PDF",
    tipHdrZoomOut:                          "Zmanjšaj pisavo",
    tipHdrZoomIn:                           "Povečaj pisavo",
    tipHdrModeSplit:                        "Razdeljen pogled",
    tipHdrShowEditor:                       "Prikaži urejevalnik",
    tipHdrViewRender:                       "Prikaži predogled",
    tipHdrToc:                              "Kazalo vsebine",
    tipHdrTocLevel:                         "Omeji na raven {n}",
    tipHdrTocCollapse:                      "Strni",
    tipHdrTocExpand:                        "Razširi",
    tipHdrAppearance:                       "Slog in pisave",
    lblHdrAppearanceStyle:                  "Slog",
    lblHdrAppearanceFontHeading:            "Naslov",
    lblHdrAppearanceFontBody:               "Besedilo",
    lblHdrAppearanceFontCode:               "Koda",
    tipHdrSettings:                         "Nastavitve",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Pomanjšaj",
    tipWinMaximize:                         "Povečaj",
    tipWinRestore:                          "Obnovi",
    tipWinClose:                            "Zapri",

    tipHdrHelp:                             "Pomoč",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Nastavitve",
    tipStgBack:                             "Nazaj",
    tabStgAbout:                            "O programu",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Splošno",
    lblStgGeneralLang:                      "Jezik",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Temna",
    btnStgGeneralThemeLight:                "Svetla",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Urejevalnik Markdown z živim predogledom, ki bere osem označevalnih jezikov in izvaža v več kot 20 formatov.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Nadomestno besedilo",
    plhDlgLinkText:                         "Besedilo",
    plhDlgLinkUrlOrPath:                    "URL ali lokalna pot",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Poišči sliko",
    btnDlgLinkImageModeLinked:              "Povezano",
    btnDlgLinkImageModeEmbedded:            "Vdelano",
    tipDlgLinkImageFolder:                  "Slika mora biti v mapi dokumenta ali podmapi.",
    lblDlgLinkRelativePath:                 "Relativna pot",
    btnDlgLinkInsert:                       "Vstavi",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Neshranjene spremembe -",
    btnDlgUnsavedDiscard:                   "Zavrzi",
    cfmDlgUnsavedReload:                    "Znova naloži? Spremembe bodo izgubljene",
    btnDlgUnsavedReload:                    "Znova naloži",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Krepko (Ctrl+B)",
    tipEditorItalic:                        "Ležeče (Ctrl+I)",
    tipEditorStrikethrough:                 "Prečrtano (Ctrl+D)",
    tipEditorHeading:                       "Naslov (Ctrl+H)",
    tipEditorBulletList:                    "Seznam z oznakami (Ctrl+L)",
    tipEditorNumberedList:                  "Oštevilčen seznam (Ctrl+U)",
    tipEditorBlockquote:                    "Blokovna navedba (Ctrl+Q)",
    tipEditorInlineCode:                    "Vrstična koda (Ctrl+E)",
    tipEditorCodeBlock:                     "Blok kode (Ctrl+M)",
    tipEditorLink:                          "Povezava (Ctrl+K)",
    tipEditorImage:                         "Slika",
    tipEditorHorizontalRule:                "Vodoravna črta (Ctrl+R)",
    tipEditorAlignLeft:                     "Poravnaj levo",
    tipEditorAlignCenter:                   "Poravnaj na sredino",
    tipEditorAlignRight:                    "Poravnaj desno",
    tipEditorTable:                         "Vstavi tabelo",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Najdi v predogledu…",
    lblPreviewNoResults:                    "0 rezultatov",
    tipPreviewFindPrev:                     "Prejšnji (Shift+Enter)",
    tipPreviewFindNext:                     "Naslednje (Enter)",
    tipPreviewFindClose:                    "Zapri (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "poravnava",
    lblImagePropsWidth:                     "širina",
    lblImagePropsHeight:                    "višina",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  ta: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "ரத்துசெய்",
    lblStgBackup:                           "அமைப்புகள்",
    msgStgBackupHint:                       "காப்புப்பிரதியாக வைத்திருக்க அல்லது பிற கணினிக்கு மாற்ற உங்கள் அமைப்புகளையும் பட்டியல்களையும் ஒரே கோப்பில் சேமிக்கிறது.",
    btnStgBackupExport:                     "ஏற்றுமதி…",
    btnStgBackupImport:                     "இறக்குமதி…",
    ttlStgBackupAsk:                        "அமைப்புகளை இறக்குமதி செய்யவா?",
    msgStgBackupAsk:                        "உங்கள் தற்போதைய அமைப்புகளும் பட்டியல்களும் கோப்பில் உள்ளவைகளால் மாற்றப்படும். தற்போதையவற்றின் நகல் ஆப்ஸின் தரவு கோப்புறையில் சேமிக்கப்படும்.",
    btnStgBackupCancel:                     "ரத்துசெய்",
    btnStgBackupReplace:                    "மாற்று",
    msgStgBackupImported:                   "அமைப்புகள் இறக்குமதி செய்யப்பட்டன.",
    msgStgBackupOtherApp:                   "இந்த கோப்பு மற்றொரு பயன்பாட்டால் ஏற்றுமதி செய்யப்பட்டது.",
    msgStgBackupBadFile:                    "இந்த கோப்பு படிக்கக்கூடிய அமைப்புகளின் ஏற்றுமதி அல்ல. எதுவும் மாற்றப்படவில்லை.",
    msgStgBackupFailed:                     "கோப்பை எழுத முடியவில்லை. எதுவும் மாற்றப்படவில்லை.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "புதிய பதிப்பு உள்ளது:",
    btnUpdateDownload:                      "பதிவிறக்கு",
    lblNewsHideForever:                     "மீண்டும் காட்டாதே",
    btnNewsOpenLink:                        "மேலும் அறிக",
    tipNewsDismiss:                         "மூடு",
    tipNewsShow:                            "செய்திகள்",
    lblStgGeneralNews:                      "yaiol இலிருந்து செய்திகளைக் காட்டு",
    btnNewsClose:                           "மூடு",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "காண/திருத்த Markdown கோப்பை இங்கே திறக்கவும் அல்லது இழுக்கவும்.",
    empAppDropFile:                         "Markdown கோப்பை இங்கே இழுக்கவும்",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown கோப்பைத் திறக்கவும்",
    ttlOsdSaveMd:                           "Markdown கோப்பை சேமிக்கவும்",
    ttlOsdOpenImage:                        "படத்தைத் தேர்ந்தெடு",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "புதிய ஆவணம்",
    tipHdrOpen:                             "Markdown கோப்பைத் திறக்கவும்",
    lblHdrNewDoc:                           "புதியதை உருவாக்கு",
    btnHdrSave:                             "சேமி",
    tipHdrSave:                             "சேமி",
    tipHdrSaveAs:                           "இவ்வாறு சேமி",
    tipHdrConvertFormat:                    "மற்றொரு வடிவமைப்பிற்கு மாற்றவும்",
    lblHdrConvertTo:                        "இதற்கு மாற்று",
    lblHdrConvertMarkup:                    "எளிதான குறியீடு",
    lblHdrConvertEbooks:                    "மின்னூல்கள்",
    lblHdrConvertWordProcessor:             "சொல் செயலி",
    lblHdrConvertPresentation:              "காட்சிப்படுத்தல்",
    lblHdrConvertTypesetting:               "அச்சுக்கோர்ப்பு",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "நோட்புக்",
    lblHdrConvertOutline:                   "அவுட்லைன்",
    ttlHdrConvertSave:                      "மாற்றப்பட்ட ஆவணத்தை சேமி",
    tipHdrPrint:                            "அச்சிடு",
    tipHdrSaveHtml:                         "HTML ஆக சேமி",
    ttlHdrSaveHtml:                         "HTML ஆக சேமி",
    tipHdrSavePdf:                          "PDF ஆக சேமி",
    ttlHdrSavePdf:                          "PDF ஆக சேமி",
    tipHdrZoomOut:                          "எழுத்துரு அளவை குறைக்கவும்",
    tipHdrZoomIn:                           "எழுத்துரு அளவை அதிகரிக்கவும்",
    tipHdrModeSplit:                        "பிரிந்த காட்சி",
    tipHdrShowEditor:                       "எடிட்டரைக் காட்டு",
    tipHdrViewRender:                       "முன்னோட்டம் காட்டு",
    tipHdrToc:                              "உள்ளடக்க அட்டவணை",
    tipHdrTocLevel:                         "நிலை {n} வரை வரம்பு",
    tipHdrTocCollapse:                      "சுருக்கு",
    tipHdrTocExpand:                        "விரி",
    tipHdrAppearance:                       "பாணி மற்றும் எழுத்துருக்கள்",
    lblHdrAppearanceStyle:                  "பாணி",
    lblHdrAppearanceFontHeading:            "தலைப்பு",
    lblHdrAppearanceFontBody:               "உள்ளடக்கம்",
    lblHdrAppearanceFontCode:               "குறியீடு",
    tipHdrSettings:                         "அமைப்புகள்",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "சுருக்கு",
    tipWinMaximize:                         "பெரிதாக்கு",
    tipWinRestore:                          "மீட்டமை",
    tipWinClose:                            "மூடு",

    tipHdrHelp:                             "உதவி",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "அமைப்புகள்",
    tipStgBack:                             "பின்செல்",
    tabStgAbout:                            "பற்றி",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "பொது",
    lblStgGeneralLang:                      "மொழி",
    lblStgGeneralTheme:                     "தீம்",
    btnStgGeneralThemeDark:                 "இருள்",
    btnStgGeneralThemeLight:                "ஒளி",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "லைவ் முன்னோட்டத்துடன் கூடிய மார்க் டவுன் எடிட்டர், எட்டு மார்க்அப் மொழிகளைப் படித்து 20+ வடிவங்களுக்கு ஏற்றுமதி செய்கிறது.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "மாற்று உரை",
    plhDlgLinkText:                         "உரை",
    plhDlgLinkUrlOrPath:                    "URL அல்லது உள்ளூர் பாதை",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "படத்தைத் தேடு",
    btnDlgLinkImageModeLinked:              "இணைக்கப்பட்டது",
    btnDlgLinkImageModeEmbedded:            "உட்பொதிக்கப்பட்டது",
    tipDlgLinkImageFolder:                  "படம் ஆவண கோப்புறையிலோ அல்லது துணை கோப்புறையிலோ இருக்க வேண்டும்.",
    lblDlgLinkRelativePath:                 "சார்புப் பாதை",
    btnDlgLinkInsert:                       "செருகு",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "சேமிக்கப்படாத மாற்றங்கள் -",
    btnDlgUnsavedDiscard:                   "நிராகரி",
    cfmDlgUnsavedReload:                    "மீண்டும் ஏற்றவா? மாற்றங்கள் இழக்கப்படும்",
    btnDlgUnsavedReload:                    "மீண்டும் ஏற்று",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "தடித்த (Ctrl+B)",
    tipEditorItalic:                        "சாய்வு (Ctrl+I)",
    tipEditorStrikethrough:                 "குறுக்குக் கோடு (Ctrl+D)",
    tipEditorHeading:                       "தலைப்பு (Ctrl+H)",
    tipEditorBulletList:                    "புல்லட் பட்டியல் (Ctrl+L)",
    tipEditorNumberedList:                  "எண் பட்டியல் (Ctrl+U)",
    tipEditorBlockquote:                    "மேற்கோள் தொகுதி (Ctrl+Q)",
    tipEditorInlineCode:                    "உள்ளமை குறியீடு (Ctrl+E)",
    tipEditorCodeBlock:                     "குறியீடு தொகுதி (Ctrl+M)",
    tipEditorLink:                          "இணைப்பு (Ctrl+K)",
    tipEditorImage:                         "படம்",
    tipEditorHorizontalRule:                "கிடைமட்ட வரி (Ctrl+R)",
    tipEditorAlignLeft:                     "இடதுபுறம் சீரமை",
    tipEditorAlignCenter:                   "மையத்தில் சீரமை",
    tipEditorAlignRight:                    "வலதுபுறம் சீரமை",
    tipEditorTable:                         "அட்டவணையைச் செருகு",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "முன்னோட்டத்தில் தேடு…",
    lblPreviewNoResults:                    "0 முடிவுகள்",
    tipPreviewFindPrev:                     "முந்தையது (Shift+Enter)",
    tipPreviewFindNext:                     "அடுத்தது (Enter)",
    tipPreviewFindClose:                    "மூடு (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "சீரமைப்பு",
    lblImagePropsWidth:                     "அகலம்",
    lblImagePropsHeight:                    "உயரம்",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  hi: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "रद्द करें",
    lblStgBackup:                           "सेटिंग्स",
    msgStgBackupHint:                       "बैकअप के रूप में रखने या दूसरे कंप्यूटर पर ले जाने के लिए आपकी सेटिंग और सूचियों को एक फ़ाइल में सहेजता है।",
    btnStgBackupExport:                     "निर्यात करें…",
    btnStgBackupImport:                     "आयात करें…",
    ttlStgBackupAsk:                        "सेटिंग्स आयात करें?",
    msgStgBackupAsk:                        "आपकी वर्तमान सेटिंग्स और सूचियों को फ़ाइल में मौजूद सेटिंग्स से बदल दिया जाएगा। वर्तमान सेटिंग्स की एक प्रति ऐप के डेटा फ़ोल्डर में रखी गई है।",
    btnStgBackupCancel:                     "रद्द करें",
    btnStgBackupReplace:                    "बदलें",
    msgStgBackupImported:                   "सेटिंग्स आयात की गईं।",
    msgStgBackupOtherApp:                   "यह फ़ाइल किसी अन्य ऐप द्वारा निर्यात की गई थी।",
    msgStgBackupBadFile:                    "यह फ़ाइल पढ़ने योग्य सेटिंग्स निर्यात नहीं है। कुछ भी बदला नहीं गया।",
    msgStgBackupFailed:                     "फ़ाइल लिखी नहीं जा सकी। कुछ भी बदला नहीं गया।",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "नया संस्करण उपलब्ध है:",
    btnUpdateDownload:                      "डाउनलोड करें",
    lblNewsHideForever:                     "दोबारा न दिखाएँ",
    btnNewsOpenLink:                        "और जानें",
    tipNewsDismiss:                         "बंद करें",
    tipNewsShow:                            "समाचार",
    lblStgGeneralNews:                      "yaiol से समाचार दिखाएँ",
    btnNewsClose:                           "बंद करें",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "देखने/संपादित करने के लिए Markdown फ़ाइल यहाँ खोलें या छोड़ें।",
    empAppDropFile:                         "Markdown फ़ाइल यहाँ छोड़ें",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown फ़ाइल खोलें",
    ttlOsdSaveMd:                           "Markdown फ़ाइल सहेजें",
    ttlOsdOpenImage:                        "छवि चुनें",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "नया दस्तावेज़",
    tipHdrOpen:                             "Markdown फ़ाइल खोलें",
    lblHdrNewDoc:                           "नया बनाएँ",
    btnHdrSave:                             "सहेजें",
    tipHdrSave:                             "सहेजें",
    tipHdrSaveAs:                           "इस रूप में सहेजें",
    tipHdrConvertFormat:                    "दूसरे प्रारूप में बदलें",
    lblHdrConvertTo:                        "इसमें बदलें",
    lblHdrConvertMarkup:                    "हल्का मार्कअप",
    lblHdrConvertEbooks:                    "ई-पुस्तकें",
    lblHdrConvertWordProcessor:             "वर्ड प्रोसेसर",
    lblHdrConvertPresentation:              "प्रस्तुति",
    lblHdrConvertTypesetting:               "अक्षर संयोजन",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "नोटबुक",
    lblHdrConvertOutline:                   "रूपरेखा",
    ttlHdrConvertSave:                      "परिवर्तित दस्तावेज़ सहेजें",
    tipHdrPrint:                            "प्रिंट करें",
    tipHdrSaveHtml:                         "HTML के रूप में सहेजें",
    ttlHdrSaveHtml:                         "HTML के रूप में सहेजें",
    tipHdrSavePdf:                          "PDF के रूप में सहेजें",
    ttlHdrSavePdf:                          "PDF के रूप में सहेजें",
    tipHdrZoomOut:                          "फ़ॉन्ट आकार घटाएं",
    tipHdrZoomIn:                           "फ़ॉन्ट आकार बढ़ाएं",
    tipHdrModeSplit:                        "विभाजित दृश्य",
    tipHdrShowEditor:                       "संपादक दिखाएं",
    tipHdrViewRender:                       "पूर्वावलोकन दिखाएं",
    tipHdrToc:                              "सामग्री तालिका",
    tipHdrTocLevel:                         "स्तर {n} तक सीमित करें",
    tipHdrTocCollapse:                      "संक्षिप्त करें",
    tipHdrTocExpand:                        "विस्तृत करें",
    tipHdrAppearance:                       "शैली और फ़ॉन्ट",
    lblHdrAppearanceStyle:                  "शैली",
    lblHdrAppearanceFontHeading:            "शीर्षक",
    lblHdrAppearanceFontBody:               "मुख्य पाठ",
    lblHdrAppearanceFontCode:               "कोड",
    tipHdrSettings:                         "सेटिंग्स",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "छोटा करें",
    tipWinMaximize:                         "बड़ा करें",
    tipWinRestore:                          "पुनर्स्थापित करें",
    tipWinClose:                            "बंद करें",

    tipHdrHelp:                             "सहायता",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "सेटिंग्स",
    tipStgBack:                             "वापस",
    tabStgAbout:                            "के बारे में",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "सामान्य",
    lblStgGeneralLang:                      "भाषा",
    lblStgGeneralTheme:                     "थीम",
    btnStgGeneralThemeDark:                 "गहरा",
    btnStgGeneralThemeLight:                "हल्का",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "लाइव पूर्वावलोकन के साथ मार्कडाउन संपादक जो आठ मार्कअप भाषाओं को पढ़ता है और 20+ प्रारूपों में निर्यात करता है।",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "वैकल्पिक टेक्स्ट",
    plhDlgLinkText:                         "टेक्स्ट",
    plhDlgLinkUrlOrPath:                    "URL या स्थानीय पाथ",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "छवि खोजें",
    btnDlgLinkImageModeLinked:              "लिंक किया गया",
    btnDlgLinkImageModeEmbedded:            "एम्बेड किया गया",
    tipDlgLinkImageFolder:                  "छवि दस्तावेज़ फ़ोल्डर या उप-फ़ोल्डर में होनी चाहिए।",
    lblDlgLinkRelativePath:                 "सापेक्ष पथ",
    btnDlgLinkInsert:                       "सम्मिलित करें",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "असहेजे बदलाव -",
    btnDlgUnsavedDiscard:                   "त्यागें",
    cfmDlgUnsavedReload:                    "पुनः लोड करें? बदलाव खो जाएंगे",
    btnDlgUnsavedReload:                    "पुनः लोड",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "बोल्ड (Ctrl+B)",
    tipEditorItalic:                        "इटैलिक (Ctrl+I)",
    tipEditorStrikethrough:                 "स्ट्राइकथ्रू (Ctrl+D)",
    tipEditorHeading:                       "शीर्षक (Ctrl+H)",
    tipEditorBulletList:                    "बुलेट सूची (Ctrl+L)",
    tipEditorNumberedList:                  "संख्यांकित सूची (Ctrl+U)",
    tipEditorBlockquote:                    "ब्लॉक उद्धरण (Ctrl+Q)",
    tipEditorInlineCode:                    "इनलाइन कोड (Ctrl+E)",
    tipEditorCodeBlock:                     "कोड ब्लॉक (Ctrl+M)",
    tipEditorLink:                          "लिंक (Ctrl+K)",
    tipEditorImage:                         "चित्र",
    tipEditorHorizontalRule:                "क्षैतिज रेखा (Ctrl+R)",
    tipEditorAlignLeft:                     "बाईं ओर संरेखित करें",
    tipEditorAlignCenter:                   "केंद्र में संरेखित करें",
    tipEditorAlignRight:                    "दाईं ओर संरेखित करें",
    tipEditorTable:                         "तालिका डालें",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "पूर्वावलोकन में ढूँढें…",
    lblPreviewNoResults:                    "0 परिणाम",
    tipPreviewFindPrev:                     "पिछला (Shift+Enter)",
    tipPreviewFindNext:                     "अगला (Enter)",
    tipPreviewFindClose:                    "बंद करें (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "संरेखण",
    lblImagePropsWidth:                     "चौड़ाई",
    lblImagePropsHeight:                    "ऊँचाई",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  bn: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "বাতিল করুন",
    lblStgBackup:                           "সেটিংস",
    msgStgBackupHint:                       "ব্যাকআপ হিসেবে রাখতে বা অন্য কম্পিউটারে সরাতে আপনার সেটিংস এবং তালিকা একটি ফাইলে সংরক্ষণ করে।",
    btnStgBackupExport:                     "এক্সপোর্ট…",
    btnStgBackupImport:                     "ইম্পোর্ট…",
    ttlStgBackupAsk:                        "সেটিংস কি ইম্পোর্ট করবেন?",
    msgStgBackupAsk:                        "আপনার বর্তমান সেটিংস এবং তালিকা ফাইলটিতে থাকা সেটিংস দিয়ে প্রতিস্থাপিত হবে। বর্তমান সেটিংগুলোর একটি কপি অ্যাপের ডেটা ফোল্ডারে রাখা হয়েছে।",
    btnStgBackupCancel:                     "বাতিল",
    btnStgBackupReplace:                    "প্রতিস্থাপন",
    msgStgBackupImported:                   "সেটিংস ইম্পোর্ট করা হয়েছে।",
    msgStgBackupOtherApp:                   "এই ফাইলটি অন্য একটি অ্যাপ দ্বারা এক্সপোর্ট করা হয়েছে।",
    msgStgBackupBadFile:                    "এই ফাইলটি পড়ার উপযোগী কোনো সেটিংস এক্সপোর্ট নয়। কিছুই পরিবর্তন করা হয়নি।",
    msgStgBackupFailed:                     "ফাইলটি লেখা যায়নি। কিছুই পরিবর্তন করা হয়নি।",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "নতুন সংস্করণ উপলব্ধ:",
    btnUpdateDownload:                      "ডাউনলোড করুন",
    lblNewsHideForever:                     "আবার দেখাবেন না",
    btnNewsOpenLink:                        "আরও জানুন",
    tipNewsDismiss:                         "বন্ধ করুন",
    tipNewsShow:                            "খবর",
    lblStgGeneralNews:                      "yaiol থেকে খবর দেখান",
    btnNewsClose:                           "বন্ধ করুন",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "দেখতে/সম্পাদনা করতে এখানে Markdown ফাইল খুলুন বা ফেলুন।",
    empAppDropFile:                         "এখানে Markdown ফাইল ফেলুন",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown ফাইল খুলুন",
    ttlOsdSaveMd:                           "Markdown ফাইল সংরক্ষণ করুন",
    ttlOsdOpenImage:                        "ছবি নির্বাচন করুন",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "নতুন নথি",
    tipHdrOpen:                             "Markdown ফাইল খুলুন",
    lblHdrNewDoc:                           "নতুন তৈরি করুন",
    btnHdrSave:                             "সংরক্ষণ করুন",
    tipHdrSave:                             "সংরক্ষণ করুন",
    tipHdrSaveAs:                           "এভাবে সংরক্ষণ করুন",
    tipHdrConvertFormat:                    "অন্য ফরম্যাটে রূপান্তর করুন",
    lblHdrConvertTo:                        "এতে রূপান্তর করুন",
    lblHdrConvertMarkup:                    "হালকা মার্কআপ",
    lblHdrConvertEbooks:                    "ই-বুক",
    lblHdrConvertWordProcessor:             "ওয়ার্ড প্রসেসর",
    lblHdrConvertPresentation:              "উপস্থাপন",
    lblHdrConvertTypesetting:               "অক্ষর বিন্যাস",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "নোটবুক",
    lblHdrConvertOutline:                   "রূপরেখা",
    ttlHdrConvertSave:                      "রূপান্তরিত নথি সংরক্ষণ করুন",
    tipHdrPrint:                            "মুদ্রণ করুন",
    tipHdrSaveHtml:                         "HTML হিসেবে সংরক্ষণ করুন",
    ttlHdrSaveHtml:                         "HTML হিসেবে সংরক্ষণ করুন",
    tipHdrSavePdf:                          "PDF হিসেবে সংরক্ষণ করুন",
    ttlHdrSavePdf:                          "PDF হিসেবে সংরক্ষণ করুন",
    tipHdrZoomOut:                          "ফন্ট আকার কমান",
    tipHdrZoomIn:                           "ফন্ট আকার বাড়ান",
    tipHdrModeSplit:                        "বিভক্ত দৃশ্য",
    tipHdrShowEditor:                       "এডিটর দেখান",
    tipHdrViewRender:                       "পূর্বরূপ দেখান",
    tipHdrToc:                              "বিষয়বস্তুর সারণী",
    tipHdrTocLevel:                         "স্তর {n} পর্যন্ত সীমাবদ্ধ করুন",
    tipHdrTocCollapse:                      "সঙ্কুচিত করুন",
    tipHdrTocExpand:                        "প্রসারিত করুন",
    tipHdrAppearance:                       "শৈলী এবং ফন্ট",
    lblHdrAppearanceStyle:                  "শৈলী",
    lblHdrAppearanceFontHeading:            "শিরোনাম",
    lblHdrAppearanceFontBody:               "মূল পাঠ্য",
    lblHdrAppearanceFontCode:               "কোড",
    tipHdrSettings:                         "সেটিংস",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "ছোট করুন",
    tipWinMaximize:                         "বড় করুন",
    tipWinRestore:                          "পুনরুদ্ধার করুন",
    tipWinClose:                            "বন্ধ করুন",

    tipHdrHelp:                             "সাহায্য",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "সেটিংস",
    tipStgBack:                             "পিছনে",
    tabStgAbout:                            "সম্পর্কে",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "সাধারণ",
    lblStgGeneralLang:                      "ভাষা",
    lblStgGeneralTheme:                     "থিম",
    btnStgGeneralThemeDark:                 "গাঢ়",
    btnStgGeneralThemeLight:                "হালকা",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "লাইভ প্রিভিউ সহ মার্কডাউন এডিটর যা আটটি মার্কআপ ভাষা পড়ে এবং 20+ ফরম্যাটে এক্সপোর্ট করে।",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "বিকল্প টেক্সট",
    plhDlgLinkText:                         "টেক্সট",
    plhDlgLinkUrlOrPath:                    "URL বা স্থানীয় পাথ",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "একটি ছবি খুঁজুন",
    btnDlgLinkImageModeLinked:              "লিঙ্ক করা হয়েছে",
    btnDlgLinkImageModeEmbedded:            "এম্বেড করা হয়েছে",
    tipDlgLinkImageFolder:                  "ছবিটি ডকুমেন্ট ফোল্ডার বা একটি সাবফোল্ডারে থাকতে হবে।",
    lblDlgLinkRelativePath:                 "আপেক্ষিক পথ",
    btnDlgLinkInsert:                       "সন্নিবেশ করুন",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "অসংরক্ষিত পরিবর্তন -",
    btnDlgUnsavedDiscard:                   "বাতিল করুন",
    cfmDlgUnsavedReload:                    "পুনরায় লোড করবেন? পরিবর্তনগুলো হারিয়ে যাবে",
    btnDlgUnsavedReload:                    "পুনরায় লোড",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "মোটা (Ctrl+B)",
    tipEditorItalic:                        "বাঁকা (Ctrl+I)",
    tipEditorStrikethrough:                 "স্ট্রাইকথ্রু (Ctrl+D)",
    tipEditorHeading:                       "শিরোনাম (Ctrl+H)",
    tipEditorBulletList:                    "বুলেট তালিকা (Ctrl+L)",
    tipEditorNumberedList:                  "ক্রমিক তালিকা (Ctrl+U)",
    tipEditorBlockquote:                    "ব্লক উদ্ধৃতি (Ctrl+Q)",
    tipEditorInlineCode:                    "ইনলাইন কোড (Ctrl+E)",
    tipEditorCodeBlock:                     "কোড ব্লক (Ctrl+M)",
    tipEditorLink:                          "লিঙ্ক (Ctrl+K)",
    tipEditorImage:                         "ছবি",
    tipEditorHorizontalRule:                "অনুভূমিক রেখা (Ctrl+R)",
    tipEditorAlignLeft:                     "বামে সারিবদ্ধ করুন",
    tipEditorAlignCenter:                   "কেন্দ্রে সারিবদ্ধ করুন",
    tipEditorAlignRight:                    "ডানে সারিবদ্ধ করুন",
    tipEditorTable:                         "সারণি সন্নিবেশ করুন",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "পূর্বরূপে খুঁজুন…",
    lblPreviewNoResults:                    "0 ফলাফল",
    tipPreviewFindPrev:                     "পূর্ববর্তী (Shift+Enter)",
    tipPreviewFindNext:                     "পরবর্তী (Enter)",
    tipPreviewFindClose:                    "বন্ধ করুন (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "বিন্যাস",
    lblImagePropsWidth:                     "প্রস্থ",
    lblImagePropsHeight:                    "উচ্চতা",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  ur: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "منسوخ کریں",
    lblStgBackup:                           "ترتیبات",
    msgStgBackupHint:                       "آپ کی سیٹنگز اور لسٹوں کو ایک فائل میں محفوظ کرتا ہے، تاکہ بطور بیک اپ رکھا جا सके یا دوسرے کمپیوٹر پر منتقل کیا جا سکے۔",
    btnStgBackupExport:                     "برآمد کریں…",
    btnStgBackupImport:                     "درآمد کریں…",
    ttlStgBackupAsk:                        "سیٹنگز درآمد کریں؟",
    msgStgBackupAsk:                        "آپ کی موجودہ ترتیبات اور فہرستیں فائل میں موجود اشیاء سے بدل دی جائیں گی۔ موجودہ کی ایک نقل ایپ کے ڈیٹا فولڈر میں رکھی گئی ہے۔",
    btnStgBackupCancel:                     "منسوخ کریں",
    btnStgBackupReplace:                    "تبدیل کریں",
    msgStgBackupImported:                   "ترتیبات درآمد ہو گئیں۔",
    msgStgBackupOtherApp:                   "یہ فائل کسی دوسری ایپ کی طرف سے برآمد کی گئی تھی۔",
    msgStgBackupBadFile:                    "یہ فائل پڑھنے کے قابل ترتیبات کی برآمد نہیں ہے۔ کچھ تبدیل نہیں کیا گیا۔",
    msgStgBackupFailed:                     "فائل لکھی نہیں جا سکی۔ کچھ تبدیل نہیں کیا گیا۔",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "نیا ورژن دستیاب ہے:",
    btnUpdateDownload:                      "ڈاؤن لوڈ کریں",
    lblNewsHideForever:                     "دوبارہ نہ دکھائیں",
    btnNewsOpenLink:                        "مزید جانیں",
    tipNewsDismiss:                         "بند کریں",
    tipNewsShow:                            "خبریں",
    lblStgGeneralNews:                      "yaiol سے خبریں دکھائیں",
    btnNewsClose:                           "بند کریں",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "دیکھنے/ترمیم کرنے کے لیے یہاں Markdown فائل کھولیں یا چھوڑیں۔",
    empAppDropFile:                         "یہاں Markdown فائل چھوڑیں",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown فائل کھولیں",
    ttlOsdSaveMd:                           "Markdown فائل محفوظ کریں",
    ttlOsdOpenImage:                        "تصویر منتخب کریں",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "نئی دستاویز",
    tipHdrOpen:                             "Markdown فائل کھولیں",
    lblHdrNewDoc:                           "نیا بنائیں",
    btnHdrSave:                             "محفوظ کریں",
    tipHdrSave:                             "محفوظ کریں",
    tipHdrSaveAs:                           "اس طرح محفوظ کریں",
    tipHdrConvertFormat:                    "دوسرے فارمیٹ میں تبدیل کریں",
    lblHdrConvertTo:                        "اس میں تبدیل کریں",
    lblHdrConvertMarkup:                    "ہلکا مارک اپ",
    lblHdrConvertEbooks:                    "ای-بکس",
    lblHdrConvertWordProcessor:             "ورڈ پروسیسر",
    lblHdrConvertPresentation:              "پیشکش",
    lblHdrConvertTypesetting:               "حروف چینی",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "نوٹ بک",
    lblHdrConvertOutline:                   "خاکہ",
    ttlHdrConvertSave:                      "تبدیل شدہ دستاویز محفوظ کریں",
    tipHdrPrint:                            "پرنٹ کریں",
    tipHdrSaveHtml:                         "HTML کے طور پر محفوظ کریں",
    ttlHdrSaveHtml:                         "HTML کے طور پر محفوظ کریں",
    tipHdrSavePdf:                          "PDF کے طور پر محفوظ کریں",
    ttlHdrSavePdf:                          "PDF کے طور پر محفوظ کریں",
    tipHdrZoomOut:                          "فونٹ سائز گھٹائیں",
    tipHdrZoomIn:                           "فونٹ سائز بڑھائیں",
    tipHdrModeSplit:                        "تقسیم شدہ نظارہ",
    tipHdrShowEditor:                       "ایڈیٹر دکھائیں",
    tipHdrViewRender:                       "پیش نظارہ دکھائیں",
    tipHdrToc:                              "فہرست مضامین",
    tipHdrTocLevel:                         "سطح {n} تک محدود کریں",
    tipHdrTocCollapse:                      "سمیٹیں",
    tipHdrTocExpand:                        "پھیلائیں",
    tipHdrAppearance:                       "انداز اور فونٹس",
    lblHdrAppearanceStyle:                  "انداز",
    lblHdrAppearanceFontHeading:            "سرخی",
    lblHdrAppearanceFontBody:               "متن",
    lblHdrAppearanceFontCode:               "کوڈ",
    tipHdrSettings:                         "ترتیبات",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "چھوٹا کریں",
    tipWinMaximize:                         "بڑا کریں",
    tipWinRestore:                          "بحال کریں",
    tipWinClose:                            "بند کریں",

    tipHdrHelp:                             "مدد",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "ترتیبات",
    tipStgBack:                             "واپس",
    tabStgAbout:                            "کے بارے میں",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "عمومی",
    lblStgGeneralLang:                      "زبان",
    lblStgGeneralTheme:                     "تھیم",
    btnStgGeneralThemeDark:                 "گہرا",
    btnStgGeneralThemeLight:                "ہلکا",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "لائیو پیش منظر کے ساتھ مارک ڈاؤن ایڈیٹر جو آٹھ مارک اپ زبانوں کو پڑھتا ہے اور 20+ فارمیٹس میں ایکسپورٹ کرتا ہے۔",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "متبادل متن",
    plhDlgLinkText:                         "متن",
    plhDlgLinkUrlOrPath:                    "URL یا مقامی راستہ",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "تصویر تلاش کریں",
    btnDlgLinkImageModeLinked:              "منسلک",
    btnDlgLinkImageModeEmbedded:            "ایمبیڈڈ",
    tipDlgLinkImageFolder:                  "تصویر دستاویز فولڈر یا ذیلی فولڈر میں ہونی چاہیے۔",
    lblDlgLinkRelativePath:                 "متعلقہ راستہ",
    btnDlgLinkInsert:                       "داخل کریں",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "غیر محفوظ تبدیلیاں -",
    btnDlgUnsavedDiscard:                   "رد کریں",
    cfmDlgUnsavedReload:                    "دوبارہ لوڈ کریں؟ تبدیلیاں ضائع ہو جائیں گی",
    btnDlgUnsavedReload:                    "دوبارہ لوڈ کریں",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "بولڈ (Ctrl+B)",
    tipEditorItalic:                        "اٹالک (Ctrl+I)",
    tipEditorStrikethrough:                 "سٹرائیک تھرو (Ctrl+D)",
    tipEditorHeading:                       "سرخی (Ctrl+H)",
    tipEditorBulletList:                    "بلٹ لسٹ (Ctrl+L)",
    tipEditorNumberedList:                  "شماریاتی فہرست (Ctrl+U)",
    tipEditorBlockquote:                    "بلاک اقتباس (Ctrl+Q)",
    tipEditorInlineCode:                    "ان لائن کوڈ (Ctrl+E)",
    tipEditorCodeBlock:                     "کوڈ بلاک (Ctrl+M)",
    tipEditorLink:                          "لنک (Ctrl+K)",
    tipEditorImage:                         "تصویر",
    tipEditorHorizontalRule:                "افقی لکیر (Ctrl+R)",
    tipEditorAlignLeft:                     "بائیں سیدھ کریں",
    tipEditorAlignCenter:                   "مرکز میں سیدھ کریں",
    tipEditorAlignRight:                    "دائیں سیدھ کریں",
    tipEditorTable:                         "ٹیبل داخل کریں",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "پیش منظر میں تلاش کریں…",
    lblPreviewNoResults:                    "0 نتائج",
    tipPreviewFindPrev:                     "پچھلا (Shift+Enter)",
    tipPreviewFindNext:                     "اگلا (Enter)",
    tipPreviewFindClose:                    "بند کریں (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "سیدھ",
    lblImagePropsWidth:                     "چوڑائی",
    lblImagePropsHeight:                    "اونچائی",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  sw: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Ghairi",
    lblStgBackup:                           "Mipangilio",
    msgStgBackupHint:                       "Huhifadhi mipangilio na orodha zako katika faili moja, ili kuweka kama nakala rudufu au kuhamisha kwenye kompyuta nyingine.",
    btnStgBackupExport:                     "Hamisha nje…",
    btnStgBackupImport:                     "Leta ndani…",
    ttlStgBackupAsk:                        "Leta mipangilio?",
    msgStgBackupAsk:                        "Mipangilio na orodha zako za sasa zitabadilishwa na zile zilizomo kwenye faili. Nakala ya za sasa imehifadhiwa kwenye folda ya data ya programu.",
    btnStgBackupCancel:                     "Ghairi",
    btnStgBackupReplace:                    "Badilisha",
    msgStgBackupImported:                   "Mipangilio imeletwa ndani.",
    msgStgBackupOtherApp:                   "Faili hii imesafirishwa nje na programu nyingine.",
    msgStgBackupBadFile:                    "Faili hii sio usafirishaji wa mipangilio inayoweza kusomwa. Hakuna kilichobadilishwa.",
    msgStgBackupFailed:                     "Imeshindwa kuandika faili. Hakuna kilichobadilishwa.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Toleo jipya linapatikana:",
    btnUpdateDownload:                      "Pakua",
    lblNewsHideForever:                     "Usionyeshe tena",
    btnNewsOpenLink:                        "Jifunze zaidi",
    tipNewsDismiss:                         "Funga",
    tipNewsShow:                            "Habari",
    lblStgGeneralNews:                      "Onyesha habari kutoka yaiol",
    btnNewsClose:                           "Funga",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Fungua au dondosha faili ya Markdown hapa ili kuona/kuhariri.",
    empAppDropFile:                         "Dondosha faili ya Markdown hapa",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Fungua faili ya Markdown",
    ttlOsdSaveMd:                           "Hifadhi faili ya Markdown",
    ttlOsdOpenImage:                        "Chagua Picha",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Hati mpya",
    tipHdrOpen:                             "Fungua faili ya Markdown",
    lblHdrNewDoc:                           "Unda mpya",
    btnHdrSave:                             "Hifadhi",
    tipHdrSave:                             "Hifadhi",
    tipHdrSaveAs:                           "Hifadhi kama",
    tipHdrConvertFormat:                    "Badilisha hadi muundo mwingine",
    lblHdrConvertTo:                        "Badilisha hadi",
    lblHdrConvertMarkup:                    "Uwekaji alama mwepesi",
    lblHdrConvertEbooks:                    "Vitabu pepe",
    lblHdrConvertWordProcessor:             "Kichakataji maneno",
    lblHdrConvertPresentation:              "Uwasilishaji",
    lblHdrConvertTypesetting:               "Mpangilio wa chapa",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "XML",
    lblHdrConvertOutline:                   "Muhtasari",
    ttlHdrConvertSave:                      "Hifadhi hati iliyobadilishwa",
    tipHdrPrint:                            "Chapisha",
    tipHdrSaveHtml:                         "Hifadhi kama HTML",
    ttlHdrSaveHtml:                         "Hifadhi kama HTML",
    tipHdrSavePdf:                          "Hifadhi kama PDF",
    ttlHdrSavePdf:                          "Hifadhi kama PDF",
    tipHdrZoomOut:                          "Punguza ukubwa wa maandishi",
    tipHdrZoomIn:                           "Ongeza ukubwa wa maandishi",
    tipHdrModeSplit:                        "Mtazamo uliotawanyika",
    tipHdrShowEditor:                       "Onyesha mhariri",
    tipHdrViewRender:                       "Onyesha uhakiki",
    tipHdrToc:                              "Jedwali la maudhui",
    tipHdrTocLevel:                         "Punguza hadi kiwango cha {n}",
    tipHdrTocCollapse:                      "Kunja",
    tipHdrTocExpand:                        "Panua",
    tipHdrAppearance:                       "Mtindo na fonti",
    lblHdrAppearanceStyle:                  "Mtindo",
    lblHdrAppearanceFontHeading:            "Kichwa",
    lblHdrAppearanceFontBody:               "Mwili",
    lblHdrAppearanceFontCode:               "Msimbo",
    tipHdrSettings:                         "Mipangilio",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Punguza",
    tipWinMaximize:                         "Ongeza",
    tipWinRestore:                          "Rejesha",
    tipWinClose:                            "Funga",

    tipHdrHelp:                             "Msaada",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Mipangilio",
    tipStgBack:                             "Rudi",
    tabStgAbout:                            "Kuhusu",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Jumla",
    lblStgGeneralLang:                      "Lugha",
    lblStgGeneralTheme:                     "Mandhari",
    btnStgGeneralThemeDark:                 "Giza",
    btnStgGeneralThemeLight:                "Mwanga",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Kihariri cha Markdown chenye onyesho la kukagua moja kwa moja kinachosoma lugha nane za uwekaji alama na kusafirisha kwa zaidi ya fomati 20.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Maandishi mbadala",
    plhDlgLinkText:                         "Maandishi",
    plhDlgLinkUrlOrPath:                    "URL au njia ya ndani",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Tafuta picha",
    btnDlgLinkImageModeLinked:              "Imeunganishwa",
    btnDlgLinkImageModeEmbedded:            "Imepachikwa",
    tipDlgLinkImageFolder:                  "Picha lazima iwe kwenye folda ya hati au folda ndogo.",
    lblDlgLinkRelativePath:                 "Njia tegemezi",
    btnDlgLinkInsert:                       "Ingiza",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Mabadiliko ambayo hayajahifadhiwa -",
    btnDlgUnsavedDiscard:                   "Kataa",
    cfmDlgUnsavedReload:                    "Pakia tena? Mabadiliko yatapotea",
    btnDlgUnsavedReload:                    "Pakia tena",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Herufi nzito (Ctrl+B)",
    tipEditorItalic:                        "Herufi mlalo (Ctrl+I)",
    tipEditorStrikethrough:                 "Mstari katikati (Ctrl+D)",
    tipEditorHeading:                       "Kichwa (Ctrl+H)",
    tipEditorBulletList:                    "Orodha yenye vitone (Ctrl+L)",
    tipEditorNumberedList:                  "Orodha yenye namba (Ctrl+U)",
    tipEditorBlockquote:                    "Nukuu ya kuzuia (Ctrl+Q)",
    tipEditorInlineCode:                    "Msimbo wa ndani (Ctrl+E)",
    tipEditorCodeBlock:                     "Kizuizi cha msimbo (Ctrl+M)",
    tipEditorLink:                          "Kiungo (Ctrl+K)",
    tipEditorImage:                         "Picha",
    tipEditorHorizontalRule:                "Mstari mlalo (Ctrl+R)",
    tipEditorAlignLeft:                     "Pangilia kushoto",
    tipEditorAlignCenter:                   "Pangilia katikati",
    tipEditorAlignRight:                    "Pangilia kulia",
    tipEditorTable:                         "Ingiza jedwali",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Tafuta katika onyesho la kukagua…",
    lblPreviewNoResults:                    "0 matokeo",
    tipPreviewFindPrev:                     "Iliyotangulia (Shift+Enter)",
    tipPreviewFindNext:                     "Inayofuata (Enter)",
    tipPreviewFindClose:                    "Funga (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "mpangilio",
    lblImagePropsWidth:                     "upana",
    lblImagePropsHeight:                    "urefu",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  pa: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "ਰੱਦ ਕਰੋ",
    lblStgBackup:                           "ਸੈਟਿੰਗਾਂ",
    msgStgBackupHint:                       "ਬیکअप ਵਜੋਂ ਰੱਖਣ ਜਾਂ ਦੂਜੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਭੇਜਣ ਲਈ ਤੁਹਾਡੀਆਂ ਸੈਟਿੰਗਾਂ ਅਤੇ ਸੂਚੀਆਂ ਨੂੰ ਇੱਕ ਫਾਇਲ ਵਿੱਚ ਸੰਭਾਲਦਾ ਹੈ।",
    btnStgBackupExport:                     "ਐਕਸਪੋਰਟ…",
    btnStgBackupImport:                     "ਇੰਪੋਰਟ…",
    ttlStgBackupAsk:                        "ਕ کی ਸੈਟਿੰਗਾਂ ਇੰਪੋਰਟ ਕਰਨੀਆਂ ਹਨ?",
    msgStgBackupAsk:                        "ਤੁਹਾਡੀਆਂ ਮੌਜੂਦਾ ਸੈਟਿੰਗਾਂ ਅਤੇ ਸੂਚੀਆਂ ਨੂੰ ਫਾਈਲ ਵਿੱਚ ਮੌਜੂਦ ਸੈਟਿੰਗਾਂ ਨਾਲ ਬਦਲ ਦਿੱਤਾ ਜਾਵੇਗਾ। ਮੌਜੂਦਾ ਸੈਟਿੰਗਾਂ ਦੀ ਇੱਕ ਕਾਪੀ ਐਪ ਦੇ ਡਾਟਾ ਫੋਲਡਰ ਵਿੱਚ ਰੱਖੀ ਗਈ ਹੈ।",
    btnStgBackupCancel:                     "ਰੱਦ ਕਰੋ",
    btnStgBackupReplace:                    "ਬਦలో",
    msgStgBackupImported:                   "ਸੈਟਿੰਗਾਂ ਇੰਪੋਰਟ ਕੀਤੀਆਂ ਗਈਆਂ।",
    msgStgBackupOtherApp:                   "ਇਹ ਫਾਇਲ ਕਿਸੇ ਹੋਰ ਐਪ ਵੱਲੋਂ ਐਕਸਪੋਰਟ ਕੀਤੀ ਗਈ ਸੀ।",
    msgStgBackupBadFile:                    "ਇਹ ਫਾਇਲ ਪੜ੍ਹਨਯੋਗ ਸੈਟਿੰਗਜ਼ ਐਕਸਪੋਰਟ ਨਹੀਂ ਹੈ। ਕੁਝ ਵੀ ਬਦਲਿਆ ਨਹੀਂ ਗਿਆ।",
    msgStgBackupFailed:                     "ਫਾਇਲ ਲਿਖੀ ਨਹੀਂ ਜਾ ਸਕੀ। ਕੁਝ ਵੀ ਬਦلਿਆ ਨਹੀਂ ਗਿਆ।",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "ਨਵਾਂ ਸੰਸਕਰਨ ਉਪਲਬਧ ਹੈ:",
    btnUpdateDownload:                      "ਡਾਊਨਲੋਡ ਕਰੋ",
    lblNewsHideForever:                     "ਦੁਬਾਰਾ ਨਾ ਦਿਖਾਓ",
    btnNewsOpenLink:                        "ਹੋਰ ਜਾਣੋ",
    tipNewsDismiss:                         "ਬੰਦ ਕਰੋ",
    tipNewsShow:                            "ਖ਼ਬਰਾਂ",
    lblStgGeneralNews:                      "yaiol ਤੋਂ ਖ਼ਬਰਾਂ ਦਿਖਾਓ",
    btnNewsClose:                           "ਬੰਦ ਕਰੋ",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "ਦੇਖਣ/ਸੰਪਾਦਿਤ ਕਰਨ ਲਈ Markdown ਫਾਈਲ ਇੱਥੇ ਖੋਲ੍ਹੋ ਜਾਂ ਸੁੱਟੋ।",
    empAppDropFile:                         "Markdown ਫਾਈਲ ਇੱਥੇ ਸੁੱਟੋ",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown ਫਾਈਲ ਖੋਲ੍ਹੋ",
    ttlOsdSaveMd:                           "Markdown ਫਾਈਲ ਸੇਵ ਕਰੋ",
    ttlOsdOpenImage:                        "ਚਿੱਤਰ ਚੁਣੋ",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "ਨਵਾਂ ਦਸਤਾਵੇਜ਼",
    tipHdrOpen:                             "Markdown ਫਾਈਲ ਖੋਲ੍ਹੋ",
    lblHdrNewDoc:                           "ਨਵਾਂ ਬਣਾਓ",
    btnHdrSave:                             "ਸੇਵ ਕਰੋ",
    tipHdrSave:                             "ਸੇਵ ਕਰੋ",
    tipHdrSaveAs:                           "ਇਸ ਤਰ੍ਹਾਂ ਸੇਵ ਕਰੋ",
    tipHdrConvertFormat:                    "ਕਿਸੇ ਹੋਰ ਫਾਰਮੈਟ ਵਿੱਚ ਬਦਲੋ",
    lblHdrConvertTo:                        "ਇਸ ਵਿੱਚ ਬਦਲੋ",
    lblHdrConvertMarkup:                    "ਹਲਕਾ ਮਾਰਕਅੱਪ",
    lblHdrConvertEbooks:                    "ਈ-ਕਿਤਾਬਾਂ",
    lblHdrConvertWordProcessor:             "ਵਰਡ ਪ੍ਰੋਸੈਸਰ",
    lblHdrConvertPresentation:              "ਪ੍ਰਸਤੁਤੀ",
    lblHdrConvertTypesetting:               "ਅੱਖਰ ਜੋੜ",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "ਨੋਟਬੁੱਕ",
    lblHdrConvertOutline:                   "ਰੂਪਰੇਖਾ",
    ttlHdrConvertSave:                      "ਬਦਲਿਆ ਦਸਤਾਵੇਜ਼ ਸੇਵ ਕਰੋ",
    tipHdrPrint:                            "ਛਾਪੋ",
    tipHdrSaveHtml:                         "HTML ਵਜੋਂ ਸੇਵ ਕਰੋ",
    ttlHdrSaveHtml:                         "HTML ਵਜੋਂ ਸੇਵ ਕਰੋ",
    tipHdrSavePdf:                          "PDF ਵਜੋਂ ਸੇਵ ਕਰੋ",
    ttlHdrSavePdf:                          "PDF ਵਜੋਂ ਸੇਵ ਕਰੋ",
    tipHdrZoomOut:                          "ਫੌਂਟ ਆਕਾਰ ਘਟਾਓ",
    tipHdrZoomIn:                           "ਫੌਂਟ ਆਕਾਰ ਵਧਾਓ",
    tipHdrModeSplit:                        "ਵੰਡਿਆ ਦ੍ਰਿਸ਼",
    tipHdrShowEditor:                       "ਐਡੀਟਰ ਦਿਖਾਓ",
    tipHdrViewRender:                       "ਪੂਰਵਦਰਸ਼ਨ ਦਿਖਾਓ",
    tipHdrToc:                              "ਸਮੱਗਰੀ ਸਾਰਣੀ",
    tipHdrTocLevel:                         "ਪੱਧਰ {n} ਤੱਕ ਸੀਮਤ ਕਰੋ",
    tipHdrTocCollapse:                      "ਛੋਟਾ ਕਰੋ",
    tipHdrTocExpand:                        "ਫੈਲਾਓ",
    tipHdrAppearance:                       "ਸ਼ੈਲੀ ਅਤੇ ਫੌਂਟ",
    lblHdrAppearanceStyle:                  "ਸ਼ੈਲੀ",
    lblHdrAppearanceFontHeading:            "ਸਿਰਲੇਖ",
    lblHdrAppearanceFontBody:               "ਮੁੱਖ ਪਾਠ",
    lblHdrAppearanceFontCode:               "ਕੋਡ",
    tipHdrSettings:                         "ਸੈਟਿੰਗਾਂ",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "ਛੋਟਾ ਕਰੋ",
    tipWinMaximize:                         "ਵੱਡਾ ਕਰੋ",
    tipWinRestore:                          "ਮੁੜ-ਬਹਾਲ ਕਰੋ",
    tipWinClose:                            "ਬੰਦ ਕਰੋ",

    tipHdrHelp:                             "ਮਦਦ",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "ਸੈਟਿੰਗਾਂ",
    tipStgBack:                             "ਵਾਪਸ",
    tabStgAbout:                            "ਬਾਰੇ",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "ਆਮ",
    lblStgGeneralLang:                      "ਭਾਸ਼ਾ",
    lblStgGeneralTheme:                     "ਥੀਮ",
    btnStgGeneralThemeDark:                 "ਗਹਿਰਾ",
    btnStgGeneralThemeLight:                "ਹਲਕਾ",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "ਲਾਈਵ ਪੂਰਵਦਰਸ਼ਨ ਵਾਲਾ ਮਾਰਕਡਾਊਨ ਸੰਪਾਦਕ ਜੋ ਅੱਠ ਮਾਰਕਅੱਪ ਭਾਸ਼ਾਵਾਂ ਨੂੰ ਪੜ੍ਹਦਾ ਹੈ ਅਤੇ 20+ ਫਾਰਮੈਟਾਂ ਵਿੱਚ ਨਿਰਯਾਤ ਕਰਦਾ ਹੈ।",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "ਬਦਲਵਾਂ ਪਾਠ",
    plhDlgLinkText:                         "ਪਾਠ",
    plhDlgLinkUrlOrPath:                    "URL ਜਾਂ ਸਥਾਨਕ ਪਾਥ",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "ਇੱਕ ਚਿੱਤਰ ਲੱਭੋ",
    btnDlgLinkImageModeLinked:              "ਲਿੰਕ ਕੀਤਾ ਗਿਆ",
    btnDlgLinkImageModeEmbedded:            "ਏਮਬੈੱਡ ਕੀਤਾ ਗਿਆ",
    tipDlgLinkImageFolder:                  "ਚਿੱਤਰ ਦਸਤਾਵੇਜ਼ ਫੋਲਡਰ ਜਾਂ ਇੱਕ ਸਬਫੋਲਡਰ ਵਿੱਚ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।",
    lblDlgLinkRelativePath:                 "ਸਾਪੇਖਿਕ ਪਾਥ",
    btnDlgLinkInsert:                       "ਸ਼ਾਮਲ ਕਰੋ",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "ਸੇਵ ਨਹੀਂ ਕੀਤੇ ਬਦਲਾਅ -",
    btnDlgUnsavedDiscard:                   "ਛੱਡੋ",
    cfmDlgUnsavedReload:                    "ਦੁਬਾਰਾ ਲੋਡ ਕਰੋ? ਬਦਲਾਅ ਗੁੰਮ ਹੋ ਜਾਣਗੇ",
    btnDlgUnsavedReload:                    "ਦੁਬਾਰਾ ਲੋਡ ਕਰੋ",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "ਗੂੜ੍ਹਾ (Ctrl+B)",
    tipEditorItalic:                        "ਇਟੈਲਿਕ (Ctrl+I)",
    tipEditorStrikethrough:                 "ਸਟ੍ਰਾਈਕਥਰੂ (Ctrl+D)",
    tipEditorHeading:                       "ਸਿਰਲੇਖ (Ctrl+H)",
    tipEditorBulletList:                    "ਬੁਲੇਟ ਸੂਚੀ (Ctrl+L)",
    tipEditorNumberedList:                  "ਨੰਬਰ ਵਾਲੀ ਸੂਚੀ (Ctrl+U)",
    tipEditorBlockquote:                    "ਬਲਾਕ ਹਵਾਲਾ (Ctrl+Q)",
    tipEditorInlineCode:                    "ਇਨਲਾਈਨ ਕੋਡ (Ctrl+E)",
    tipEditorCodeBlock:                     "ਕੋਡ ਬਲਾਕ (Ctrl+M)",
    tipEditorLink:                          "ਲਿੰਕ (Ctrl+K)",
    tipEditorImage:                         "ਚਿੱਤਰ",
    tipEditorHorizontalRule:                "ਹਰੀਜ਼ਟਲ ਲਾਈਨ (Ctrl+R)",
    tipEditorAlignLeft:                     "ਖੱਬੇ ਪਾਸੇ ਇਕਸਾਰ ਕਰੋ",
    tipEditorAlignCenter:                   "ਕੇਂਦਰ ਵਿੱਚ ਇਕਸਾਰ ਕਰੋ",
    tipEditorAlignRight:                    "ਸੱਜੇ ਪਾਸੇ ਇਕਸਾਰ ਕਰੋ",
    tipEditorTable:                         "ਸਾਰਣੀ ਸ਼ਾਮਲ ਕਰੋ",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "ਝਲਕ ਵਿੱਚ ਲੱਭੋ…",
    lblPreviewNoResults:                    "0 ਨਤੀਜੇ",
    tipPreviewFindPrev:                     "ਪਿਛਲਾ (Shift+Enter)",
    tipPreviewFindNext:                     "ਅਗਲਾ (Enter)",
    tipPreviewFindClose:                    "ਬੰਦ ਕਰੋ (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "ਅਲਾਈਨ",
    lblImagePropsWidth:                     "ਚੌੜਾਈ",
    lblImagePropsHeight:                    "ਉਚਾਈ",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  ha: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Soke",
    lblStgBackup:                           "Saituna",
    msgStgBackupHint:                       "Yana adana saitunanka da jerinka a cikin fayil ɗaya, don ajiyewa a matsayin madadi ko matsar da shi zuwa wata kwamfuta.",
    btnStgBackupExport:                     "Fitar da shi…",
    btnStgBackupImport:                     "Shigo da shi…",
    ttlStgBackupAsk:                        "A shigo da saituna?",
    msgStgBackupAsk:                        "Za a may gurbin saitunan ku na yanzu da lissatta ta waɗanda ke cikin fayil ɗin. An adana kwafin na yanzu a cikin babban fayil ɗin bayanai na manhajar.",
    btnStgBackupCancel:                     "Soke",
    btnStgBackupReplace:                    "Maye gurbin",
    msgStgBackupImported:                   "An shigo da saitunan.",
    msgStgBackupOtherApp:                   "Wannan fayil ɗin wata app ce ta fitar da shi.",
    msgStgBackupBadFile:                    "Wannan fayil ba fitowar saituna ba ce da za a iya karantawa. Ba a canza komai ba.",
    msgStgBackupFailed:                     "Ba a iya rubuta fayil ɗin ba. Ba a canza komai ba.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Sabon sigar yana nan:",
    btnUpdateDownload:                      "Zazzage",
    lblNewsHideForever:                     "Kada a sake nunawa",
    btnNewsOpenLink:                        "Koyi game da shi",
    tipNewsDismiss:                         "Rufe",
    tipNewsShow:                            "Labarai",
    lblStgGeneralNews:                      "Nuna labarai daga yaiol",
    btnNewsClose:                           "Rufe",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Buɗe ko zubda fayil ɗin Markdown anan don kallo/gyarawa.",
    empAppDropFile:                         "Zubda fayil ɗin Markdown anan",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Buɗe fayil ɗin Markdown",
    ttlOsdSaveMd:                           "Ajiye fayil ɗin Markdown",
    ttlOsdOpenImage:                        "Zaɓi Hoto",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Sabon takarda",
    tipHdrOpen:                             "Buɗe fayil ɗin Markdown",
    lblHdrNewDoc:                           "Ƙirƙiri sabo",
    btnHdrSave:                             "Ajiye",
    tipHdrSave:                             "Ajiye",
    tipHdrSaveAs:                           "Ajiye a matsayin",
    tipHdrConvertFormat:                    "Canza zuwa wani tsari",
    lblHdrConvertTo:                        "Canza zuwa",
    lblHdrConvertMarkup:                    "Alamar rubutu mai sauƙi",
    lblHdrConvertEbooks:                    "Littattafan e-book",
    lblHdrConvertWordProcessor:             "Mai sarrafa kalmomi",
    lblHdrConvertPresentation:              "Gabatarwa",
    lblHdrConvertTypesetting:               "Tsarin rubutu",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Littafin rubutu",
    lblHdrConvertOutline:                   "Tsarin",
    ttlHdrConvertSave:                      "Ajiye takardar da aka canza",
    tipHdrPrint:                            "Buga",
    tipHdrSaveHtml:                         "Ajiye a matsayin HTML",
    ttlHdrSaveHtml:                         "Ajiye a matsayin HTML",
    tipHdrSavePdf:                          "Ajiye a matsayin PDF",
    ttlHdrSavePdf:                          "Ajiye a matsayin PDF",
    tipHdrZoomOut:                          "Rage girman rubutu",
    tipHdrZoomIn:                           "Ƙara girman rubutu",
    tipHdrModeSplit:                        "Kallon rarrabewa",
    tipHdrShowEditor:                       "Nuna mai gyarawa",
    tipHdrViewRender:                       "Nuna kallon farko",
    tipHdrToc:                              "Jerin abubuwa",
    tipHdrTocLevel:                         "Iyakance zuwa mataki {n}",
    tipHdrTocCollapse:                      "Rufe",
    tipHdrTocExpand:                        "Buɗe",
    tipHdrAppearance:                       "Salo da rubutu",
    lblHdrAppearanceStyle:                  "Salo",
    lblHdrAppearanceFontHeading:            "Jigo",
    lblHdrAppearanceFontBody:               "Rubutu",
    lblHdrAppearanceFontCode:               "Lambar",
    tipHdrSettings:                         "Saituna",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Rage girma",
    tipWinMaximize:                         "Ƙara girma",
    tipWinRestore:                          "Mayar",
    tipWinClose:                            "Rufe",

    tipHdrHelp:                             "Taimako",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Saitunan",
    tipStgBack:                             "Baya",
    tabStgAbout:                            "Game da",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Gabaɗaya",
    lblStgGeneralLang:                      "Harshe",
    lblStgGeneralTheme:                     "Jigo",
    btnStgGeneralThemeDark:                 "Duhu",
    btnStgGeneralThemeLight:                "Haske",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Editan Markdown mai samfoti kai tsaye wanda ke karanta harsunan alama guda takwas kuma yana fitarwa zuwa tsare-tsare sama da 20.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Rubutun madadin",
    plhDlgLinkText:                         "Rubutu",
    plhDlgLinkUrlOrPath:                    "URL ko hanyar gida",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Nemo hoto",
    btnDlgLinkImageModeLinked:              "Haɗaɗɗe",
    btnDlgLinkImageModeEmbedded:            "An saka",
    tipDlgLinkImageFolder:                  "Hoton dole ne ya kasance a cikin babban fayil ɗin takarda ko babban fayil na ciki.",
    lblDlgLinkRelativePath:                 "Hanyar dangi",
    btnDlgLinkInsert:                       "Saka",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Canje-canje da ba a ajiye ba -",
    btnDlgUnsavedDiscard:                   "Watsar",
    cfmDlgUnsavedReload:                    "Sake loda? Canje-canje za su ɓace",
    btnDlgUnsavedReload:                    "Sake loda",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Rubutu mai kauri (Ctrl+B)",
    tipEditorItalic:                        "Rubutu mai karkata (Ctrl+I)",
    tipEditorStrikethrough:                 "Layi a tsakiya (Ctrl+D)",
    tipEditorHeading:                       "Kanun (Ctrl+H)",
    tipEditorBulletList:                    "Jerin abubuwan da aka yiwa alama (Ctrl+L)",
    tipEditorNumberedList:                  "Lissafin lambobi (Ctrl+U)",
    tipEditorBlockquote:                    "Tsayawa (Ctrl+Q)",
    tipEditorInlineCode:                    "Lambar layi (Ctrl+E)",
    tipEditorCodeBlock:                     "Tsayawa lambar (Ctrl+M)",
    tipEditorLink:                          "Haɗi (Ctrl+K)",
    tipEditorImage:                         "Hoto",
    tipEditorHorizontalRule:                "Layin kwance (Ctrl+R)",
    tipEditorAlignLeft:                     "Daidaita hagu",
    tipEditorAlignCenter:                   "Daidaita tsakiya",
    tipEditorAlignRight:                    "Daidaita dama",
    tipEditorTable:                         "Saka tebur",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Nemi a samfoti…",
    lblPreviewNoResults:                    "0 sakamako",
    tipPreviewFindPrev:                     "Na baya (Shift+Enter)",
    tipPreviewFindNext:                     "Na gaba (Enter)",
    tipPreviewFindClose:                    "Rufe (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "daidaita",
    lblImagePropsWidth:                     "faɗi",
    lblImagePropsHeight:                    "tsayi",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  yo: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Fagilee",
    lblStgBackup:                           "Eto",
    msgStgBackupHint:                       "Ṣe afipamọ awọn eto ati awọn atതും rẹ sinu faili kan, lati tọju bi àfikún ipamọ tabi gbe lọ si kọmputa miiran.",
    btnStgBackupExport:                     "Gbejade…",
    btnStgBackupImport:                     "Gbe wọle…",
    ttlStgBackupAsk:                        "Ṣe o fẹ gbe awọn eto wọle?",
    msgStgBackupAsk:                        "Awọn eto ati awọn atҷ awoṣe rẹ lọwọlọwọ yoo rọpo pẹlu awọn ti o wa ninu faili naa. A yoo tọju awọti ti awọn ti isisiyi sinu folda data app naa.",
    btnStgBackupCancel:                     "Fagile",
    btnStgBackupReplace:                    "Rọpo",
    msgStgBackupImported:                   "A ti gbe awọn eto wọle.",
    msgStgBackupOtherApp:                   "Ohun elo miiran lo gbe faili yii jade.",
    msgStgBackupBadFile:                    "Faili yii kii ṣe gbigbe eto jade ti o le ka. A ko yipada nkan kan.",
    msgStgBackupFailed:                     "Ko le kọ faili naa. A ko yipada nkan kan.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "Ẹya tuntun wa:",
    btnUpdateDownload:                      "Ṣe igbasilẹ",
    lblNewsHideForever:                     "Maṣe fi han mọ",
    btnNewsOpenLink:                        "Kọ́ ẹ̀kọ́ síwájú",
    tipNewsDismiss:                         "Pa",
    tipNewsShow:                            "Ìròyìn",
    lblStgGeneralNews:                      "Fi iroyin lati yaiol han",
    btnNewsClose:                           "Pade",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Ṣi tàbí sọ̀ fayili Markdown síbí láti wo/ṣàtúnkọ.",
    empAppDropFile:                         "Sọ̀ fayili Markdown síbí",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Ṣi fayili Markdown",
    ttlOsdSaveMd:                           "Fipamọ́ fayili Markdown",
    ttlOsdOpenImage:                        "Yan Aworan",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Iwe tuntun",
    tipHdrOpen:                             "Ṣi faili Markdown",
    lblHdrNewDoc:                           "Ṣẹda titun",
    btnHdrSave:                             "Fipamọ́",
    tipHdrSave:                             "Fipamọ́",
    tipHdrSaveAs:                           "Fipamọ́ gẹgẹ bí",
    tipHdrConvertFormat:                    "Yí padà sí ìdánimọ̀ míràn",
    lblHdrConvertTo:                        "Yí padà sí",
    lblHdrConvertMarkup:                    "Ami-ọrọ fẹ́ẹ́rẹ́",
    lblHdrConvertEbooks:                    "Awọn iwe e-book",
    lblHdrConvertWordProcessor:             "Olùṣàgbéyẹ̀wò ọ̀rọ̀",
    lblHdrConvertPresentation:              "Ìfihàn",
    lblHdrConvertTypesetting:               "Ìtòlẹ́sẹẹsẹ títẹ̀",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Iwe ajako",
    lblHdrConvertOutline:                   "Ìtọ́ka",
    ttlHdrConvertSave:                      "Fipamọ́ iwe tí a yí padà",
    tipHdrPrint:                            "Tẹ",
    tipHdrSaveHtml:                         "Fipamọ́ gẹgẹ bí HTML",
    ttlHdrSaveHtml:                         "Fipamọ́ gẹgẹ bí HTML",
    tipHdrSavePdf:                          "Fipamọ́ gẹgẹ bí PDF",
    ttlHdrSavePdf:                          "Fipamọ́ gẹgẹ bí PDF",
    tipHdrZoomOut:                          "Jẹ́ kí àkọ kékeré",
    tipHdrZoomIn:                           "Jẹ́ kí àkọ tóbi",
    tipHdrModeSplit:                        "Ìwòye tí pin",
    tipHdrShowEditor:                       "Ṣàfihàn olùṣàtúnkọ",
    tipHdrViewRender:                       "Ṣàfihàn àgbéwò",
    tipHdrToc:                              "Àtọ́kọ àwọn ọ̀rọ̀",
    tipHdrTocLevel:                         "Ṣe ààlà sí ìpele {n}",
    tipHdrTocCollapse:                      "Wómi",
    tipHdrTocExpand:                        "Fẹ̀",
    tipHdrAppearance:                       "Ìrísí àti Fọ́ntì",
    lblHdrAppearanceStyle:                  "Ìrísí",
    lblHdrAppearanceFontHeading:            "Àkọlé",
    lblHdrAppearanceFontBody:               "Àkọsílẹ̀",
    lblHdrAppearanceFontCode:               "Kóòdù",
    tipHdrSettings:                         "Ètò",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Din-kekere",
    tipWinMaximize:                         "Din-nla",
    tipWinRestore:                          "Mu pada",
    tipWinClose:                            "Pa",

    tipHdrHelp:                             "Iranlọwọ",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Ètò",
    tipStgBack:                             "Pada",
    tabStgAbout:                            "Nípa",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Gbogbogbo",
    lblStgGeneralLang:                      "Èdè",
    lblStgGeneralTheme:                     "Àkójọ",
    btnStgGeneralThemeDark:                 "Òkùnkùn",
    btnStgGeneralThemeLight:                "Ìmọ́lẹ̀",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Olootu Markdown pẹlu awotẹlẹ laaye ti o ka awọn ede isamisi mẹjọ ati gbejade si awọn ọna kika 20+.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Ọrọ yiyan",
    plhDlgLinkText:                         "Ọrọ",
    plhDlgLinkUrlOrPath:                    "URL tabi ipa ọna agbegbe",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Wa aworan",
    btnDlgLinkImageModeLinked:              "Ti sopọ",
    btnDlgLinkImageModeEmbedded:            "Ti fi sii",
    tipDlgLinkImageFolder:                  "Aworan gbọdọ wa ninu folda iwe tabi folda abẹlẹ.",
    lblDlgLinkRelativePath:                 "Ọna ibatan",
    btnDlgLinkInsert:                       "Fi sii",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Àwọn ìyípadà tí a kò fipamọ́ -",
    btnDlgUnsavedDiscard:                   "Kọ̀",
    cfmDlgUnsavedReload:                    "Tún ṣe? Àwọn ìyípadà yóò sọnù",
    btnDlgUnsavedReload:                    "Tún ṣe",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Gbígbóná (Ctrl+B)",
    tipEditorItalic:                        "Ìtálíkì (Ctrl+I)",
    tipEditorStrikethrough:                 "Ìlà-kọja (Ctrl+D)",
    tipEditorHeading:                       "Àkọlé (Ctrl+H)",
    tipEditorBulletList:                    "Àtòjọ àmì-ìtọ́ka (Ctrl+L)",
    tipEditorNumberedList:                  "Akojọ nọmba (Ctrl+U)",
    tipEditorBlockquote:                    "Àtúmọ̀ ọ̀rọ̀ (Ctrl+Q)",
    tipEditorInlineCode:                    "Koodu inu ila (Ctrl+E)",
    tipEditorCodeBlock:                     "Koodu Àkọsílẹ̀ (Ctrl+M)",
    tipEditorLink:                          "Ọna asopọ (Ctrl+K)",
    tipEditorImage:                         "Aworan",
    tipEditorHorizontalRule:                "Ìlà pete (Ctrl+R)",
    tipEditorAlignLeft:                     "Ṣe deede si apa osi",
    tipEditorAlignCenter:                   "Ṣe deede si aarin",
    tipEditorAlignRight:                    "Ṣe deede si apa ọtun",
    tipEditorTable:                         "Fi tabili sii",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Wa ninu awotẹlẹ…",
    lblPreviewNoResults:                    "0 esi",
    tipPreviewFindPrev:                     "Ti tẹlẹ (Shift+Enter)",
    tipPreviewFindNext:                     "T’okan (Enter)",
    tipPreviewFindClose:                    "Pa (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "tito",
    lblImagePropsWidth:                     "ìbú",
    lblImagePropsHeight:                    "giga",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  te: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "రద్దు చేయి",
    lblStgBackup:                           "అమరికలు",
    msgStgBackupHint:                       "మీ సెట్టింగ్‌లు మరియు జాబితాలను ఒకే ఫైల్‌లో సేవ్ చేస్తుంది, బ్యాకప్‌గా ఉంచడానికి లేదా వేరే కంప్యూటర్‌కు తరలించడానికి.",
    btnStgBackupExport:                     "ఎగుమతి చేయి…",
    btnStgBackupImport:                     "దిగుమతి చేయి…",
    ttlStgBackupAsk:                        "సెట్టింగ్‌లను దిగుమతి చేయాలా?",
    msgStgBackupAsk:                        "మీ ప్రస్తుత సెట్టింగ్‌లు మరియు జాబితాలు ఫైల్‌లోని వాటితో భర్తీ చేయబడతాయి. ప్రస్తుత వాటి కాపీ యాప్ డేటా ఫోల్డర్‌లో ఉంచబడుతుంది.",
    btnStgBackupCancel:                     "రద్దు చేయి",
    btnStgBackupReplace:                    "భర్తీ చేయి",
    msgStgBackupImported:                   "సెట్టింగ్‌లు దిగుమతి చేయబడ్డాయి.",
    msgStgBackupOtherApp:                   "ఈ ఫైల్ మరొక యాప్ ద్వారా ఎగుమతి చేయబడింది.",
    msgStgBackupBadFile:                    "ఈ ఫైల్ చదవదగిన సెట్టింగ్‌ల ఎగుమతి కాదు. ఏదీ మార్చబడలేదు.",
    msgStgBackupFailed:                     "ఫైల్‌ను వ్రాయలేకపోయింది. ఏదీ మార్చబడలేదు.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "కొత్త వెర్షన్ అందుబాటులో ఉంది:",
    btnUpdateDownload:                      "డౌన్‌లోడ్ చేయండి",
    lblNewsHideForever:                     "మళ్ళీ చూపవద్దు",
    btnNewsOpenLink:                        "మరింత తెలుసుకోండి",
    tipNewsDismiss:                         "మూసివేయండి",
    tipNewsShow:                            "వార్తలు",
    lblStgGeneralNews:                      "yaiol నుండి వార్తలను చూపించు",
    btnNewsClose:                           "మూసివేయి",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "చూడడానికి/సవరించడానికి Markdown ఫైల్‌ను ఇక్కడ తెరువు లేదా డ్రాప్ చేయి.",
    empAppDropFile:                         "Markdown ఫైల్‌ను ఇక్కడ డ్రాప్ చేయి",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown ఫైల్ తెరువు",
    ttlOsdSaveMd:                           "Markdown ఫైల్ సేవ్ చేయి",
    ttlOsdOpenImage:                        "చిత్రాన్ని ఎంచుకోండి",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "కొత్త పత్రం",
    tipHdrOpen:                             "Markdown ఫైల్ తెరువు",
    lblHdrNewDoc:                           "కొత్తది సృష్టించు",
    btnHdrSave:                             "సేవ్ చేయి",
    tipHdrSave:                             "సేవ్ చేయి",
    tipHdrSaveAs:                           "ఇలా సేవ్ చేయి",
    tipHdrConvertFormat:                    "మరొక ఫార్మాట్‌కు మార్చు",
    lblHdrConvertTo:                        "దీనికి మార్చు",
    lblHdrConvertMarkup:                    "తేలికపాటి మార్కప్",
    lblHdrConvertEbooks:                    "ఈ-పుస్తకాలు",
    lblHdrConvertWordProcessor:             "వర్డ్ ప్రాసెసర్",
    lblHdrConvertPresentation:              "సమర్పణ",
    lblHdrConvertTypesetting:               "అక్షర కూర్పు",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "నోట్‌బుక్",
    lblHdrConvertOutline:                   "అవుట్‌లైన్",
    ttlHdrConvertSave:                      "మార్చిన పత్రాన్ని సేవ్ చేయి",
    tipHdrPrint:                            "ముద్రించు",
    tipHdrSaveHtml:                         "HTML గా సేవ్ చేయి",
    ttlHdrSaveHtml:                         "HTML గా సేవ్ చేయి",
    tipHdrSavePdf:                          "PDF గా సేవ్ చేయి",
    ttlHdrSavePdf:                          "PDF గా సేవ్ చేయి",
    tipHdrZoomOut:                          "ఫాంట్ పరిమాణం తగ్గించు",
    tipHdrZoomIn:                           "ఫాంట్ పరిమాణం పెంచు",
    tipHdrModeSplit:                        "విభజించిన వీక్షణ",
    tipHdrShowEditor:                       "ఎడిటర్ చూపు",
    tipHdrViewRender:                       "పూర్వావలోకనం చూపు",
    tipHdrToc:                              "విషయ సూచిక",
    tipHdrTocLevel:                         "స్థాయి {n}కి పరిమితం చేయండి",
    tipHdrTocCollapse:                      "కుదించు",
    tipHdrTocExpand:                        "విస్తరించు",
    tipHdrAppearance:                       "శైలి మరియు ఫాంట్‌లు",
    lblHdrAppearanceStyle:                  "శైలి",
    lblHdrAppearanceFontHeading:            "శీర్షిక",
    lblHdrAppearanceFontBody:               "ప్రధాన పాఠం",
    lblHdrAppearanceFontCode:               "కోడ్",
    tipHdrSettings:                         "సెట్టింగ్‌లు",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "చిన్నది చేయి",
    tipWinMaximize:                         "పెద్దది చేయి",
    tipWinRestore:                          "పునరుద్ధరించు",
    tipWinClose:                            "మూసివేయి",

    tipHdrHelp:                             "సహాయం",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "సెట్టింగులు",
    tipStgBack:                             "వెనుకకు",
    tabStgAbout:                            "గురించి",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "సాధారణ",
    lblStgGeneralLang:                      "భాష",
    lblStgGeneralTheme:                     "థీమ్",
    btnStgGeneralThemeDark:                 "చీకటి",
    btnStgGeneralThemeLight:                "వెలుతురు",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "లైవ్ ప్రివ్యూతో కూడిన మార్క్‌డౌన్ ఎడిటర్, ఇది ఎనిమిది మార్కప్ భాషలను చదివి 20+ ఫార్మాట్‌లకు ఎగుమతి చేస్తుంది.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "ప్రత్యామ్నాయ వచనం",
    plhDlgLinkText:                         "వచనం",
    plhDlgLinkUrlOrPath:                    "URL లేదా స్థానిక మార్గం",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "చిత్రాన్ని శోధించండి",
    btnDlgLinkImageModeLinked:              "లింక్ చేయబడింది",
    btnDlgLinkImageModeEmbedded:            "ఎంబెడ్ చేయబడింది",
    tipDlgLinkImageFolder:                  "చిత్రం డాక్యుమెంట్ ఫోల్డర్ లేదా సబ్‌ఫోల్డర్‌లో ఉండాలి.",
    lblDlgLinkRelativePath:                 "సాపేక్ష మార్గం",
    btnDlgLinkInsert:                       "చొప్పించు",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "సేవ్ చేయని మార్పులు -",
    btnDlgUnsavedDiscard:                   "విస్మరించు",
    cfmDlgUnsavedReload:                    "మళ్ళీ లోడ్ చేయాలా? మార్పులు కోల్పోతాయి",
    btnDlgUnsavedReload:                    "మళ్ళీ లోడ్ చేయి",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "బోల్డ్ (Ctrl+B)",
    tipEditorItalic:                        "ఇటాలిక్ (Ctrl+I)",
    tipEditorStrikethrough:                 "స్ట్రైక్‌త్రూ (Ctrl+D)",
    tipEditorHeading:                       "శీర్షిక (Ctrl+H)",
    tipEditorBulletList:                    "బుల్లెట్ జాబితా (Ctrl+L)",
    tipEditorNumberedList:                  "సంఖ్యల జాబితా (Ctrl+U)",
    tipEditorBlockquote:                    "బ్లాక్ కోట్ (Ctrl+Q)",
    tipEditorInlineCode:                    "ఇన్‌లైన్ కోడ్ (Ctrl+E)",
    tipEditorCodeBlock:                     "కోడ్ బ్లాక్ (Ctrl+M)",
    tipEditorLink:                          "లింక్ (Ctrl+K)",
    tipEditorImage:                         "చిత్రం",
    tipEditorHorizontalRule:                "క్షితిజ సమాంతర గీత (Ctrl+R)",
    tipEditorAlignLeft:                     "ఎడమకు సమలేఖనం చేయండి",
    tipEditorAlignCenter:                   "మధ్యకు సమలేఖనం చేయండి",
    tipEditorAlignRight:                    "కుడికి సమలేఖనం చేయండి",
    tipEditorTable:                         "పట్టికను చొప్పించు",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "ప్రివ్యూలో కనుగొను…",
    lblPreviewNoResults:                    "0 ఫలితాలు",
    tipPreviewFindPrev:                     "మునుపటి (Shift+Enter)",
    tipPreviewFindNext:                     "తదుపరి (Enter)",
    tipPreviewFindClose:                    "మూసివేయి (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "సమలేఖనం",
    lblImagePropsWidth:                     "వెడల్పు",
    lblImagePropsHeight:                    "ఎత్తు",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  mr: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "रद्द करा",
    lblStgBackup:                           "सेटिंग्ज",
    msgStgBackupHint:                       "बॅकअप म्हणून ठेवण्यासाठी किंवा इतर संगणकावर हलवण्यासाठी तुमची सेटिंग्ज आणि याद्या एकाच फाईलमध्ये सेव्ह करते.",
    btnStgBackupExport:                     "एक्सपोर्ट…",
    btnStgBackupImport:                     "इमपोर्ट…",
    ttlStgBackupAsk:                        "सेटिंग्ज इमपोर्ट करायच्या का?",
    msgStgBackupAsk:                        "तुमची सध्याची सेटिंग्ज आणि याद्या फाईलमधील सेटिंग्जने बदलल्या जातील. सध्याच्या सेटिंग्जची प्रत ॲपच्या डेटा फोल्डरमध्ये ठेवली आहे.",
    btnStgBackupCancel:                     "रद्द करा",
    btnStgBackupReplace:                    "बदला",
    msgStgBackupImported:                   "सेटिंग्ज इम्पोर्ट केल्या.",
    msgStgBackupOtherApp:                   "ही फाइल अन्य App द्वारे निर्यात केली गेली आहे.",
    msgStgBackupBadFile:                    "ही फाइल वाचण्यायोग्य सेटिंग्ज निर्यात नाही. काहीही बदलले नाही.",
    msgStgBackupFailed:                     "फाइल लिहू शकली नाही. काहीही बदलले नाही.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "नवीन आवृत्ती उपलब्ध आहे:",
    btnUpdateDownload:                      "डाउनलोड करा",
    lblNewsHideForever:                     "पुन्हा दाखवू नका",
    btnNewsOpenLink:                        "अधिक जाणून घ्या",
    tipNewsDismiss:                         "बंद करा",
    tipNewsShow:                            "बातम्या",
    lblStgGeneralNews:                      "yaiol कडून बातम्या दाखवा",
    btnNewsClose:                           "बंद करा",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "पाहण्यासाठी/संपादित करण्यासाठी Markdown फाइल येथे उघडा किंवा टाका.",
    empAppDropFile:                         "Markdown फाइल येथे टाका",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Markdown फाइल उघडा",
    ttlOsdSaveMd:                           "Markdown फाइल सेव्ह करा",
    ttlOsdOpenImage:                        "प्रतिमा निवडा",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "नवीन दस्तावेज",
    tipHdrOpen:                             "Markdown फाइल उघडा",
    lblHdrNewDoc:                           "नवीन तयार करा",
    btnHdrSave:                             "सेव्ह करा",
    tipHdrSave:                             "सेव्ह करा",
    tipHdrSaveAs:                           "म्हणून सेव्ह करा",
    tipHdrConvertFormat:                    "दुसऱ्या स्वरूपात रूपांतरित करा",
    lblHdrConvertTo:                        "यामध्ये रूपांतरित करा",
    lblHdrConvertMarkup:                    "हलके मार्कअप",
    lblHdrConvertEbooks:                    "ई-पुस्तके",
    lblHdrConvertWordProcessor:             "वर्ड प्रोसेसर",
    lblHdrConvertPresentation:              "सादरीकरण",
    lblHdrConvertTypesetting:               "अक्षर जुळणी",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "नोटबुक",
    lblHdrConvertOutline:                   "रूपरेषा",
    ttlHdrConvertSave:                      "रूपांतरित दस्तावेज सेव्ह करा",
    tipHdrPrint:                            "छपाई करा",
    tipHdrSaveHtml:                         "HTML म्हणून सेव्ह करा",
    ttlHdrSaveHtml:                         "HTML म्हणून सेव्ह करा",
    tipHdrSavePdf:                          "PDF म्हणून सेव्ह करा",
    ttlHdrSavePdf:                          "PDF म्हणून सेव्ह करा",
    tipHdrZoomOut:                          "फॉन्ट आकार कमी करा",
    tipHdrZoomIn:                           "फॉन्ट आकार वाढवा",
    tipHdrModeSplit:                        "विभाजित दृश्य",
    tipHdrShowEditor:                       "संपादक दाखवा",
    tipHdrViewRender:                       "पूर्वावलोकन दाखवा",
    tipHdrToc:                              "विषय सूची",
    tipHdrTocLevel:                         "स्तर {n} पर्यंत मर्यादित करा",
    tipHdrTocCollapse:                      "संकुचित करा",
    tipHdrTocExpand:                        "विस्तृत करा",
    tipHdrAppearance:                       "शैली आणि फॉन्ट",
    lblHdrAppearanceStyle:                  "शैली",
    lblHdrAppearanceFontHeading:            "शीर्षक",
    lblHdrAppearanceFontBody:               "मुख्य मजकूर",
    lblHdrAppearanceFontCode:               "कोड",
    tipHdrSettings:                         "सेटिंग्ज",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "लहान करा",
    tipWinMaximize:                         "मोठे करा",
    tipWinRestore:                          "पुनर्संचयित करा",
    tipWinClose:                            "बंद करा",

    tipHdrHelp:                             "मदत",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "सेटिंग्ज",
    tipStgBack:                             "मागे",
    tabStgAbout:                            "बद्दल",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "सामान्य",
    lblStgGeneralLang:                      "भाषा",
    lblStgGeneralTheme:                     "थीम",
    btnStgGeneralThemeDark:                 "गडद",
    btnStgGeneralThemeLight:                "हलका",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "लाइव्ह पूर्वावलोकनासह मार्कडाउन संपादक जो आठ मार्कअप भाषा वाचतो आणि 20+ फॉरमॅटमध्ये निर्यात करतो.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "पर्यायी मजकूर",
    plhDlgLinkText:                         "मजकूर",
    plhDlgLinkUrlOrPath:                    "URL किंवा स्थानिक मार्ग",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "प्रतिमा शोधा",
    btnDlgLinkImageModeLinked:              "लिंक केलेले",
    btnDlgLinkImageModeEmbedded:            "एम्बेड केलेले",
    tipDlgLinkImageFolder:                  "प्रतिमा दस्तऐवज फोल्डरमध्ये किंवा उपफोल्डरमध्ये असणे आवश्यक आहे.",
    lblDlgLinkRelativePath:                 "सापेक्ष मार्ग",
    btnDlgLinkInsert:                       "घाला",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "न सेव्ह केलेले बदल -",
    btnDlgUnsavedDiscard:                   "टाकून द्या",
    cfmDlgUnsavedReload:                    "पुन्हा लोड करायचे? बदल गमावले जातील",
    btnDlgUnsavedReload:                    "पुन्हा लोड करा",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "ठळक (Ctrl+B)",
    tipEditorItalic:                        "तिर्यक (Ctrl+I)",
    tipEditorStrikethrough:                 "स्ट्राइकथ्रू (Ctrl+D)",
    tipEditorHeading:                       "शीर्षक (Ctrl+H)",
    tipEditorBulletList:                    "बुलेट सूची (Ctrl+L)",
    tipEditorNumberedList:                  "अंक सूची (Ctrl+U)",
    tipEditorBlockquote:                    "ब्लॉक कोट (Ctrl+Q)",
    tipEditorInlineCode:                    "इनलाइन कोड (Ctrl+E)",
    tipEditorCodeBlock:                     "कोड ब्लॉक (Ctrl+M)",
    tipEditorLink:                          "लिंक (Ctrl+K)",
    tipEditorImage:                         "चित्र",
    tipEditorHorizontalRule:                "क्षैतिज रेषा (Ctrl+R)",
    tipEditorAlignLeft:                     "डावीकडे संरेखित करा",
    tipEditorAlignCenter:                   "मध्यभागी संरेखित करा",
    tipEditorAlignRight:                    "उजवीकडे संरेखित करा",
    tipEditorTable:                         "टेबल घाला",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "पूर्वावलोकनात शोधा…",
    lblPreviewNoResults:                    "0 परिणाम",
    tipPreviewFindPrev:                     "मागील (Shift+Enter)",
    tipPreviewFindNext:                     "पुढील (Enter)",
    tipPreviewFindClose:                    "बंद करा (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "संरेखन",
    lblImagePropsWidth:                     "रुंदी",
    lblImagePropsHeight:                    "उंची",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },

  tl: {

    // Prefix:Global - Scope:shared across all apps
    btnGlobalCancel:                        "Kanselahin",
    lblStgBackup:                           "Mga Setting",
    msgStgBackupHint:                       "I-save ang iyong mga setting at listahan sa isang file, para panatilihin bilang backup o ilipat sa ibang computer.",
    btnStgBackupExport:                     "I-export…",
    btnStgBackupImport:                     "I-import…",
    ttlStgBackupAsk:                        "I-import ang mga setting?",
    msgStgBackupAsk:                        "Ang iyong kasalukuyang mga setting at listahan ay papalitan ng mga nasa file. Ang kopya ng mga kasalukuyan ay itatago sa folder ng data ng app.",
    btnStgBackupCancel:                     "Kanselahin",
    btnStgBackupReplace:                    "Palitan",
    msgStgBackupImported:                   "Na-import na ang mga setting.",
    msgStgBackupOtherApp:                   "Ang file na ito ay na-export ng ibang app.",
    msgStgBackupBadFile:                    "Ang file na ito ay hindi nababasang export ng mga setting. Walang binago.",
    msgStgBackupFailed:                     "Hindi ma-isulat ang file. Walang binago.",

    // Prefix:Update - Scope:in-app update notification banner
    lblUpdateAvailable:                     "May bagong bersyon:",
    btnUpdateDownload:                      "I-download",
    lblNewsHideForever:                     "Huwag nang ipakita muli",
    btnNewsOpenLink:                        "Matuto pa",
    tipNewsDismiss:                         "Isara",
    tipNewsShow:                            "Balita",
    lblStgGeneralNews:                      "Ipakita ang balita mula sa yaiol",
    btnNewsClose:                           "Isara",

    // Prefix:App - Scope:app-level empty states
    empAppNoFile:                           "Buksan o i-drop ang isang Markdown na file dito para tingnan/i-edit.",
    empAppDropFile:                         "I-drop ang isang Markdown na file dito",

    // Prefix:Osd - Scope:OS native dialog titles
    ttlOsdOpenMd:                           "Buksan ang Markdown na file",
    ttlOsdSaveMd:                           "I-save ang Markdown na file",
    ttlOsdOpenImage:                        "Pumili ng Larawan",

    // Prefix:Hdr - Scope:top toolbar buttons and tooltips
    tipHdrNew:                              "Bagong dokumento",
    tipHdrOpen:                             "Buksan ang Markdown na file",
    lblHdrNewDoc:                           "Gumawa ng bago",
    btnHdrSave:                             "I-save",
    tipHdrSave:                             "I-save",
    tipHdrSaveAs:                           "I-save bilang",
    tipHdrConvertFormat:                    "I-convert sa ibang format",
    lblHdrConvertTo:                        "I-convert sa",
    lblHdrConvertMarkup:                    "Magaan na markup",
    lblHdrConvertEbooks:                    "E-libro",
    lblHdrConvertWordProcessor:             "Word processor",
    lblHdrConvertPresentation:              "Presentasyon",
    lblHdrConvertTypesetting:               "Pagsasaayos ng tipo",
    lblHdrConvertXml:                       "XML",
    lblHdrConvertNotebook:                  "Notebook",
    lblHdrConvertOutline:                   "Balangkas",
    ttlHdrConvertSave:                      "I-save ang na-convert na dokumento",
    tipHdrPrint:                            "I-print",
    tipHdrSaveHtml:                         "I-save bilang HTML",
    ttlHdrSaveHtml:                         "I-save bilang HTML",
    tipHdrSavePdf:                          "I-save bilang PDF",
    ttlHdrSavePdf:                          "I-save bilang PDF",
    tipHdrZoomOut:                          "Paliitin ang font",
    tipHdrZoomIn:                           "Palakihin ang font",
    tipHdrModeSplit:                        "Hatíng tanawin",
    tipHdrShowEditor:                       "Ipakita ang editor",
    tipHdrViewRender:                       "Ipakita ang preview",
    tipHdrToc:                              "Talaan ng Nilalaman",
    tipHdrTocLevel:                         "Limitahan sa antas {n}",
    tipHdrTocCollapse:                      "Tiklupin",
    tipHdrTocExpand:                        "Palawakin",
    tipHdrAppearance:                       "Estilo at mga font",
    lblHdrAppearanceStyle:                  "Estilo",
    lblHdrAppearanceFontHeading:            "Pamagat",
    lblHdrAppearanceFontBody:               "Nilalaman",
    lblHdrAppearanceFontCode:               "Code",
    tipHdrSettings:                         "Mga Setting",

    // Prefix:Win - Scope:window bar (the app's own title bar)
    tipWinMinimize:                         "Paliitin",
    tipWinMaximize:                         "Palakihin",
    tipWinRestore:                          "Ibalik",
    tipWinClose:                            "Isara",

    tipHdrHelp:                             "Tulong",

    // Prefix:Stg - Scope:settings view
    ttlStg:                                 "Mga Setting",
    tipStgBack:                             "Bumalik",
    tabStgAbout:                            "Tungkol sa",

    // Prefix:StgGeneral - Scope:settings view (General tab)
    tabStgGeneral:                          "Pangkalahatan",
    lblStgGeneralLang:                      "Wika",
    lblStgGeneralTheme:                     "Tema",
    btnStgGeneralThemeDark:                 "Madilim",
    btnStgGeneralThemeLight:                "Maliwanag",

    // Prefix:StgAbout - Scope:settings view (About tab)
    msgStgAboutDesc:                        "Markdown editor na may live na preview na nagbabasa ng walong markup language at nag-e-export sa 20+ format.",

    // Prefix:DlgLink - Scope:link/image insert dialog
    plhDlgLinkAltText:                      "Alternatibong teksto",
    plhDlgLinkText:                         "Teksto",
    plhDlgLinkUrlOrPath:                    "URL o lokal na landas",
    plhDlgLinkUrl:                          "URL",
    tipDlgLinkBrowse:                       "Maghanap ng larawan",
    btnDlgLinkImageModeLinked:              "Naka-link",
    btnDlgLinkImageModeEmbedded:            "Naka-embed",
    tipDlgLinkImageFolder:                  "Ang larawan ay dapat nasa folder ng dokumento o isang subfolder.",
    lblDlgLinkRelativePath:                 "Kaugnay na landas",
    btnDlgLinkInsert:                       "Ipasok",

    // Prefix:DlgUnsaved - Scope:unsaved changes confirmation
    cfmDlgUnsavedMsg:                       "Hindi pa-save na mga pagbabago -",
    btnDlgUnsavedDiscard:                   "Itapon",
    cfmDlgUnsavedReload:                    "I-reload? Mawawala ang mga pagbabago",
    btnDlgUnsavedReload:                    "I-reload",

    // Prefix:Editor - Scope:markdown editor area and toolbar
    tipEditorBold:                          "Matapang (Ctrl+B)",
    tipEditorItalic:                        "Italic (Ctrl+I)",
    tipEditorStrikethrough:                 "Binura (Ctrl+D)",
    tipEditorHeading:                       "Pamagat (Ctrl+H)",
    tipEditorBulletList:                    "Listahan ng bullet (Ctrl+L)",
    tipEditorNumberedList:                  "Nakalistang may bilang (Ctrl+U)",
    tipEditorBlockquote:                    "Bloke ng sipi (Ctrl+Q)",
    tipEditorInlineCode:                    "Inline na code (Ctrl+E)",
    tipEditorCodeBlock:                     "Bloke ng code (Ctrl+M)",
    tipEditorLink:                          "Link (Ctrl+K)",
    tipEditorImage:                         "Larawan",
    tipEditorHorizontalRule:                "Pahalang na linya (Ctrl+R)",
    tipEditorAlignLeft:                     "I-align sa kaliwa",
    tipEditorAlignCenter:                   "I-align sa gitna",
    tipEditorAlignRight:                    "I-align sa kanan",
    tipEditorTable:                         "Ipasok ang talahanayan",

    // Prefix:Preview - Scope:preview panel and find bar
    plhPreviewFind:                         "Hanapin sa preview…",
    lblPreviewNoResults:                    "0 resulta",
    tipPreviewFindPrev:                     "Nakaraan (Shift+Enter)",
    tipPreviewFindNext:                     "Susunod (Enter)",
    tipPreviewFindClose:                    "Isara (Escape)",

    // Prefix:ImageProps - Scope:inline image property popup
    lblImagePropsAlign:                     "pagkakahanay",
    lblImagePropsWidth:                     "lapad",
    lblImagePropsHeight:                    "taas",
    plhImagePropsPx:                        "px",
    tipImagePropsApply:                     "apply",
    tipImagePropsClear:                     "clear",
    btnImagePropsRemoveStyle:               "remove style block",

  },
};

export const LANGUAGES = [
  { key: 'ar', label: 'العربية' },
  { key: 'bn', label: 'বাংলা' },
  { key: 'bg', label: 'Български' },
  { key: 'ca', label: 'Català' },
  { key: 'zh_CN', label: '简体中文' },
  { key: 'zh_TW', label: '繁體中文' },
  { key: 'cs', label: 'Čeština' },
  { key: 'da', label: 'Dansk' },
  { key: 'de', label: 'Deutsch' },
  { key: 'en', label: 'English' },
  { key: 'es', label: 'Español' },
  { key: 'fr', label: 'Français' },
  { key: 'gl', label: 'Galego' },
  { key: 'el', label: 'Ελληνικά' },
  { key: 'ha', label: 'Hausa' },
  { key: 'he', label: 'עברית' },
  { key: 'hi', label: 'हिन्दी' },
  { key: 'hr', label: 'Hrvatski' },
  { key: 'hu', label: 'Magyar' },
  { key: 'hy', label: 'Հայերեն' },
  { key: 'id', label: 'Indonesia' },
  { key: 'it', label: 'Italiano' },
  { key: 'ja', label: '日本語' },
  { key: 'ko', label: '한국어' },
  { key: 'lt', label: 'Lietuvių' },
  { key: 'mk', label: 'Македонски' },
  { key: 'mr', label: 'मराठी' },
  { key: 'ms', label: 'Melayu' },
  { key: 'nl', label: 'Nederlands' },
  { key: 'nb', label: 'Norsk' },
  { key: 'fa', label: 'فارسی' },
  { key: 'pa', label: 'ਪੰਜਾਬੀ' },
  { key: 'pl', label: 'Polski' },
  { key: 'pt_BR', label: 'Português (Brasil)' },
  { key: 'pt_PT', label: 'Português (Portugal)' },
  { key: 'ro', label: 'Română' },
  { key: 'ru', label: 'Русский' },
  { key: 'sk', label: 'Slovenčina' },
  { key: 'sl', label: 'Slovenščina' },
  { key: 'sr', label: 'Српски' },
  { key: 'sv', label: 'Svenska' },
  { key: 'sw', label: 'Kiswahili' },
  { key: 'fi', label: 'Suomi' },
  { key: 'ta', label: 'தமிழ்' },
  { key: 'te', label: 'తెలుగు' },
  { key: 'th', label: 'ไทย' },
  { key: 'tl', label: 'Filipino' },
  { key: 'tr', label: 'Türkçe' },
  { key: 'ur', label: 'اردو' },
  { key: 'vi', label: 'Tiếng Việt' },
  { key: 'uk', label: 'Українська' },
  { key: 'yo', label: 'Yorùbá' },
];

const base = TRANSLATIONS.en;

// ⚠ useT MUST return a useMemo-wrapped function. The bare form
//   `return (key) => ...` produces a new function every render, which destabilizes
//   every useCallback/useEffect depending on `t` → infinite render loop, EMFILE crashes.
//   See CLAUDE-i18n.md → "useT() must memoize". Do not "simplify" this.
export function useT(langKey) {
  return useMemo(() => {
    const lang = TRANSLATIONS[langKey] || base;
    return (key) => lang[key] ?? base[key] ?? key;
  }, [langKey]);
}

export function getT(langKey) {
  const lang = TRANSLATIONS[langKey] || base;
  return (key) => lang[key] ?? base[key] ?? key;
}
