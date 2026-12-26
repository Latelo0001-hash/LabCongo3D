# Architecture publique LabCongo

Six entrées principales ; les sous-rubriques sont accessibles dans chaque page.

| Rubrique | Adresse | Contenus |
| --- | --- | --- |
| Accueil | `/` | Film d’ouverture, puis dans l’ordre : besoin et mission, chiffres du contexte national, approche (film de l’école), projet pilote, territoires (résumé), expérience antérieure (résumé), avant/après (07, parcours au défilement), équipe, soutenir LabCongo en dernier |
| Notre vision | `/notre-vision` | Vision et enjeu national réunis (01, un seul titre, puis la carte chiffrée de l’enjeu, ancre `#enjeu-national`), pourquoi LabCongo, mission, approche (résumé), équipe |
| LabCongo dans les écoles | `/labcongo-dans-les-ecoles` | Modèle, équiper une école, expériences scientifiques, carte RDC. Sous-pages (sous-navigation, pied de page, rubrique allumée dans le menu) : Notre approche `/notre-approche` (piliers, diagnostic, parcours, lien vers le voyage en images `/experience`) et Projet pilote `/projet-pilote` (pourquoi maintenant, phases, diagnostic, effets, résultats, indicateurs, suivi) |
| Sciences & jeunes | `/sciences-jeunes` | Expérimentation, minerais RDC, matériaux, énergie et batteries, métiers, clubs et challenges |
| Impact | `/impact` | Résultats validés, projet de dialyse et expérience hospitalière antérieure, Stories, avant/après (parcours au défilement, juste après les réalisations), actualités, rapport d’impact |
| Nous soutenir | `/nous-soutenir` | Faire un don, équiper une école, partenaire, bénévole, contact |

## Un contenu, un seul endroit (9 décembre 2026)

Chaque contenu détaillé vit sur une seule page ; ailleurs, un résumé et un lien.

- L’approche détaillée : Notre approche. Résumés : Notre vision, LabCongo dans les écoles (cartes des trois piliers).
- Le film du parcours en RDC : l’accueil seulement.
- La carte des provinces : LabCongo dans les écoles. Résumé sur l’accueil.
- Les indicateurs de suivi : Projet pilote. Impact les affiche quand des résultats sont publiés, sinon renvoie au pilote.
- L’expérience antérieure (projet de dialyse) : Impact. Résumé sur l’accueil.
- Exception voulue (26 décembre 2026) : le parcours avant / après est en entier à la fois sur l’accueil (section 07, à la place de « À découvrir ») et sur Impact. Un seul composant, `ImpactBeforeAfter`.
- Impact ne présente pas de « projets réalisés » tant qu’aucun n’est publié : « Les projets à venir ».

## Continuité des liens

- `/a-propos` redirige vers Notre vision, avec conservation des ancres ; `#experience` rejoint Impact / dialyse.
- `/activites-realisations` et `/ecoles` rejoignent les établissements, ou Impact pour les anciennes ancres de réalisations et galerie.
- `/actualites` rejoint Impact / actualités ; les articles individuels gardent leur adresse.
- `/realisations` rejoint Impact / avant-après ; `/projets` rejoint Impact / résultats.
- Les fiches d’écoles, de projets, de membres et les pages de détail du modèle, du pilote et du matériel restent accessibles par les liens de contenu.
- Contact reste accessible directement et se trouve également dans Nous soutenir.

## Contenu à compléter

Aucun résultat, partenaire, témoignage, événement ou rapport n’est inventé. Les rubriques utilisent les publications validées et affichent un état explicite lorsqu’elles sont vides. Le volet dialyse nécessite encore une documentation détaillée ; l’expérience hospitalière est présentée comme antérieure au projet scolaire.

Les chiffres de l’accueil décrivent l’enseignement secondaire en RDC en 2023–2024, avec source et couverture ; ce ne sont pas les résultats de l’association.
