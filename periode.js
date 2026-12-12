// Période actuellement en cours : changez seulement cette valeur (P1, P2, P3…) pour passer à la période suivante.
const PERIODE_EN_COURS = "P1";

// Contenu des dossiers de premier niveau (Grammaire, Vocabulaire, Version, Thème…).
// Le dossier vert « Période en cours » est rempli automatiquement avec les exercices
// dont l'étiquette periode est égale à PERIODE_EN_COURS.
// Un dossier peut contenir des "dossiers" (sous-dossiers) et/ou des "fichiers".
// IMPORTANT : ne mettre periode: "P1" que sur UNE seule des deux entrées d'un fichier présent dans plusieurs dossiers (sinon il apparaît deux fois dans « Période en cours »).
// Un fichier : { nom: "Titre affiché", url: "chemin/vers/exercice.html", pictos: ["conj"] }
// pictos possibles : decl, conj, voc, exp, vers, theme, mix

const PERIODE = [
  {
    nom: "Grammaire",
    dossiers: [
      {
        nom: "Conjugaison",
        fichiers: [
          { nom: "Conj 01 — Identification et traduction de formes verbales", url: "exercices-langues/conjugaison/conjugaison_identification-traduction-formes-verbales.html", pictos: ["conj"] },
          { nom: "Conj 02 — Identifier (mode, temps, voix), puis traduire", url: "exercices-langues/conjugaison/conjugaison_02_identification-puis-traduction.html", pictos: ["conj"] }
        ]
      },
          {
        nom: "Déclinaisons",
        fichiers: [
          { nom: "Décl 01 — Les pièges des terminaisons", url: "exercices-langues/pieges-terminaisons-onglets.html", pictos: ["decl"] },
          { nom: "Décl 02 — Identifier les formes des 5 déclinaisons", url: "exercices-langues/declinaisons/declinaisons_02_identifier-formes-5-declinaisons.html", pictos: ["decl"] }
        ]
      },
      {
        nom: "Syntaxe",
        fichiers: [
          { nom: "SYNT 01 — Traduire une proposition infinitive", url: "exercices-langues/syntaxe/syntaxe_01_traduire-une-proposition-infinitive.html", pictos: ["vers"], periode: "P1" }
        ]
      }
    ]
  },
  { nom: "Vocabulaire", fichiers: [] },
  {
    nom: "Version",
    fichiers: [
      { nom: "SYNT 01 — Traduire une proposition infinitive", url: "exercices-langues/syntaxe/syntaxe_01_traduire-une-proposition-infinitive.html", pictos: ["vers"] }
    ]
  },
  { nom: "Thème", fichiers: [] }
];
