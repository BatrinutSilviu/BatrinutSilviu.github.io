---
title: Minifootball Stats
kind: Analiza filmărilor de meci
category: product
order: 2
summary: Încarci filmarea unui meci de minifotbal și afli posesia, pasele, șuturile, distanța și sfaturi pentru meciul următor.
stack: [Python, FastAPI, YOLOv8, OpenCV, scikit-learn, React, TypeScript]
links:
  - { label: Codul pe GitHub, url: https://github.com/BatrinutSilviu/MiniFootballStats }
shots:
  - { src: ../../../assets/shots/match-analysis.svg, alt: Desen cu un teren și pozițiile jucătorilor și o hartă termică și o fază de pase, caption: "O ilustrație a analizei, nu un meci real" }
---

## Ideea

Echipele profesioniste au analiști. Prietenii care joacă joi seara au un telefon pe un trepied. Aplicația scoate cifre utile din filmarea aceea.

## Ce face

- **Găsește și urmărește** jucătorii și mingea, chiar și când camera se mișcă.
- **Transformă imaginea în metri** după ce marchezi o singură dată colțurile terenului.
- **Calculează statisticile:** posesie, pase, șuturi, distanță, viteză și hărți termice.
- **Face clipuri** cu fazele importante și propune exerciții.

Totul rulează pe calculatorul tău, așa că filmarea nu ajunge la un serviciu extern.

## Ce nu poate încă

O minge mică și rapidă se vede greu, așa că posesia, pasele și șuturile sunt estimări, iar aplicația spune asta. Poți corecta fazele de mână, iar cifrele se recalculează.
