# 📊 RECAP — Suivi des analyses actions

> Fichier maître · Dernière mise à jour : **31/07/2026** (check ciblé bloc Semi-conducteurs/Mémoire — rallye mémoire Corée) · **40 lignes** suivies (39 sociétés + 1 ETF) · ☪️ Filtre charia appliqué (financières exclues · Vinci ✅ validée le 19/07 · Safran ⚠️ défense à trancher · Engie ❌ non conforme, veille)
> Vue d'ensemble HTML : `Recap_dashboard.html` · Données brutes archivées : dossier `data/`
> **⚠️ Note sur le check du 20/07** : cours relevés via recherche web agrégée (pas un flux de marché unique) ; plusieurs tickers ont renvoyé des cotations contradictoires entre sources (probable mélange de caches) — ces lignes gardent leur dernier cours fiable et portent un tag ⚠️ *à vérifier* plutôt qu'un chiffre non fiable. **Vinci en particulier** : re-suspicion du même type d'erreur que le 17/07 (une lecture à 118 €, une autre à 126 € — cette dernière cohérente avec ton PRU réel de 127,50 €) → **ne rien décider dessus avant vérification au courtier.** Détail complet : `data/2026-07-20.json`.
> **✅ Correction du 21/07** : **Riber** et **Soitec** avaient bien été polluées le 20/07 (cache/mélange de sources). Cours vérifiés le 21/07 17:35 par recoupement de deux sources indépendantes (Boursorama + Fortuneo, données Euronext, chiffres identiques) : **Riber 10,36 €** (+6,58 % séance) et **Soitec 95,48 €** (+10,51 % séance) — remplacent les chiffres du 20/07 dans le tableau ci-dessous.
> **🔔 23/07 — Soitec publie son CA T1'27 (anticipé)** : CA 113 M€ (**+23 %**, au-dessus de l'objectif +15 %), Photonics-SOI doublé sur un an, Edge & Cloud AI = 57 % du CA, usine Singapour qualifiée, guidance T2 +30 % et Photonics FY27 > 2× FY26. Titre **+24 % en séance** (≈ 119 €, intrajournalier 113,40-128,00 €, cours encore volatile — marché ouvert au moment du check). Détail complet : `data/2026-07-23.json` et `fiches/Soitec_analyse.md`.
> **🆕 23/07 — Ajout de Tesla (40ᵉ ligne)** : suite aux résultats Q2 2026 (publiés le 22/07 après clôture US) — CA record 28,2 Md$ (+26 %), livraisons record +25 %, mais **marge opérationnelle effondrée à 1,4 %** (vs 4,1 % un an plus tôt) et BPA raté de -39 % vs consensus. Titre **-7 à -9 % à l'ouverture du 23/07** (≈ 345 $, à revérifier en clôture). Score initial **5,9** — croissance et diversification solides (auto + énergie + services + IA/robotique), mais rentabilité et valorisation (~320× le résultat GAAP) sont les points faibles. Détail complet : `data/2026-07-23.json`, `fiches/Tesla_analyse.md` et `data/TSLA-Q2-2026-Update.pdf` (fourni par l'utilisateur).
> **🔔 28/07 — Jour J : les 4 publications de la journée PEA-qualité sont sorties (EssilorLuxottica, Air Liquide, Safran, GTT).** **Essilor** : CA +9,7 % à tcc, marge opérationnelle ajustée 18,6 % (+80 pbs à tcc) — nette amélioration vs la pression sur les marges notée en mai ; myopie +24 % et lunettes IA quasi doublées au T2 confirment la thèse med-tech ; titre +2,0 % en séance. **Air Liquide** : CA +2,6 % comparable (accélération T2 à +3,5 %), ROC +10,2 % hors change, marge 20,9 % (+110 pbs hors énergie/PPA) — effet de levier net favorable ; mais dette nette bondit à 13,9 Md€ (ratio dette/fonds propres 45,1 % vs 31,2 % fin 2025) suite à l'acquisition DIG Airgas (~3 Md€) et aux dividendes versés ; titre -2,05 % en séance malgré des résultats solides. **Safran** : publication **record**, CA +19 % comparable porté par les services civils (+40 %) et pièces de rechange (+28 %), marge ROC 18,4 %, FCF 2,6 Md€ (+28 % vs consensus) — **guidance 2026 relevée** sur toutes les lignes (CA, ROC, FCF) ; titre +2,9 % en séance, accueil très positif. La décision charia (part défense) reste le seul bloqueur, indépendamment de l'excellente publication. **GTT** : CA et EBITDA quasi stables (−0,4 %/−0,3 %), résultat net +16,9 % (porté par le financier, pas l'opérationnel), carnet de commandes record 1,853 Md€ (65 commandes dont 56 méthaniers), mais guidance 2026 **confirmée sans relèvement** — titre -2,8 % en séance, la dynamique de croissance semble cassée malgré le carnet record (score ajusté 7,3 → 7,1). Détail complet : `data/2026-07-28.json`, `fiches/Essilor_analyse.md`, `fiches/AirLiquide_analyse.md`, `fiches/Safran_analyse.md`, `fiches/GTT_analyse.md`.
> **🛒 29/07 — Achat personnel : 3 Essilor @ 171,00 € (PEA)**, un jour après la publication S1 (accueillie positivement). Position PEA Essilor : 5 → **8 titres**. Achat quasiment au niveau de la baseline (171,10 €), cohérent avec la thèse « accumulation progressive ».
> **🔔 29/07 — 3 des 6 publications du jour sont sorties : L'Oréal, Hermès, Danone** (Microsoft et Qualcomm publient ce soir après clôture US — non encore disponibles ; SK Hynix a en fait publié la veille, 28/07, et est rattrapée ici). **L'Oréal** : CA S1 23,8 Md€ (**+6,8 % comparable**, accélération confirmée au T2), marge d'exploitation **record 21,3 % (+20 pbs)**, résultat net 3,55 Md€ — accueil calme du marché (+0,16 % en séance), la bonne nouvelle semblait déjà intégrée. **Hermès** : CA S1 8,2 Md€ (+6 % tcc), marge opérationnelle 41,0 %, maroquinerie +10,2 %, Amériques/Japon en double digit — résultats solides mais titre en **chute de −11,6 %**, le marché sanctionnant l'absence de rebond confirmé en Chine. **Danone** : T2 7,22 Md€ (**+4,2 % comparable, au-dessus du consensus +3,7 %**), marge 13,3 %, guidance 2026 confirmée — mais titre −2,3 % sur un net ralentissement en Chine (+3,6 % vs +10,3 % au T1). **SK Hynix** (résultats du 28/07, rattrapés) : CA record **+257 % YoY**, marge opérationnelle record **76 %**, HBM4 en production de masse — mais chiffres **ratés vs consensus**, titre −9,6 % le jour de la publication, **−23,9 % vs la baseline du 19/07 (seuil d'alerte −15 % franchi)**. Détail complet : `data/2026-07-29.json`, `fiches/Loreal_analyse.md`, `fiches/Hermes_analyse.md`, `fiches/Danone_analyse.md`, `fiches/SKHynix_analyse.md`.
> **🔄 29/07 (soir) — Pulse check complet des 40 lignes** (cours rafraîchis pour toutes les sociétés, comme le 20/07). Trois découvertes importantes en creusant : **Legrand a en fait publié aujourd'hui** (pas le 31/07 comme prévu) — S1 record (CA +13,1 %, organique +9,8 %, **guidance 2026 relevée**) mais réaction en séance quasi plate (−0,35 %), score 7,3 → **7,6**. **Michelin** (27/07, déjà passé mais pas encore intégré) : CA quasi stable mais **FCF avant M&A 282 M€ vs −102 M€ un an plus tôt**, guidance confirmée, score → 6,7. **TotalEnergies** (23/07) confirmé : résultat net +67 %, score → 6,7. Côté spéculatif : **Bénéteau** a publié son CA S1 (452 M€, +12 %) mais avec un **net ralentissement au T2 (+3 % vs +14 % cc au S1)** — titre −22 %, score 4,7 → **4,4**. **Riber** a publié (CA S1 12,8 M€, +19 %) mais le titre continue de baisser (−13,5 % vs le 21/07). **Soitec** a rendu une partie de son pic du 23/07 (−16,5 %), la valorisation redevient un peu moins tendue, score → 5,0. **ASML** (−10,5 % sans nouvelle négative) et **SAP** (+14,2 %, Q2 confirmé) ont vu leurs scores ajustés à **7,7**. Deux lignes ⚠️ « à vérifier » résolues avec des cours désormais fiables : **Moncler** (48,49 €) et **Western Digital** (526,37 €). **TSMC** affiche un repli (−1,5 %) sur une rumeur de séisme près de son usine JASM au Japon — source non confirmée, à vérifier. ⚠️ Note de méthode : ce check couvre les cours et intègre les publications trouvées en creusant, mais les PER/rendements affichés restent ceux calculés aux dates antérieures (non recalculés systématiquement) — et **les pages HTML (`Recap_dashboard.html`, `pages/`) n'ont pas encore été resynchronisées avec ce pulse check**, seul `RECAP.md` est à jour à ce stade.
> **🔔 30/07 (matin) — 3 publications du jour sorties : Sanofi, Vinci, Schneider Electric** (cours de clôture pas encore disponibles, séance en cours — à revérifier plus tard). **Sanofi** : Q2 net beat — ventes **+17,8 %**, BPA activité **+33,3 % à tcc**, **Dupixent franchit pour la 1ʳᵉ fois 5 Md€/trimestre** (+37,6 %), lancements pharma +48,3 % (Ayvakit/ALTUVIIIO/Sarclisa) — **guidance 2026 relevée** (ventes ~+10 %) ; le profil "value pharma terne" se confirme plus dynamique que prévu, score 7,0 → **7,2**. **Vinci** : S1 solide (communiqué officiel lu intégralement) — CA 35,6 Md€ (+2,1 %, accélération au T2 +4,2 % vs −0,3 % au T1), ROPA +5,4 % (marge 12,3 %), résultat net +9,6 % (BPA +11 % grâce aux rachats), FCF +218 % (264 M€ vs 46 M€). **Carnet de commandes record +8 % (76,8 Md€)**, **dividende relevé** (acompte 1,10 € vs 1,05 €), 1 Md€ de rachats d'actions au S1. Bémols : **perspectives 2026 confirmées, pas relevées** (contrairement à Sanofi/Schneider), et trafic autoroutes françaises en repli (−2,9 %, hausse carburant + canicules) — guidance trafic légèrement dégradée. Pipeline M&A actif (Safeway Concessions Inde, concession A154-A120, OPA All for One en Allemagne). Cours +5 % confirmé par l'utilisateur, score 7,4 → **7,6**. **Schneider Electric** : semestre **record** — CA S1 21 226 M€ (**+14,0 % organique**), T2 seul **+16,5 % organique** (accélération, pas ralentissement contrairement à ma première lecture web erronée), EBITA ajusté +22,1 % (marge 19,3 %, +120 pb), FCF +244 %. **Guidance 2026 relevée** (EBITA organique +14-19 % vs +10-15 %). Deux acquisitions annoncées (Cognite 3,1 Md$, AiDASH 350 M$) financées en partie par la dette (15,4 Md€ vs 13,7 Md€ fin 2025) mais notations crédit A confirmées. Cours **+7 % en séance** (confirmé par l'utilisateur), score 7,3 → **7,8**. **Bonus — Bouygues** (non suivi) a également publié : CA S1 26,3 Md€ (−2,2 %), COPA +33 M€, désendettement marqué (gearing 46 % vs 62 %), carnets records Equans/Construction, guidance confirmée ; cours 48,04 €, −0,77 % (quasi flat malgré de bons chiffres). **Réactions de marché du matin (confirmées par l'utilisateur, corrigent mes lectures web)** : **Schneider Electric +7 %** (accueil très positif malgré la décélération séquentielle), **Vinci +5 %** (accueil positif, se rapproche du PRU 127,50 €), **Sanofi −2 %** (le marché vend la nouvelle malgré le beat et la guidance relevée — à surveiller). **Correction L'Oréal** : le communiqué du 29/07 20h05 était une sortie anticipée avant le call officiel — la vraie réaction de marché a lieu ce 30/07 (call à 9h) et elle est **positive** (382,90 €, +1,96 %), pas « calme » comme noté à tort hier. **Vusion** n'a pas encore publié : CA S1 2026 attendu ce soir après clôture (webcast 18h00), rien à analyser ce matin. Détail complet : `data/2026-07-30.json` (à créer), `fiches/Sanofi_analyse.md`, `fiches/Vinci_analyse.md`, `fiches/Schneider_analyse.md`, `fiches/Loreal_analyse.md`.
> **🔄 31/07 — Check ciblé bloc Semi-conducteurs/Mémoire (rallye mémoire coréen)** : le KOSPI a bondi **+17,9 %** (plus forte hausse quotidienne de son histoire), Samsung Electronics **+19,6 %** et **SK Hynix +23,2 %** — après 3 séances de krach (−17 % cumulé). Déclencheur : rebond du Philadelphia Semiconductor Index (+8,2 % le 30/07 à Wall Street), guidance capex rassurante des hyperscalers US (Microsoft/Amazon), et surtout **Samsung qui prévoit une pénurie mondiale de puces mémoire s'étendant jusqu'en 2028** (chiffre d'affaires puces Samsung ×257 %) — plus un achat de soutien inhabituel du président de SK Group. **Important : ce n'est PAS un rallye IA généralisé, c'est spécifiquement un rallye mémoire/DRAM/HBM** — Nvidia (196,45 $, quasi stable), Broadcom (370,32 $, −2,8 %) et Qualcomm (155,68 $, réaction ≈ −9 % post-résultats Q3, en partie à cause du **renchérissement de la mémoire qui pèse sur ses coûts**) n'en profitent pas, contrairement à Micron (851,56 $, +15 % le 30/07) et Western Digital (+18 % le 30/07, ⚠️ niveau de référence à vérifier, deux sources divergentes). **SK Hynix** repasse à ≈ **1 629 000 ₩, soit −11,6 % vs baseline du 19/07** (contre −23,9 % le 29/07) — le seuil d'alerte −15 % n'est donc plus franchi, cohérent avec la note du 29/07 (« repli à confirmer comme excessif vs fondamentaux ») : la thèse HBM4/pénurie structurelle semble se confirmer plutôt que se dégrader. **TSMC** (382,41 $, −2,5 % jour/−9,5 % semaine) : le séisme près de l'usine JASM au Japon **passe de rumeur non confirmée à risque avéré** — personnel évacué, bâtiments jugés sûrs mais vérifications/recertifications des équipements en cours, retard de redémarrage possible ; un rebond prémarché lié aux résultats Microsoft limite la casse. **ASML** : nouveau catalyseur négatif identifié — une proposition américaine de nouvelles restrictions à l'export vers la Chine (Oddo BHF relève malgré tout son objectif de cours de 2 000 € à 2 300 €) ; cours du jour non confirmé avec certitude, ⚠️ à vérifier au courtier avant toute décision. Détail complet : `fiches/SKHynix_analyse.md`, `fiches/Micron_analyse.md`.

---

## 1. Vue d'ensemble

| Société | Ticker | Profil | Cours (dernière clôture) | PER est. | Rendement | PEA | **Score /10** | Prochain RDV | Statut |
|---|---|---|---|---|---|---|---|---|---|
| 🇺🇸 **Microsoft** | MSFT | 💻 Écosystème cloud/IA | 449,72 $ (30/07, **+15,2 % vs veille**, +12,1 % vs baseline 401,10 $) | ≈ 26-27× (remonte depuis ~23,6×) | ≈ 0,8 % | ❌ CTO | **8,7** 🥇 | à confirmer | 🟢 **Gros beat confirmé** : CA 90,0 Md$ (+18 %), Azure +43 % (> guide 39-40 %), RPO +84 % à 678 Md$ — mais la décote qui fondait la thèse (−29 % vs ATH) s'est résorbée aux 2/3 (≈−20 % désormais) ; plus de renfort à ce niveau |
| 🇫🇷 **Hermès** | RMS.PA | 👜 Luxe qualité suprême | ≈ 1 508,50 € (29/07, −11,6 % séance, −8,1 % vs baseline) | ≈ 34× (post-baisse) | 1,20 % | ✅ | **8,4** 🥈 | mi/fin oct. T3 | 🟢 S1 solide (marge 41 %, cuir +10,2 %) mais chute sur crainte Chine — fenêtre d'accumulation qui s'ouvre |
| 🇹🇼 **TSMC** | TSM (ADR) | 🏭 Péage universel des puces | 382,41 $ (30/07, −2,5 % jour, −9,5 % semaine) | 33× (fwd ≈ 20×) | ≈ 0,7 % | ❌ CTO | **7,7** ↘ | 15/10 Q3 | 🔴 Séisme JASM (Japon) **confirmé** (personnel évacué, bâtiments sûrs mais vérifications équipements en cours, retard de redémarrage possible) — rebond prémarché lié à Microsoft limite la casse |
| 🇺🇸 **Nvidia** | NVDA | 🤖 Moteur matériel de l'IA | 196,45 $ (30/07, quasi stable) | 31,8× (fwd 24×) | ≈ 0,14 % | ❌ CTO | **7,7** | 26/08 Q2 FY27 | 🟢 Ne profite pas du rallye mémoire (rallye sectoriel spécifique DRAM/HBM, pas IA généralisé) — position modérée possible |
| 🇺🇸 **Eli Lilly** | LLY | 💊 Leader GLP-1 | 1 218,53 $ (28/07, +3,9 % vs 20/07) | 42,3× | 0,54 % | ❌ CTO | **7,7** | **05/08** Q2 | ⏸️ Croissance 10/10 — valo exigeante |
| 🇮🇹 **Ferrari** | RACE (Milan) | 🏎️ Luxe automobile | 340,30 € (28/07, +2,3 % vs 20/07) | 36,3× (31,2× 2026e) | 1,04 % | ✅** | **7,7** | **30/07** Q2 | 🟦 Construction progressive sur repli |
| 🇪🇸 **Inditex** | ITX (Madrid) | 👗 N°1 mondial mode (Zara) | 56,61 € (28/07, +4,5 % — baseline rafraîchie, n'est plus stale) | ≈ 26× | ≈ 2,6 % | ✅ | **7,7** | mi-sept. S1 | 🟦 Accumulation possible |
| 🇳🇱 **ASML** | ASML.AS | 🔬 Monopole EUV | 1 388,40 € (28/07, −10,5 % vs 20/07) ⚠️ cours du 31/07 non confirmé, à vérifier | 43,5× | 0,62 % | ✅ | **7,7** | mi-oct. T3 | 🟡 **Nouveau catalyseur négatif** : proposition US de restrictions export supplémentaires vers la Chine (Oddo BHF relève néanmoins son objectif 2 000 €→2 300 €) — ne pas décider avant vérification du cours |
| 🇩🇪 **SAP** | SAP (Xetra) | 🖥️ ERP cloud européen | 157,14 € (29/07, **+14,2 % vs 20/07**, post Q2 : cloud backlog +27 % à 23 Md€) | 27,0× | 1,46 % | ✅ | **7,7** ↗ | à confirmer | 🟢 Dérating confirmé par le Q2 — thèse validée, moins de marge de sécurité qu'avant |
| 🇩🇰 **Novo Nordisk** | NOVO-B | 💊 Value contrarian GLP-1 | 335,40 DKK (29/07, +1,7 % vs 20/07) | ≈ 12× | 3,60 % | ✅* | **7,7** | **05/08** T2 | 🟢 Entrée progressive possible |
| 🇫🇷 **EssilorLuxottica** | EL.PA | 🛡️ Compounder défensif | 171,00 € (29/07 — achat personnel 3 titres, cf. §0) | 24,1× | 2,35 % | ✅ | **7,6** | 20/10 CA T3 | 🟢 S1 solide, renfort personnel effectué le 29/07 |
| 🇺🇸 **Johnson & Johnson** | JNJ | 🏥 Défensif dividende | 266,73 $ (29/07, +5,5 % vs 20/07, proche du record 52 sem.) | ≈ 29,1× | 2,00 % | ❌ CTO | **7,6** | mi-oct. Q3 | 🟦 Accumulation possible |
| 🇫🇷 **Safran** | SAF.PA | ✈️ Duopole moteurs civils | 343,00 € (28/07, +4,1 % vs baseline) | 19,1× | ≈ 1,0 % | ✅ | **7,6** | mi-oct. T3 | ⚠️ ☪️ S1 record, guidance relevée — trancher la part défense d'abord |
| 🇺🇸 **Broadcom** | AVGO | 🔀 ASIC IA customs + réseau | 370,32 $ (30/07, −2,8 %) | fwd ≈ 23,6× | 0,70 % | ❌ CTO | **7,6** | ~02/09 Q3 FY26 | ⏸️ Ne profite pas du rallye mémoire (sectoriel DRAM/HBM, pas IA généralisé) — croissance IA déjà payée |
| 🇫🇷 **Legrand** | LR.PA | 🔋 Électrique bâtiment + DC | 128,70 € (29/07, **−11,0 % vs 20/07**) | ≈ 26× | 1,84 % | ✅ | **7,6** ↗ | à confirmer | 🟢 S1 record publié 29/07 (CA +13,1 %, organique +9,8 %, **guidance 2026 relevée**) — réaction en séance étonnamment plate, titre moins cher qu'avant |
| 🇫🇷 **Air Liquide** | AI.PA | 🧱 Fond de portefeuille | 173,54 € (28/07, −1,7 % vs baseline) | 27,9× | 1,99 % | ✅ | **7,4** | 05/10 CMD | 🟦 S1 solide, dette en hausse (DIG Airgas) — accumulation régulière |
| 🇫🇷 **Vinci** | DG.PA | 🛣️ Rendement + concessions | ≈ 124,20 € (30/07, **+5 % en séance**, confirmé par l'utilisateur) | ≈ 10× | **> 5 %** | ✅ | **7,6** ↗ | 22/10 T3 | 🟢 ☪️ Validée (19/07) — **S1 publié 30/07** (communiqué officiel) : CA +2,1 % (accélération T2 +4,2 %), ROPA +5,4 %, FCF +218 %, **carnet de commandes record +8 % (76,8 Md€)**, dividende relevé (1,10 € vs 1,05 €), rachats d'actions 1 Md€ — mais **perspectives 2026 confirmées (pas relevées)** et trafic autoroutes FR en repli (−2,9 %, carburant + canicules) |
| 🇫🇷 **L'Oréal** | OR.PA | 💄 N°1 mondial beauté | 382,90 € (30/07, **+1,96 % en séance** — vraie réaction au call officiel du matin) | 33,9× | 1,86 % | ✅ | **7,4** | mi/fin 2026 T3 | 🟢 S1 record (marge 21,3 %) — **accueil en fait positif** (le "+0,16 % calme" du 29/07 mesurait une sortie anticipée avant le call officiel), accumulation sur repli toujours d'actualité |
| 🇫🇷 **Schneider Electric** | SU.PA | ⚡ Électrification + IA | ≈ 280,30 € (30/07, **+7 % en séance**, confirmé par l'utilisateur) | ≈ 27× | 1,56 % | ✅ | **7,8** ↗↗ | 29/10 CA T3 | 🟢 **S1 record publié 30/07** (communiqué officiel lu intégralement) : CA **21 226 M€, +14,0 % organique** (record), T2 seul **+16,5 % organique** — **accélération**, pas ralentissement. EBITA ajusté +22,1 % (marge 19,3 %, +120 pb), FCF +244 %. **Guidance 2026 relevée** (EBITA organique +14-19 % vs +10-15 % avant). Dette nette en hausse (Cognite + AiDASH) mais maîtrisée. Le +7 % est pleinement justifié |
| 🇫🇷 **GTT** | GTT.PA | ⚓ Monopole membranes GNL | 186,00 € (28/07, −3,4 % vs baseline) | 16,9× | **≈ 5,0 %** | ✅ | **7,1** | ~fin 2026 | 🟡 CA/EBITDA plats, guidance confirmée (non relevée) — carnet record mais dynamique cassée |
| 🇺🇸 **Constellation Energy** | CEG | ⚛️ Nucléaire + demande IA | ≈ 259,8 $ (fin juillet, +2,7 % vs 20/07) | 22,1× | 0,66 % | ❌ CTO | **7,1** | **06/08** Q2 | 🟢 Entrée progressive possible |
| 🇺🇸 **Uber** | UBER | 📱 Duopole mobilité — machine à FCF | 70,99 $ (29/07, −2,6 % vs 20/07) | **17,6×** | 0 % (rachats) | ❌ CTO | **7,1** | ~début août Q2 | 🟢 Valo raisonnable — risque robotaxi |
| 🇺🇸 **Qualcomm** | QCOM | 📲 Edge AI + pivot Data Center | 155,68 $ (30/07, **≈ −9,5 % vs avant résultats, −40 % vs plus haut 52 sem. à 259,92 $**) | ≈ 17× (mécaniquement plus bas, mais résultat net T3 −25 % YoY sur coûts) | **2,36 %** (yield remonte avec le prix) | ❌ CTO | **7,4** ↗ | à confirmer | 🟢 **Franchit le seuil d'entrée fixé (≤155 $)** — communiqué officiel lu : auto **+61 % YoY** (corrige le +38 % noté précédemment), guidance T4 molle sur inflation de coûts (compensée par hausse de prix graduelle), **et objectif relevé à 40 Md$ de CA non-handset FY2029 avec nouvelle catégorie Data Center (>60 % croissance visée FY27)** — acquisition Modular Inc bouclée. Cible consensus 221 $ |
| 🌍 **ETF HSBC World Islamic** | IE000X9FTI22 (HIWS) | 🕌 382 lignes charia (MSCI World) | 29,21 € (29/07, −1,26 % séance) · Encours ≈ 110-125 M$ · TER 0,30 % | — (Acc) | — (capitalisant) | ❌ CTO/AV | **7,1** | Rebalancements MSCI | 🟦 Socle passif — sous votre PRU ≈ 30,25 €, zone de DCA normale |
| 🇰🇷 **SK Hynix** | 000660 · ADR SKHY | 🧠 N°1 mondial HBM (62 %) | ≈ 1 629 000 ₩ (31/07, **+23,2 % jour** — remonte à **−11,6 % vs baseline** vs −23,9 % le 29/07) | ≈ 16× (mécaniquement plus haut qu'au creux) | Faible | ❌ CTO | **7,3** ↗ | ~fin 2026 T3 | 🟢 KOSPI +17,9 % (record) : Samsung prévoit une **pénurie mémoire mondiale jusqu'en 2028** — le repli du 29/07 se confirme excessif vs les fondamentaux HBM4, comme anticipé |
| 🇫🇷 **Sanofi** | SAN.PA | 💊 Value pharma rendement | ≈ 73,03 € (30/07, **−2 % en séance**, confirmé par l'utilisateur) | ≈ 10× récurrent | **5,6 %** | ✅ | **7,1** | Q3 2026 | 🟡 **Q2 publié 30/07** : net beat sur le papier — ventes +17,8 %, BPA activité +33,3 % tcc, Dupixent >5 Md€/trim., **guidance 2026 relevée** — mais le marché **vend la nouvelle (−2 %)**, signe que quelque chose inquiète (H2/guidance déjà price, prudence patent cliff 2031 ?) — accumulation possible, prix encore plus attractif |
| 🇮🇹 **Moncler** | MONC (Milan) | 🧥 Luxe outerwear décoté | 48,49 € (27/07, −6,9 % — flag ⚠️ levé, cours vérifié) | 20,6× | 2,89 % | ✅ | **7,0** | fin juil. S1 | 🟦 Position modérée possible |
| 🇫🇷 **Danone** | BN.PA | 🥛 Défensif alimentaire | 70,58 € (29/07, −2,2 % vs baseline) | 16,3× (2026e) | ≈ 3,2 % | ✅ | **6,7** | mi/fin 2026 T3 | 🟡 T2 au-dessus des attentes mais titre en repli — ralentissement Chine à surveiller |
| 🇫🇷 **TotalEnergies** | TTE.PA | 🛢️ Rendement énergie | 76,25 € (23/07, **+8,2 % vs 20/07**, post Q2) | 12,7× | **≈ 4,7 %** | ✅ | **6,7** ↗ | à confirmer | 🟢 Q2 : résultat net ajusté +67 % (Brent moyen ≈104 $), acompte dividende +5,9 % |
| 🇫🇷 **Michelin** | ML.PA | 🛞 Value pneus rendement | 34,68 € (29/07, quasi stable vs 20/07) | ≈ 12× | **≈ 4,0 %** | ✅ | **6,7** ↗ | à confirmer | 🟢 S1 publié 27/07 : CA quasi stable (+0,5 % cc), marge 11,4 % (+7 % cc), **FCF avant M&A 282 M€ vs −102 M€ 2025**, guidance confirmée |
| 🇫🇷 **Vusion** | VU.PA | 🚀 Hyper-croissance | ≈ 116,40 € (27/07, +0,4 % vs baseline) ⚠️ forte volatilité (−7,5 % sur 6 des 7 dernières séances) | 15,1× | 0,73 % | ✅ | **6,6** | **30/07** S1 | 🟢 Position modérée — CA T2 demain |
| 🇫🇷 **SPIE** | SPIE.PA | 🔌 Électrification Europe | ≈ 49,02 € (27/07, flat vs 20/07) | ≈ 19,4× (2026e) | 2,17 % | ✅ | **6,6** | **30/07** S1 | ⏸️ Stabilisé — S1 demain |
| 🇺🇸 **Micron** | MU | 🧠 Mémoire HBM — supercycle | 851,56 $ (30/07, **+15 %**, Samsung prévient d'une pénurie mémoire mondiale) | 18,0× (fwd 5,5×) | ≈ 0 % | ❌ CTO | **6,8** ↗ | 29/09 Q4 FY26 | 🟢 Rallye mémoire sectoriel (avec SK Hynix, WDC, SanDisk, Seagate) — pic de cycle toujours réel, taille réduite |
| 🇺🇸 **Chevron** | CVX | 🛢️ Major US dividende aristocrate | 187,58 $ (28/07, +3,4 % vs 20/07) | 32,6× (creux de cycle) | ≈ 3,8 % | ❌ CTO | **6,3** | **31/07** Q2 | 🟦 Rendement — dimensionner avec TTE |
| 🇺🇸 **Western Digital** | WDC | 💾 HDD data centers — vendu à 100 % | ≈ +18 % le 30/07 (**⚠️ niveau de référence divergent entre sources — 462 $ et 526 $ selon la source, à vérifier au courtier**) | ≈ 31-33× | 0,10 % | ❌ CTO | **6,3** ↗ | ~05/08 Q4 FY26 | 🟢 Rallye mémoire sectoriel — déjà vendu à 100 %, purement informatif |
| 🇫🇷 **Engie** | ENGI.PA | ⚡ Utility rendement | 27,66 € (29/07, +3,9 % vs 20/07) | 19,1× | 4,90 % | ✅ | **5,9** | ~31/07 S1 | ❌ ☪️ Non conforme (dette 57 %) — veille |
| 🇺🇸 **Tesla** | TSLA | 🚗 VE + énergie + IA/robotique | ≈ 304 $ (29/07, **−12 % vs 23/07**, poursuite de la baisse post-Q2) | ≈ 282× (GAAP TTM) | 0 % | ❌ CTO | **5,9** | ~mi-oct. T3 | 🟠 Cher, marge en dégradation — la baisse continue, pas d'achat |
| 🇫🇷 **Soitec** | SOI.PA | 🎲 Pari photonique-IA | 97,12 € (31/07, −9,3 % jour, **−26,7 % depuis le pic du 23/07**, +11,2 % vs baseline 17/07) | n.s. (perte, pas de résultat publié) | — | ✅ | **5,0** | **18/11** résultats S1 | 🟡 Digestion du momentum se poursuit — valorisation de moins en moins tendue, toujours pas d'achat avant confirmation de rentabilité |
| 🇫🇷 **Riber** | ALRIB.PA | 🔬 Machines MBE — photonique | 8,96 € (28/07, −13,5 % vs 21/07) | ≈ 39× | Faible | ✅ (PEA-PME) | **4,9** | à confirmer | 🔴 CA S1 publié : 12,8 M€ (+19 %) — croissance confirmée mais titre continue de baisser |
| 🇫🇷 **Bénéteau** | BEN.PA | ⛵ Retournement cyclique | 6,11 € (24/07, **−22,0 % vs 20/07**) | n.s. (perte 2025) | ≈ 3,3 % | ✅ | **4,4** ↘ | à confirmer | 🔴 CA S1 publié : 452 M€ (+12 %, +14 % cc) mais **net ralentissement au T2 (+3 %)** — le marché sanctionne la perte de dynamique, thèse contrarian pas encore validée |

\* Novo Nordisk : société UE (Copenhague) → PEA en principe, à confirmer chez votre courtier. · \** Ferrari : N.V. néerlandaise (UE) cotée à Milan → PEA en principe, à confirmer chez votre courtier.

### 📌 Observations du check pulse du 20/07/2026 (aucune publication — 1ʳᵉ le 23/07)

Journée calme dans l'ensemble (la plupart des lignes bougent de ±0-2 %), avec quelques mouvements nets à noter :

- 🟢 **Soitec +17,6 %** et **Riber +18 %** (vs baselines stale) : le momentum semi-IA/photonique s'accélère encore — **aucune position tant que non digéré** (règle de discipline inchangée).
- 🟢 **GTT +5,6 %** (vs baseline stale du 09/07) : cohérent avec les nouvelles commandes T2 (HD Korea Shipbuilding ×2, Samsung Heavy Delfin FLNG, Jiangnan ×4) — signal positif pour le 28/07.
- 🟢 **Micron +3,0 %** : rebond sectoriel mémoire mentionné dans la presse.
- 🔴 **SPIE −7,0 %** sans catalyseur identifié — à surveiller d'ici le 30/07, pas de panique sur une seule séance.
- 🔴 **SK Hynix −4,2 %** — date de publication T2 **confirmée au 29/07** (call 9h Séoul) par recoupement de sources (SEC 6-K + IR officiel) le 22/07 ; la piste du 22/07 était erronée.
- **⚠️ 5 lignes à cotation non fiable ce jour** (sources contradictoires, probable pollution de cache moteur de recherche) : **Vinci** (118 vs 126 € — le plus important vu l'historique du 17/07 et le fait que 126 € colle à ton PRU réel de 127,50 €), **Vusion** (115,90 € baseline vs lectures à 121-132 € sans catalyseur), **Hermès**, **Moncler**, **Western Digital**. Ne rien décider sur ces 5 lignes avant un cours vérifié directement (Boursorama/courtier).
- Aucun seuil du §6 n'est franchi. Aucune décision à prendre avant les vraies publications à partir du 23/07.

## 2. 🌍 Diversification (facteur de décision)

**Par secteur** :

| Secteur | Nb | Sociétés |
|---|---|---|
| Industrie | 6 | Air Liquide, Schneider Electric, SPIE, Legrand, Safran, Michelin |
| Infrastructures / Énergie | 6 | Vinci, Constellation Energy, TotalEnergies, Engie, GTT, Chevron |
| Santé | 5 | EssilorLuxottica, J&J, Novo Nordisk, Eli Lilly, Sanofi |
| Semi-conducteurs | 7 | ASML, Nvidia, Soitec, Riber, TSMC, Qualcomm, Broadcom |
| Consommation | 4 | L'Oréal, Inditex, Danone, Bénéteau |
| Mémoire / Stockage | 3 | Micron, SK Hynix, Western Digital |
| Luxe | 3 | Hermès, Ferrari, Moncler |
| Software / Cloud | 2 | Microsoft, SAP |
| Plateformes / Mobilité | 1 | Uber |
| Tech retail / IoT | 1 | Vusion |
| Automobile électrique / IA | 1 | Tesla (nouvelle ligne 23/07) |
| ETF / Diversifié | 1 | HSBC MSCI World Islamic (382 lignes) |

**Par zone géographique** :

| Zone | Nb | Sociétés |
|---|---|---|
| 🇫🇷 France | 19 | Essilor, Vusion, Air Liquide, Schneider, Vinci, Soitec, TotalEnergies, L'Oréal, SPIE, Engie, Sanofi, Bénéteau, Hermès, Legrand, Safran, Michelin, GTT, Danone, Riber |
| 🇺🇸 États-Unis | 12 | Microsoft, J&J, Nvidia, Constellation, Eli Lilly, Chevron, Uber, Micron, Qualcomm, Broadcom, Western Digital, Tesla |
| 🇪🇺 Europe hors France | 6 | ASML 🇳🇱, Novo Nordisk 🇩🇰, SAP 🇩🇪, Ferrari 🇮🇹, Moncler 🇮🇹, Inditex 🇪🇸 |
| 🌏 Asie | 2 | TSMC 🇹🇼, SK Hynix 🇰🇷 |
| 🌍 Monde | 1 | ETF HSBC MSCI World Islamic |

**⚠️ Lecture diversification** :
- **48 % des lignes sont françaises** (19/40) — biais domestique lié au PEA, à garder en tête (les business restent mondiaux).
- **⚠️ Overlap ETF / titres vifs** : l'ETF HSBC contient ~17 de nos lignes (Microsoft 11 % de l'ETF !, ASML 4 %, Micron 3 %, J&J 1,7 %…). Acheter l'ETF + ces titres = surpondérer deux fois les mêmes valeurs — compter l'ETF dans le dimensionnement du bloc IA et des lignes concernées.
- **☝️ Thèse maison « pioches et pelles » (validée 19/07/2026)** : la couche modèles d'IA se banalise (open source chinois type Kimi) — la valeur se déplace vers l'infrastructure : calcul (TSMC, Nvidia, ASML, Broadcom), mémoire (Micron), edge/local (Qualcomm), énergie (Constellation, Schneider, Legrand). Corollaire : surveiller Microsoft sur **Azure** (location de calcul, robuste quel que soit le modèle) plus que sur Copilot.
- **⚠️ LE BLOC IA REPRÉSENTE DÉSORMAIS ~15-16 LIGNES (plus d'un tiers du tableau)** : ASML, Nvidia, TSMC, Micron, SK Hynix, Western Digital, Broadcom, Qualcomm (partiel), Soitec, Riber, Microsoft, Constellation, Schneider/Legrand/SPIE (partiel), **Tesla (23/07 — IA appliquée/robotique : FSD, Robotaxi, Optimus, plutôt qu'infrastructure de calcul)** — **+ l'ETF qui recoupe les mêmes noms**. Un retournement des capex hyperscalers toucherait tout ce bloc simultanément — **le dimensionner comme UNE position globale, impérativement**. Le sous-bloc Mémoire/Stockage (Micron, SK Hynix, WDC) est le plus cyclique des trois — taille encore plus contenue.
- **Blocs à dimensionner globalement, pas ligne par ligne** :
  - **Électrification (3-4)** : Schneider, Legrand, SPIE (+ Vinci Energies)
  - **Pétrole/GNL (3)** : TotalEnergies, Chevron, GTT — tous corrélés au cycle énergie (+ Engie en veille)
  - **Luxe (3)** : Hermès, Ferrari, Moncler — même clientèle, même cycle (Chine)
  - **GLP-1 (2)** : Novo + Eli Lilly = jouer le duopole, pas se diversifier
  - **Santé (5, 17 %)** : plus gros bloc sectoriel
- **3 dossiers spéculatifs assumés** : Soitec (momentum cher), Riber (micro cap à 45×, même thème photonique-IA que Soitec) et Bénéteau (creux de cycle) — positions réduites (ou simple veille) par construction.
- **Vrais défensifs décorrélés : 7-8** (Air Liquide, J&J, Essilor, Vinci, L'Oréal, Danone, Inditex) + Novo et Sanofi (santé, cycle propre).

## 3. ☪️ Filtre charia

**Règles** : exclusion financières conventionnelles, alcool, tabac, porc, jeux, divertissement adulte + ratios AAOIFI approximatifs (dette porteuse d'intérêts / capitalisation < 30-33 %).

| Société | Secteur | Dette / capi (approx.) | Verdict |
|---|---|---|---|
| EssilorLuxottica | Santé/optique | ≈ 15 % | ✅ |
| Vusion | Tech/IoT | Trésorerie nette + | ✅ |
| Air Liquide | Gaz industriels | ≈ 10 % | ✅ |
| Schneider | Équip. électriques | ≈ 7 % | ✅ |
| ASML | Semi-conducteurs | Trésorerie nette + | ✅ |
| Microsoft | Software | ≈ 2 % | ✅ |
| J&J | Santé | ≈ 6 % | ✅ |
| Novo Nordisk | Pharma | Faible | ✅ |
| Nvidia | Semi-conducteurs | Minime | ✅ |
| Constellation | Énergie/nucléaire | ≈ 10 % | ✅ |
| Soitec | Matériaux semi | Modérée | ✅ |
| Eli Lilly | Pharma | ≈ 4 % | ✅ |
| Sanofi | Pharma | ≈ 10 % (dette nette 8,8 Md€) | ✅ |
| Hermès | Luxe | Trésorerie nette + | ✅ (parfums = alcool cosmétique toléré ; vs LVMH exclue pour vins & spiritueux) |
| SAP | Software | < 10 % | ✅ |
| Legrand | Équip. électriques | ≈ 12 % (4,67 Md€, levier 2,1×) | ✅ (levier M&A à surveiller) |
| Ferrari | Luxe auto | ≈ 2 % (dette industrielle 1,25 Md€) | ✅ |
| Moncler | Luxe | Trésorerie nette + | ✅ |
| Inditex | Retail mode | Trésorerie nette +11 Md€ | ✅ (cash ≈ 6,5 % capi, sous le seuil liquidités) |
| Danone | Alimentaire | ≈ 18 % (8,4 Md€) | ✅ |
| GTT | Ingénierie GNL | Trésorerie nette + | ✅ |
| Chevron | Pétrole/gaz | ≈ 12 % (45,4 Md$) | ✅ |
| Michelin | Pneumatiques | ≈ 10 % (2,35 Md€, gearing 13 %) | ✅ |
| **Safran** | Aéro/défense | Quasi nulle (ratios ✅) | **⚠️ Part défense ≈ 15-20 % du CA (moteurs militaires, missiles) — à trancher selon ta lecture du filtre** |
| Uber | Plateformes | ≈ 8 % (12,4 Md$) | ✅ limite — revenus livraison d'alcool (Eats) probablement < 5 %, à vérifier au screener |
| Riber | Équip. semi | Trésorerie nette (7,5 M€) | ✅ |
| TSMC | Fonderie semi | ≈ 1,6 % (34 Md$) — trésorerie nette massive | ✅ |
| Micron | Mémoire | Trésorerie nette +24,4 Md$ | ✅ |
| SK Hynix | Mémoire | ≈ 1,7 % (14,5 Md$, D/E 13 %) | ✅ |
| Western Digital | Stockage | Cash net +450 M$ | ✅ |
| **ETF HSBC World Islamic** | ETF monde | — | **✅ par construction** (screening MSCI Islamic + purification) · ⚠️ MSCI est PLUS STRICT que notre screen maison : il exclut Nvidia, Broadcom, Lilly, Chevron, Uber… que nous acceptons — nos ✅ ne valent pas pour tous les référentiels |
| Qualcomm | Semi edge | ≈ 8 % (14,8 Md$) | ✅ |
| Broadcom | Semi ASIC/réseau | ≈ 4 % (~65 Md$, en décrue) | ✅ |
| Bénéteau | Nautisme | 0 % (trésorerie nette +248 M€) | ✅ dette / **⚠️ liquidités ≈ 39 % capi** — vérifier le placement au screener |
| L'Oréal | Conso/beauté | ≈ 2 % (dette nette) | ✅ (alcool cosmétique non consommable — toléré, vérifier au screener si doute) |
| TotalEnergies | Énergie | Net ≈ 16 % · brut ≈ 27 % | ✅ **limite haute** — re-tester à chaque check |
| SPIE | Services énergie | ≈ 20 % (nette, levier 1,3×) | ✅ limite |
| **Vinci** | Concessions | ≈ 25-27 % + duty-free aéroports | **✅ VALIDÉE au screener par l'utilisateur le 19/07/2026** |
| Tesla | Automobile électrique / IA-robotique | ≈ 0,75 % (dette ~9,3 Md$ / capi ~1 220 Md$) | ✅ (dette quasi nulle vs capi ; petit produit d'intérêts sur trésorerie, non significatif) |
| **Engie** | Utility | **≈ 57 %** (38,9 Md€ / 67,7 Md€) | ❌ **NON CONFORME — veille uniquement, pas de position** |
| ~~Visa~~ | ~~Paiements~~ | — | ❌ **Écartée** (finance) |

## 4. Scorecard comparée (/10) — 🟢 > 5 > 🔴, regroupée par secteur

*Code couleur complet dans `Recap_dashboard.html` (dégradés de vert au-dessus de 5, de rouge en dessous). Secteurs triés par score moyen décroissant, sociétés par score au sein de chaque secteur.*

| Société | Business | Moat | Résilience | Croissance | Rentabilité | Valorisation | Risque | **Global** |
|---|---|---|---|---|---|---|---|---|
| **🖥️ SOFTWARE / CLOUD — moyenne 8,1** | | | | | | | | **8,1** |
| 🇺🇸 Microsoft | 10 | 10 | 9 | 8 | 9 | 7 | 8 | **8,7** |
| 🇩🇪 SAP | 8 | 9 | 9 | 9 | 7 | 5 | 7 | **7,7** ↗ |
| **👜 LUXE — moyenne 7,7** | | | | | | | | **7,7** |
| 🇫🇷 Hermès | 10 | 10 | 9 | 7 | 10 | 5 | 8 | **8,4** |
| 🇮🇹 Ferrari | 9 | 10 | 8 | 7 | 9 | 🔴4 | 7 | **7,7** |
| 🇮🇹 Moncler | 8 | 8 | 6 | 6 | 9 | 6 | 6 | **7,0** |
| **🏥 SANTÉ — moyenne 7,5** | | | | | | | | **7,5** |
| 🇩🇰 Novo Nordisk | 8 | 8 | 7 | 7 | 9 | 9 | 6 | **7,7** |
| 🇺🇸 Eli Lilly | 9 | 9 | 7 | 10 | 9 | 🔴4 | 6 | **7,7** |
| 🇫🇷 EssilorLuxottica | 9 | 9 | 8 | 7 | 7 | 6 | 7 | **7,6** |
| 🇺🇸 Johnson & Johnson | 8 | 8 | 9 | 6 | 8 | 6 | 8 | **7,6** |
| 🇫🇷 Sanofi | 7 | 7 | 8 | 5 | 7 | 8 | 7 | **7,0** |
| **📱 PLATEFORMES / MOBILITÉ — moyenne 7,1** | | | | | | | | **7,1** |
| 🇺🇸 Uber | 8 | 8 | 6 | 8 | 7 | 7 | 6 | **7,1** |
| **🕌 ETF / DIVERSIFIÉ — moyenne 7,1** | | | | | | | | **7,1** |
| 🌍 ETF HSBC World Islamic | 8 | 7 | 8 | 7 | 6 | 6 | 8 | **7,1** |
| **🏭 INDUSTRIE — moyenne 7,1** | | | | | | | | **7,1** |
| 🇫🇷 Safran | 9 | 9 | 7 | 8 | 8 | 5 | 7 | **7,6** |
| 🇫🇷 Air Liquide | 8 | 9 | 9 | 6 | 7 | 5 | 8 | **7,4** |
| 🇫🇷 Schneider Electric | 8 | 8 | 7 | 8 | 8 | 5 | 7 | **7,3** |
| 🇫🇷 Legrand | 8 | 8 | 7 | 9 | 8 | 6 | 7 | **7,6** ↗ |
| 🇫🇷 SPIE | 7 | 6 | 7 | 7 | 6 | 6 | 7 | **6,6** |
| 🇫🇷 Michelin | 7 | 7 | 6 | 5 | 8 | 7 | 7 | **6,7** ↗ |
| **⚡ INFRASTRUCTURES / ÉNERGIE — moyenne 6,8** | | | | | | | | **6,8** |
| 🇫🇷 Vinci | 8 | 8 | 8 | 6 | 7 | 8 | 7 | **7,4** |
| 🇫🇷 GTT | 8 | 9 | 6 | 6 | 9 | 6 | 6 | **7,1** |
| 🇺🇸 Constellation Energy | 8 | 8 | 7 | 7 | 7 | 7 | 6 | **7,1** |
| 🇫🇷 TotalEnergies | 7 | 7 | 6 | 5 | 8 | 8 | 6 | **6,7** ↗ |
| 🇺🇸 Chevron | 7 | 7 | 6 | 5 | 7 | 6 | 6 | **6,3** |
| 🇫🇷 Engie (veille ☪️) | 6 | 6 | 6 | 5 | 6 | 7 | 5 | **5,9** |
| **🔬 SEMI-CONDUCTEURS — moyenne 6,8** | | | | | | | | **6,8** |
| 🇹🇼 TSMC | 9 | 10 | 6 | 9 | 10 | 6 | 🔴5 | **7,9** |
| 🇺🇸 Nvidia | 9 | 9 | 🔴5 | 10 | 10 | 6 | 🔴5 | **7,7** |
| 🇳🇱 ASML | 9 | 10 | 6 | 9 | 9 | 5 | 6 | **7,7** ↗ |
| 🇺🇸 Broadcom | 9 | 9 | 7 | 10 | 8 | 🔴4 | 6 | **7,6** |
| 🇺🇸 Qualcomm | 8 | 8 | 6 | 6 | 8 | 8 | 6 | **7,1** |
| 🇫🇷 Riber | 5 | 7 | 🔴4 | 6 | 6 | 🔴3 | 🔴3 | **🔴4,9** |
| 🇫🇷 Soitec | 6 | 7 | 🔴4 | 7 | 🔴3 | 🔴4 ↗ | 🔴4 | **🔴5,0** ↗ |
| **🛍️ CONSOMMATION — moyenne 6,6** | | | | | | | | **6,6** |
| 🇪🇸 Inditex | 9 | 8 | 8 | 7 | 9 | 5 | 8 | **7,7** |
| 🇫🇷 L'Oréal | 9 | 9 | 8 | 6 | 8 | 🔴4 | 8 | **7,4** |
| 🇫🇷 Danone | 7 | 7 | 8 | 5 | 6 | 7 | 7 | **6,7** |
| 🇫🇷 Bénéteau | 5 | 6 | 🔴4 | 🔴3 ↘ | 🔴4 | 6 | 🔴3 ↘ | **🔴4,4** ↘ |
| **🧠 MÉMOIRE / STOCKAGE — moyenne 6,6** | | | | | | | | **6,6** |
| 🇰🇷 SK Hynix | 8 | 8 | 🔴4 | 10 | 9 | 7 ↗ | 🔴4 | **7,1** |
| 🇺🇸 Micron | 7 | 7 | 🔴4 | 10 | 9 | 5 | 🔴4 | **6,6** |
| 🇺🇸 Western Digital | 7 | 7 | 🔴4 | 9 | 7 | 5 | 🔴4 | **6,1** |
| **📡 TECH RETAIL / IoT — moyenne 6,6** | | | | | | | | **6,6** |
| 🇫🇷 Vusion | 7 | 6 | 5 | 9 | 6 | 8 | 5 | **6,6** |
| **🚗 AUTOMOBILE ÉLECTRIQUE / IA — moyenne 5,9** | | | | | | | | **5,9** |
| 🇺🇸 Tesla | 8 | 8 | 5 | 8 | 🔴4 | 🔴3 | 5 | **5,9** |

**Podium sociétés** : 🥇 Microsoft 8,7 · 🥈 **Hermès 8,4** · 🥉 **TSMC 7,9** · puis Novo, Nvidia, Lilly, Ferrari & Inditex 7,7 · puis Essilor, ASML, J&J, SAP, Safran, Broadcom 7,6
**Podium secteurs** : 🥇 Software/Cloud 8,1 · 🥈 Luxe 7,7 · 🥉 Santé 7,5 — les Semi-conducteurs (7 lignes, 6,8 de moyenne) vont de TSMC 7,9 aux deux spéculatifs (Riber 4,9, Soitec 4,9 ↗ après le CA T1'27 du 23/07) ; la Consommation (6,6) est plombée par Bénéteau (4,7).

## 5. 📅 Agenda consolidé

| Date | Société | Événement | À vérifier |
|---|---|---|---|
| ✅ 22/07 | Tesla | Résultats Q2 2026 (publiés, après clôture US) | CA record +26 %, marge opérationnelle effondrée à 1,4 %, FCF négatif — voir `fiches/Tesla_analyse.md` |
| **23/07** | TotalEnergies | Résultats Q2 (avant bourse) | Résultat ajusté, gearing, acompte dividende, rachats T3 |
| **23/07** | SAP | Résultats Q2 | **Cloud backlog tcc** (test de la décélération annoncée), marge, guidance |
| **27/07** | Michelin | Résultats S1 (17h45) | Volumes, mix prix, marge sectorielle, FCF |
| ✅ 28/07 | EssilorLuxottica | Résultats S1 (publiés) | CA +9,7 % tcc, marge ajustée 18,6 % (+80 pbs tcc), myopie +24 %, AI glasses quasi doublées — voir `fiches/Essilor_analyse.md` |
| ✅ 28/07 | Air Liquide | Résultats S1 (publiés) | CA +2,6 % comparable, ROC +10,2 % hors change, marge +110 pbs hors énergie/PPA, mais dette nette 13,9 Md€ (DIG Airgas) — voir `fiches/AirLiquide_analyse.md` |
| ✅ 28/07 | Safran | Résultats S1 (publiés) | CA +19 % comparable, marge ROC 18,4 %, FCF 2,6 Md€, **guidance 2026 relevée** — voir `fiches/Safran_analyse.md` |
| ✅ 28/07 | GTT | Résultats S1 (publiés) | CA/EBITDA quasi stables (−0,4 %/−0,3 %), résultat net +16,9 %, carnet record 1,853 Md€, guidance confirmée (non relevée) — voir `fiches/GTT_analyse.md` |
| ⏳ 29/07 (ce soir) | Microsoft | FY26 Q4 (après clôture US) | **Azure, capex IA, Copilot** ← donne aussi le ton pour NVDA/CEG — pas encore publié au moment du check |
| ✅ 29/07 | L'Oréal | Résultats S1 (publiés) | CA +6,8 % comparable (accélération T2), marge record 21,3 % (+20 pbs), titre +0,16 % — voir `fiches/Loreal_analyse.md` |
| ✅ 29/07 | Hermès | Résultats S1 (publiés, 9h) | CA +6 % tcc, marge 41 %, cuir +10,2 %, mais titre **−11,6 %** (crainte Chine) — voir `fiches/Hermes_analyse.md` |
| ✅ 29/07 | Danone | Résultats S1 (publiés, 7h30) | T2 +4,2 % comparable (> consensus 3,7 %), marge 13,3 %, mais Chine ralentit nettement (+3,6 % vs +10,3 % T1), titre −2,3 % — voir `fiches/Danone_analyse.md` |
| ⏳ 29/07 (ce soir) | Qualcomm | Résultats Q3 FY26 (après clôture US) | Auto/IoT, PC Snapdragon, QTL, guidance — pas encore publié au moment du check |
| ✅ 28/07 (rattrapé le 29/07) | SK Hynix | Résultats T2 (publiés, 9h Séoul) | CA +257 % YoY, marge op. record 76 %, mais **ratés vs consensus** — titre −9,6 % en séance, **−23,9 % vs baseline**, seuil d'alerte franchi — voir `fiches/SKHynix_analyse.md` |
| **30/07** | Vusion | Résultats S1 | VAS récurrents, bookings, marge EBITDA, Walmart |
| **30/07** | Schneider | Résultats S1 | Croissance organique, commandes data centers |
| **30/07** | SPIE | Résultats S1 | Croissance organique, marge EBITA, levier, acquisitions |
| **30/07** | Sanofi | Résultats Q2 | Dupixent, vaccins, pipeline, guidance BPA |
| **30/07** | Ferrari | Résultats Q2 | Marge EBITDA, mix personnalisation, guidance, électrique |
| **31/07** | Chevron | Résultats Q2 (call 11h ET) | BPA (~5,27 $ attendu), FCF, Guyana/Permien, rachats |
| fin juil. | Moncler | Résultats S1 (à confirmer) | Croissance par marque/canal, Chine, marges |
| fin juil. | Bénéteau | CA S1 2026 (à confirmer) | Croissance retrouvée ?, carnet de commandes |
| fin juil. | Vinci | Résultats S1 (~31/07) | Trafic, carnet énergie, cash-flow |
| ✅ 23/07 | Soitec | CA T1 2026-27 (publié) | CA +23 %, Photonics-SOI ×2, Singapour qualifiée, guidance T2 +30 % — prochain point de rentabilité : **18/11 résultats S1** |
| 29/07 | Soitec | Assemblée générale annuelle | — |
| fin juil. | Riber | CA S1 2026 (à confirmer) | Prises de commandes, carnet, mix production/recherche |
| ~31/07 | Engie (veille ☪️) | Résultats S1 (à confirmer) | Intégration UKPN, dette nette |
| ~31/07 | Legrand | Résultats S1 (à confirmer) | Organique, data centers (~30 % CA), marge ajustée, levier |
| ~début août | Uber | Résultats Q2 (à confirmer) | Gross bookings, EBITDA ajusté, FCF, partenariats AV |
| ~05/08 | Western Digital | Résultats Q4 FY26 | Guidance 3,65 Md$ / MB 51-52 % à confirmer, visibilité 2027 |
| **05/08** | Novo Nordisk | Résultats T2 | Parts GLP-1 vs Lilly, Wegovy oral |
| **05/08** | Eli Lilly | Résultats Q2 | Mounjaro/Zepbound, lancement Foundayo (orforglipron), guidance |
| **06/08** | Constellation | Résultats Q2 | PPA data centers, guidance |
| **26/08** | Nvidia | Q2 FY27 | Guidance data center, marges, Chine |
| ~02/09 | Broadcom | Résultats Q3 FY26 | Revenus semi IA (guidance 16 Md$), ASIC, réseau |
| mi-sept. | Inditex | Résultats S1 2026-27 | Ventes comparables, marge brute, trésorerie |
| **29/09** | Micron | Résultats Q4 FY26 | Part HBM, marge brute, guidance FY27 |
| **15/10** | TSMC | Résultats Q3 | Croissance HPC/IA, marge brute, capex 2027 |
| mi-oct. | ASML | Résultats T3 | Bookings, guidance 2027, Chine |
| mi-oct. | J&J | Résultats Q3 | Pharma/medtech, litiges |
| **18/11** | Soitec | Résultats S1 2026-27 (après clôture) | **Premier point de rentabilité/marge** depuis le CA T1'27 (23/07) — confirmation de la trajectoire de génération de cash |
| ~mi-oct. | Tesla | Résultats T3 2026 (date à confirmer) | Évolution de la marge opérationnelle, cash-flow libre, avancement Robotaxi/Optimus/Cybercab |

→ **31 publications entre le 23/07 et le ~06/08** : séquence de checks massive — 2 le 23/07, 4 le 28/07, **6 le 29/07** (Microsoft, L'Oréal, Hermès, Danone, Qualcomm, SK Hynix), 5 le 30/07. Prévoir des sessions de check groupées par journée. L'ETF n'a pas de publication : re-télécharger sa composition aux rebalancements trimestriels MSCI (~août, ~novembre).

## 6. Seuils & alertes actifs

| Société | Seuil / signal | Signification |
|---|---|---|
| Essilor | Cours ≤ ~145 € (−15 %) | Zone de renfort SI thèse intacte |
| Vusion | Bookings ≈ +5 % ou VAS < +20 % | Alerte thèse |
| Air Liquide | Correction ≥ 10 % | Opportunité historique |
| Schneider | Ralentissement commandes data centers | Compression du multiple |
| ASML | Correction de cycle semi (−30 %) | Vraie fenêtre d'entrée |
| Microsoft | 29/07 solide + cours < 420 $ | Confirmation du point d'entrée |
| Novo | Pertes de parts nettes vs Lilly (2 trim. de suite) | Prudence |
| Nvidia | 1ʳᵉ guidance data center en baisse séquentielle | Prudence |
| Constellation | Nouveaux PPA data centers | Renfort de la thèse |
| Soitec | Aucune position tant que le +24 % du 23/07 (CA T1'27) n'est pas digéré ; rentabilité à confirmer aux résultats S1'27 du 18/11 | Discipline — thèse business validée, valorisation plus tendue |
| Tesla | Pas d'achat sur la baisse du 23/07 ; nouvelle baisse séquentielle de la marge opérationnelle ou incident Robotaxi majeur → prudence renforcée | Valorisation ~320× GAAP — aucune marge d'erreur sur l'exécution IA/robotique |
| 🟢 SK Hynix | Seuil −15 % n'est **plus franchi** (−11,6 % vs baseline au 31/07, contre −23,9 % au 29/07) — rebond porté par l'alerte pénurie mémoire de Samsung, pas par une publication SK Hynix propre | Le repli du 29/07 semble bien avoir été excessif vs fondamentaux — reste un satellite mémoire à taille contenue, même risque de pic de cycle que Micron |
| Hermès | Repli de −11,6 % le jour des résultats S1 (marge 41 %, cuir +10,2 %, mais crainte Chine) — fenêtre d'accumulation progressive qui s'ouvre, pas encore le niveau de correction forte (−15/−20 %) | Cohérent avec le plan initial « construction progressive » |
| Eli Lilly | Repli ≥ 15 % sans dégradation de la thèse | Fenêtre d'entrée (valo 41× sinon) |
| TotalEnergies | Brent durablement < 60 $ ou gearing > 25 % | Pression sur le rendement — prudence |
| L'Oréal | Repli ≥ 10 % sans dégradation du business | Opportunité classique |
| SPIE | Levier > 2× ou marge EBITA < 7,5 % | Alerte thèse |
| Engie | ☪️ Dette/capi reste > 33 % | **Non investissable — veille uniquement** |
| Vinci | S1 fin juil. : trafic, cash-flow | ☪️ validée — renfort possible autour de ~118 € si S1 confirme |
| Sanofi | Dupixent qui décélère sans relais pipeline | Alerte thèse (29 % des ventes) |
| Bénéteau | Pas de position avant CA S1 confirmant le rebond | Discipline — carnet +10 % à valider |
| Hermès | Repli ≥ 10 % supplémentaire | Fenêtre historiquement rare |
| SAP | Cloud backlog < +20 % tcc | Le dérating serait justifié — prudence |
| Legrand | Levier > 2,5× ou décélération data centers | Alerte thèse |
| Ferrari | Marge EBITDA < 35 % ou lancement électrique raté | Alerte thèse |
| Moncler | 2 saisons de décroissance retail | Alerte mono-catégorie |
| Inditex | Repli vers 48-50 € (≈ 20×) | Zone de renfort |
| Danone | Volumes LFL négatifs durables | Alerte thèse |
| GTT | 2 années de commandes navales faibles | Alerte cycle |
| Chevron | Bloc pétrole total (TTE + CVX) trop gros | Discipline de dimensionnement |
| Safran | ☪️ Question défense non tranchée | **Pas de position avant décision** |
| Michelin | Repli vers 30-31 € | Zone de renfort (proche du plus haut sinon) |
| Uber | Déploiement robotaxi contournant Uber sur un grand marché | Alerte structurelle — LE risque de la thèse |
| Riber | Aucune position tant que ~45× non digéré sans commandes de production | Discipline (comme Soitec) |
| TSMC | Escalade militaire détroit de Taïwan | Sortie de précaution |
| Micron | 1ʳᵉ baisse séquentielle des prix HBM ou MB < 60 % | Le cycle se retourne — sortie |
| Qualcomm | Auto + IoT < +10 % ou perte Apple accélérée sans relais | Alerte thèse |
| Broadcom | Report d'un programme ASIC majeur ou guidance IA sous trajectoire | Alerte thèse |
| SK Hynix | Perte du statut de fournisseur principal Nvidia ou baisse des prix HBM | Alerte sous-bloc mémoire |
| Western Digital | Prix par To en baisse ou MB < 40 % en tendance | Alerte pic de cycle |
| ETF HSBC Islamic | Encours < ~75-100 M$ ou tracking dégradé | Risque de fermeture du fonds — arbitrer |
| **Bloc IA (~14-15 lignes + ETF)** | **1ʳᵉ guidance capex en baisse chez un hyperscaler majeur** | **Réduire le bloc GLOBALEMENT, pas ligne par ligne** |

### 💰 Seuils de prix d'entrée (zone de renfort), par ligne — calculés au 23/07/2026

**Méthode** : un rabais est appliqué au dernier cours connu (§1), calibré sur le profil de risque plutôt qu'un chiffre unique pour tout le monde — **défensif/qualité prévisible (Santé, conso défensive, industrie électrification, dividende) : -8 à -10 %** · **croissance/déjà cher (semi, luxe, cloud) : -12 à -15 %** · **cyclique/mémoire/spéculatif : -15 à -30 %**. Quand le seuil existant dans le tableau ci-dessus était déjà un prix ou un % précis, il est repris tel quel. Certaines lignes n'ont **pas** de seuil de prix pertinent : le déclencheur est un événement (décision charia, publication) et non un niveau — inutile d'inventer un chiffre. **Ces seuils bougent avec chaque check** — à recalculer sur le cours réel, pas sur celui figé ici.

| Société | Cours actuel | Seuil de prix (zone de renfort) | Base |
|---|---|---|---|
| Microsoft | 394,74 $ | **≤ 420 $** (déjà sous ce seuil) | Confirmation 29/07 requise, pas de rabais supplémentaire nécessaire |
| Hermès | ≈ 1 508,50 € (29/07) | **≤ 1 477 €** (-10 %, presque atteint) | S1 solide (marge 41 %) mais titre −11,6 % le jour des résultats sur crainte Chine — fenêtre proche du seuil |
| TSMC | 398,37 $ | **≤ 340 $** (-15 %) | Niveau actuel déjà correct (fwd ~20×) — ce seuil vise un choc géopolitique, pas un problème fondamental |
| Novo Nordisk | 329,90 DKK | **≤ 297 DKK** (-10 %) | Renfort du contrarian déjà engagé |
| Nvidia | 203,81 $ | **≤ 173 $** (-15 %) | Position modérée déjà possible au cours actuel ; ce seuil = renfort |
| Eli Lilly | 1 173,00 $ | **≤ ~1 000 $** (-15 %) | Repris de la ligne existante en §6 |
| Ferrari | 332,65 € | **≤ 283 €** (-15 %) | Luxe cher — accumulation progressive sur repli déjà notée |
| Inditex | 54,16 € (stale) | **48-50 €** (≈ 20×) | Repris de la ligne existante en §6 |
| EssilorLuxottica | 168,65 € (28/07) | **≤ 145 €** (-15 %) | S1 solide (marge +80 pbs tcc) — seuil de renfort inchangé, pas de correction en vue |
| ASML | 1 551,4 € | **≤ 1 086 €** (-30 %) | Repris de la ligne existante en §6 (correction de cycle semi) |
| Johnson & Johnson | 252,85 $ | **≤ 233 $** (-8 %) | Défensif dividende — rabais faible, business très prévisible |
| SAP | 137,64 € | **≤ 124 €** (-10 %) | Si le cloud backlog du 23/07 déçoit ; sinon niveau actuel déjà correct (bas historique) |
| Safran | 343,00 € (28/07) | **N/A — pas de seuil de prix** | S1 record, guidance relevée — toujours bloqué par la décision charia (part défense), pas par le prix |
| Broadcom | 370,83 $ | **≤ 315 $** (-15 %) | Croissance IA explosive déjà largement payée |
| Air Liquide | 173,54 € (28/07) | **≤ 156 €** (-10 %) | S1 solide mais dette nette en hausse (DIG Airgas) — seuil de renfort inchangé |
| Vinci | 117,95 € | **≈ 118 €** (quasi atteint) | Renfort possible dès maintenant si le S1 fin juillet confirme |
| L'Oréal | 383,50 € (29/07) | **≤ 342 €** (-10 %) | S1 record (marge 21,3 %) accueilli calmement — pas de repli déclenché, seuil inchangé |
| Schneider Electric | 267,65 € | **≤ 236 €** (-12 %) | Qualité chère — attendre S1 ou repli |
| Legrand | 144,55 € | **≤ 127 €** (-12 %) | Qualité chère — attendre S1 ou repli |
| GTT | 186,00 € (28/07) | **≤ 167 €** (-10 %) | Baseline rafraîchie au 28/07 — CA/EBITDA plats, pas d'urgence à renforcer |
| Constellation Energy | 252,88 $ | **≤ 228 $** (-10 %) | Déjà -12 % vs plus haut de mai — ce seuil = renfort supplémentaire |
| Uber | 72,89 $ | **≤ 66 $** (-10 %) | Valorisation déjà raisonnable (18,1×) — ce seuil = renfort |
| Qualcomm | 171,78 $ | **≤ 155 $** (-10 %) | Valorisation déjà raisonnable (18,6×) — ce seuil = renfort |
| ETF HSBC World Islamic | — | **N/A — DCA régulier** | Socle passif, pas de logique de « prix d'entrée » ponctuel |
| Sanofi | 76,88 € | **< 80 €** (déjà atteint) | Seuil déjà écrit en §1/§6, actuellement rempli |
| Moncler | 52,08 € ⚠️ | **≤ 47 €** (-10 %) | À vérifier au courtier avant d'agir (cotation non fiable le 20/07) |
| 🔴 SK Hynix | ≈ 1 401 000 ₩ (résultats 28/07) | **≤ 1 499 000 ₩** (-15 %) — **déjà franchi (−23,9 % vs baseline)** | Résultats records mais ratés vs consensus — vérifier que le repli est excessif vs fondamentaux (HBM4, carnet clients) avant renfort |
| Danone | 70,58 € (29/07) | **≤ 66 €** (-8 %) | T2 au-dessus des attentes mais Chine ralentit — pas de repli déclenché, seuil inchangé |
| Vusion | 115,90 € (baseline stale) | **≤ 102 €** (-12 %) | Hyper-croissance déjà valorisée avec un début de prime |
| TotalEnergies | ≈ 70,50 € | **≤ 63 €** (-10 %) ou Brent durablement < 60 $ | Repris/complété depuis la ligne existante en §6 |
| SPIE | 48,90 € | **≈ 44-45 €** | Déjà -7 % récemment sans catalyseur identifié — confirmer avec le S1 du 30/07 avant de renforcer |
| Michelin | 34,75 € | **30-31 €** | Repris de la ligne existante en §6 |
| Micron | 878,75 $ | **≤ 747 $** (-15 %) | Pic de cycle mémoire — rabais large malgré le fwd PE déjà bas (5,5×) |
| Chevron | 181,48 $ | **≤ 167 $** (-8 %) | Dividende aristocrate — rabais faible, à dimensionner avec TotalEnergies |
| Western Digital | 475,51 $ ⚠️ | **≤ 380 $** (-20 %) | Titre ×7 depuis le creux — rabais large, à vérifier au courtier avant d'agir |
| Engie | 26,63 € | **N/A — exclue** | ❌ Non conforme charia (dette 57 %) — aucun prix ne rend la ligne investissable |
| **Tesla** | ≈ 345 $ | **≤ ~290 $** (-16 %) **ET** stabilisation de la marge opérationnelle au T3 (~mi-oct.) | Le prix seul ne suffit pas — voir `fiches/Tesla_analyse.md` §5 ; sans la confirmation marge, même à 290 $ ce reste un pari optionnalité |
| Riber | 10,36 € | **≤ 7,25 €** (-30 %, retour pré-rallye) | Spéculatif — momentum à digérer intégralement avant toute position |
| Bénéteau | 7,83 € | **Niveau actuel possible SI** le CA S1 confirme le rebond du carnet (+10 %) | Le déclencheur est l'événement (CA S1), pas un prix plus bas |
| Soitec | ≈ 119 € | **≤ 95 €** (-20 %, retour zone pré-annonce du 21/07) | Spéculatif — le CA T1'27 valide la thèse business mais pas la valorisation du jour |

## 7. 📁 Organisation des fichiers

| Fichier / dossier | Rôle |
|---|---|
| `RECAP.md` | **Ce fichier** — vue maître |
| `Recap_dashboard.html` | Vue d'ensemble visuelle (local) |
| `data/` | **Archives datées des données téléchargées** (JSON par date de check) |
| `Stock_analyse.xlsx` | Analyses détaillées manuelles |
| `fiches/<Société>_analyse.md` | Données + tableau de check-ins par ligne (×40, dont l'ETF) |
| `pages/` | **Une page HTML détaillée par ligne** (×40 + `index.html`) — générées depuis les fiches |
| `holdings-lu-en-ie000x9fti22 (7).xls` | Composition officielle HSBC de l'ETF (15/07/2026) — à re-télécharger aux rebalancements |
| `Portefeuille_analyse_AAAA-MM-JJ.md` | **Analyse datée du portefeuille réel** (export `myrium_investments_*.json`) — première : 19/07/2026 |
| `tools/generate_pages.js` | Générateur des pages : `node tools/generate_pages.js` à relancer après chaque check |
| `README.md` | Présentation du projet et mode d'emploi |
| `Essilor_dashboard.html` / `Vusion_dashboard.html` | Dashboards graphiques détaillés |

## 8. ➕ Checklist pour ajouter une société

1. **☪️ Vérifier le filtre charia** : secteur autorisé + dette/capi < 30 %
2. Analyser avec la grille : identité → business/moat → chiffres → risques → valorisation → scorecard /10 → plan d'action
3. Créer `fiches/<Société>_analyse.md` (baseline + tableau de suivi)
4. Ajouter dans `RECAP.md` et dans `COMPANIES` de `Recap_dashboard.html` (avec secteur + zone)
5. Archiver les données du jour dans `data/AAAA-MM-JJ.json`
6. Noter la prochaine publication dans l'agenda

## 9. Méthode de check (à chaque publication/événement)

1. Relever le cours, calculer Δ vs baseline · archiver dans `data/`
2. Lire la publication : indicateurs listés dans `fiches/<Société>_analyse.md`
3. Ajouter une ligne au tableau de suivi de la société
4. Mettre à jour RECAP (§1, §5, §6) + statuts
5. Régénérer les pages détaillées : `node tools/generate_pages.js`
6. Décision selon le plan d'action prédéfini — **jamais** sur l'émotion du jour

---

## 🎯 10. Conclusion & plan d'action — au 19/07/2026

**Où on en est.** Le suivi est passé en 3 jours de 12 à **39 lignes** (38 sociétés + 1 ETF charia), toutes screenées : 36 ✅, 2 ⚠️ à trancher (Vinci, Safran), 1 ❌ en veille (Engie). La thèse directrice est posée et validée par les résultats ASML/TSMC de la semaine : **l'IA est une révolution réelle, la couche modèles se banalise, la valeur va à l'infrastructure** — calcul, mémoire/stockage, edge, énergie. Le tableau la joue désormais complètement… au point que le bloc IA pèse plus d'un tiers des lignes : la question n'est plus « quoi acheter » mais **« combien de chaque bloc »**.

**Les décisions qui t'appartiennent (avant toute position concernée) :**
1. ☪️ **Safran** : trancher ta position sur la part défense (~15-20 % du CA) — c'est le seul bloqueur d'un dossier à 7,6 ;
2. 🧩 **ETF vs titres vifs** : décider du rôle de l'ETF HSBC Islamic (socle passif ?) en tenant compte de l'overlap avec ~17 lignes du tableau — ne pas payer deux fois Microsoft/ASML/Micron.
3. ~~☪️ Vinci~~ : **✅ réglé le 19/07** — validée au screener par tes soins ; cours corrigé à ~118 € (PER ~10-11×, rendement > 5 %) → top rendement de la liste.

**La semaine qui arrive est décisive : 31 publications entre le 23/07 et le ~06/08.** Les 4 rendez-vous à ne pas manquer :
- **Mer. 23/07 — SAP + TotalEnergies** : le test du cloud backlog SAP (≥ +20 % tcc = fenêtre d'entrée) et le gearing/rachats de Total ;
- ~~**Mar. 28/07 — Safran, GTT, Essilor, Air Liquide** : la journée PEA-qualité~~ → **les 4 publications sont faites** (voir note en tête de fichier) : Essilor et Safran très solides (guidance Safran relevée), Air Liquide solide mais dette en hausse, GTT plus mitigé (CA/EBITDA plats malgré carnet record) ;
- ~~**Mer. 29/07 — LA journée (6 publications)**~~ → **3 faites** (L'Oréal solide et calme, Hermès solide mais −11,6 % sur crainte Chine, Danone au-dessus des attentes mais Chine ralentit) + **SK Hynix rattrapée** (records mais ratés vs consensus, −23,9 %) ; **Microsoft et Qualcomm publient ce soir après clôture US** — les capex IA de Microsoft donnent le ton de tout le bloc, à checker demain ;
- **Jeu.-ven. 30-31/07 + début août** : Ferrari, Sanofi, Schneider, SPIE, Vusion, Chevron, puis Novo + Lilly le 05/08.

**Les fenêtres d'entrée identifiées à ce jour** (si les publications confirment) : Hermès en bas de fourchette historique (38×), SAP et Microsoft en dérating, Qualcomm à 18,6×, Sanofi sous 80 €, TotalEnergies/GTT pour le rendement. **Les zones d'abstention** : les 3 spéculatifs (Soitec, Riber, Bénéteau — attendre leurs publications), Micron/WDC au pic du cycle mémoire (entrée progressive uniquement), Engie (❌).

**Les 3 règles de discipline au-dessus de tout :**
1. **Le bloc IA (~15 lignes + ETF) se dimensionne comme UNE position** — signal de réduction globale : première guidance capex en baisse chez un hyperscaler ;
2. **Le sous-bloc mémoire/stockage est le plus dangereux** (cyclique au sommet) — taille encore plus réduite ;
3. **Aucune décision hors du plan d'action écrit dans chaque fiche** — les 31 publications vont créer du bruit ; les seuils du §6 existent pour ça.

*Prochaine étape concrète : premier check mercredi 23/07 au matin (SAP + TotalEnergies), puis mise à jour de ce RECAP au fil des publications.*

---

*Baselines : Essilor 14/05/2026 @ 171,10 € · 11 sociétés : 17/07/2026 · 20 entrées du 18/07/2026 · 7 entrées du 19/07/2026 (TSMC, Micron, Qualcomm, Broadcom — thèse « pioches et pelles » — puis ETF HSBC Islamic, SK Hynix, Western Digital) : cours de dernière clôture disponible (03-18/07 selon les sources — Inditex, GTT, Michelin et Riber à rafraîchir au prochain check). Ne constitue pas un conseil en investissement.*
