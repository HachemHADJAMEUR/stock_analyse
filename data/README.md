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
| `2026-07-20.json` | Pulse check journalier sans publication (39 lignes) — plusieurs lectures « low confidence » marquées comme non fiables (Hermès, Vinci, Moncler, Vusion, Western Digital) |
| `2026-07-23.json` | Check événementiel Soitec (CA T1'27 : +23% CA, Photonics-SOI doublé, guidance T2 +30%, usine Singapour qualifiée, cours +24% en séance) **+ ajout de Tesla** (40ᵉ ligne, nouvelle analyse) suite aux résultats Q2 2026 (CA record +26%, livraisons record +25%, mais marge opérationnelle effondrée à 1,4% et BPA raté de -39% — titre -7 à -9% à l'ouverture) |
| `2026-07-28.json` | Check événementiel journée PEA-qualité S1 2026 (4 publications) : EssilorLuxottica (CA +9,7% tcc, marge ajustée 18,6% soit +80pbs tcc, myopie +24%, AI glasses quasi doublées, titre +2,0%), Air Liquide (CA +2,6% comparable, ROC +10,2% hors change, marge +110pbs hors énergie/PPA, mais dette nette 13,9 Md€ suite acquisition DIG Airgas, titre -2,05%), Safran (CA +19% comparable, marge ROC 18,4%, FCF +28% vs consensus, **guidance 2026 relevée**, titre +2,9%) et GTT (CA/EBITDA quasi stables, résultat net +16,9% mais porté par le financier, carnet record 1,853 Md€, guidance confirmée non relevée, titre -2,8% — score ajusté 7,3→7,1). Safran/GTT sans PDF fourni, recherchés via WebSearch/WebFetch. |
| `2026-07-29.json` | Check événementiel L'Oréal (CA S1 +6,8% comparable, marge record 21,3%, titre +0,16%), Hermès (CA S1 +6% tcc, marge 41%, mais titre -11,6% sur crainte Chine), Danone (T2 +4,2% comparable > consensus, mais Chine ralentit nettement, titre -2,3%), et SK Hynix (résultats du 28/07 rattrapés : CA +257% YoY, marge opérationnelle record 76%, mais ratés vs consensus, titre -9,6%, **-23,9% vs baseline — seuil d'alerte franchi**). Microsoft et Qualcomm publient après clôture US le 29/07, non couverts (à checker le 30/07). Achat personnel : 3 Essilor @ 171,00 € en PEA. |
