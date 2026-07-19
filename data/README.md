# 📁 data/ — Archives des données de marché

Chaque fichier `AAAA-MM-JJ.json` est un **instantané daté** des données téléchargées lors d'une session d'analyse ou d'un check (cours, capitalisations, PER, rendements, scores, notes d'actualité).

**Utilité** :
- Tracer l'évolution des cours et des valorisations entre les checks
- Recalculer les Δ vs baseline sans re-chercher
- Reconstituer l'historique des décisions (chaque snapshot correspond à un état du `RECAP.md`)

**Convention** :
- 1 fichier par date de collecte (`2026-07-17.json`, `2026-07-28.json`…)
- À chaque check (publication, événement), créer un nouveau fichier daté — ne jamais modifier les anciens
- Les prix sont en devise locale (EUR, USD, DKK), la date réelle du cours est dans `priceDate`

| Fichier | Contenu |
|---|---|
| `2026-07-17.json` | Snapshot initial : 12 sociétés (baselines de toutes sauf Essilor, baseline 14/05/2026) |
| `2026-07-18.json` | Ajout de 20 sociétés : Eli Lilly, TotalEnergies, L'Oréal, SPIE, Engie (❌ charia, veille), Sanofi, Bénéteau, Hermès, SAP, Legrand, Ferrari, Moncler, Inditex, Danone, GTT, Chevron, Safran (⚠️ défense), Michelin, Uber, Riber — baselines 18/07/2026 |
| `2026-07-19.json` | Ajout de 7 lignes : TSMC, Micron (⚠️ pic de cycle), Qualcomm, Broadcom (« pioches et pelles » IA), puis ETF HSBC MSCI World Islamic (composition du 15/07, top 10 + pays inclus), SK Hynix, Western Digital — baselines 19/07/2026 |
