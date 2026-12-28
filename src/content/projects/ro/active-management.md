---
title: Active Management
kind: Pentru o comunitate sportivă
category: management
order: 1
summary: Aplicația prin care organizatorii țin evidența evenimentelor, participanților, banilor, stocului și a sumelor cuvenite fiecăruia.
stack: [Node.js, Express, SQLite, React, Vite, Recharts, Docker, Traefik, GitHub Actions]
shots:
  - { src: ../../../assets/shots/management-dashboard.png, alt: "Panoul principal cu încasările, cheltuielile și profitul anului și un grafic pe luni", caption: "Panoul principal, cu anul dintr-o privire (date demonstrative)" }
  - { src: ../../../assets/shots/management-events.png, alt: "Lista evenimentelor cu încasări, costuri și profit", caption: "Evenimente cu încasările, costurile și profitul lor (date demonstrative)" }
  - { src: ../../../assets/shots/management-modules.png, alt: Pagina din care se pornesc și se opresc părți ale aplicației, caption: Un administrator pornește doar părțile de care este nevoie }
---

## Nevoia

Active organizează zeci de evenimente în mai multe sporturi. Taxele, costurile sălilor, premiile și partea organizatorilor erau urmărite într-un tabel.

## Ce am construit

- **Evenimente** cu participanți, prețuri, reduceri, costuri și profitul fiecăruia.
- **Rapoarte lunare**, fondurile comunității și cât i se cuvine fiecărui organizator.
- **Clienți, facturi și oferte** cu TVA, PDF și fișierul pentru e-Factura.
- **Stoc, echipamente, vouchere și parteneri**, legate de evenimentele la care sunt folosite.
- **Conturi cu roluri**, ca fiecare să vadă și să schimbe doar ce trebuie.

## Legată de celelalte aplicații

Evenimentele din Active Padel și Active Events ajung singure aici, împreună cu participanții. Nimeni nu le scrie de două ori.

## Cum funcționează

Este folosită zi de zi, pe un server de care am grijă eu, cu publicare automată și backup. Aplicația este împărțită în module, așa că pe aceeași bază funcționează și Kidokinetiq Admin. Este privată, așa că imaginile folosesc date demonstrative.
