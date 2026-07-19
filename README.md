# 📊 Stock — Suivi des analyses actions

Suivi personnel d'analyses fondamentales d'actions pour un investissement long terme (PEA + CTO), avec **filtre charia** appliqué à toutes les sélections.

> **39 lignes** suivies au 19/07/2026 (38 sociétés + 1 ETF charia) · Fichier maître : [`RECAP.md`](RECAP.md) · Vue visuelle : [`Recap_dashboard.html`](Recap_dashboard.html) *(à ouvrir dans un navigateur)*

## 🗂️ Structure du projet

| Fichier / dossier | Rôle |
|---|---|
| `README.md` | Ce fichier — présentation et mode d'emploi |
| `RECAP.md` | **Vue maître** : classement par score global, diversification, table charia, scorecard comparée, agenda consolidé, seuils d'alerte |
| `Recap_dashboard.html` | Vue d'ensemble visuelle (cartes triées par score, heatmap, agenda) — 100 % local, aucun serveur requis |
| `fiches/<Société>_analyse.md` (×39) | Fiche par ligne (dont l'ETF HSBC Islamic) : identité, business/moat, scorecard /10, risques, plan d'action + **tableau de check-ins** (une ligne par événement) |
| `pages/` (×39 + index) | **Une page HTML détaillée par ligne** — en-tête (cours, statut, stats), scorecard colorée, verdict charia, notes du dernier snapshot et fiche complète convertie. Entrée : [`pages/index.html`](pages/index.html) |
| `holdings-lu-en-ie000x9fti22 (7).xls` | Composition officielle HSBC de l'ETF MSCI World Islamic (15/07/2026) — à re-télécharger aux rebalancements MSCI |
| `tools/generate_pages.js` | Générateur des pages : `node tools/generate_pages.js` (à relancer après chaque check pour régénérer les 30 pages à jour) |
| `Essilor_dashboard.html` / `Vusion_dashboard.html` | Dashboards graphiques détaillés par société |
| `data/` | **Snapshots datés** des données de marché (`AAAA-MM-JJ.json`, un par date de collecte, jamais modifiés a posteriori) — voir `data/README.md` |
| `Stock_analyse.xlsx` | Analyses manuelles |

## ☪️ Filtre charia

Toute société est screenée **avant** d'entrer dans le suivi :

1. **Secteurs exclus** : finance conventionnelle (banques, assurance, réseaux de paiement), alcool, tabac, porc, jeux d'argent, divertissement adulte.
2. **Ratios AAOIFI (approximatifs)** : dette porteuse d'intérêts / capitalisation **< 30-33 %** ; liquidités porteuses d'intérêts / capitalisation < 30-33 % ; revenus non conformes < 5 %.
3. Le verdict est documenté dans `RECAP.md` §3 et dans chaque fiche. Cas particuliers actuels : **Vinci ⚠️ limite** (à valider via screener type Zoya/Musaffa) · **Safran ⚠️** (ratios OK mais part défense ~15-20 % du CA — à trancher avant toute position) · **Bénéteau ⚠️** (liquidités ≈ 39 % de la capi) · **Engie ❌ non conforme** (dette ≈ 57 % de la capi — fiche conservée en veille uniquement, pas de position).

## 🔄 Routine de check (à chaque publication / événement)

1. Relever le cours, calculer le Δ vs baseline · archiver les données du jour dans `data/AAAA-MM-JJ.json` (nouveau fichier, ne jamais modifier les anciens)
2. Lire la publication : les indicateurs à vérifier sont listés dans la fiche `fiches/<Société>_analyse.md`
3. Ajouter une ligne au tableau de suivi de la fiche
4. Mettre à jour `RECAP.md` (§1 vue d'ensemble, §5 agenda, §6 alertes) et les dashboards
5. Régénérer les pages détaillées : `node tools/generate_pages.js`
6. Décider selon le plan d'action prédéfini — **jamais sur l'émotion du jour**

## ➕ Ajouter une société

1. **☪️ Filtre charia d'abord** (secteur + ratios)
2. Analyse via la grille : identité → business/moat → chiffres → risques → valorisation → scorecard /10 → plan d'action
3. Créer `fiches/<Société>_analyse.md` (baseline + tableau de suivi)
4. L'ajouter dans `RECAP.md` et dans le tableau `COMPANIES` de `Recap_dashboard.html` (avec secteur + zone)
5. Archiver les données du jour dans `data/`
6. Noter la prochaine publication dans l'agenda

## 📅 Prochaine grosse échéance

**29 publications entre le 23/07 et le ~06/08/2026** (TotalEnergies + SAP 23/07 · Michelin 27/07 · Essilor + Air Liquide + Safran + GTT 28/07 · Microsoft + L'Oréal + Hermès + Danone + Qualcomm 29/07 · Vusion + Schneider + SPIE + Sanofi + Ferrari 30/07 · Chevron 31/07 · Vinci + Soitec + Engie + Bénéteau + Legrand + Moncler + Riber fin juil. · Novo + Eli Lilly 05/08 · Uber début août · Constellation 06/08), puis Nvidia 26/08, Broadcom ~02/09, Inditex mi-septembre, Micron 29/09, et TSMC + ASML + J&J mi-octobre.

---

*Les scores et ratios sont des estimations personnelles à partir de sources publiques (Boursorama, Zonebourse, Yahoo Finance, stockanalysis.com, communiqués des sociétés…). Rien ici ne constitue un conseil en investissement.*
