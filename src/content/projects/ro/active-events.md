---
title: Active Events
kind: Drumeții și evenimente
category: platform
order: 2
summary: Membrii găsesc o drumeție sau un meci, se înscriu, plătesc și se împart pe mașini într-un singur loc, nu în grupuri de chat.
stack: [Next.js, React, TypeScript, Prisma, Auth.js, Leaflet, Resend, Docker]
links:
  - { label: Deschide site-ul, url: https://events.activetimisoara.ro }
shots:
  - { src: ../../../assets/shots/events-list.png, alt: "Evenimente viitoare cu dată, preț și locuri ocupate", caption: Evenimente viitoare cu preț și locuri libere }
  - { src: ../../../assets/shots/events-admin.png, alt: "Pagina de administrare a unui meci de fotbal inventat, cu lista jucătorilor și setări pentru mărimea și suprafața terenului", caption: "Ce vede un organizator: jucătorii, lista de așteptare și setările meciului (jucători inventați)" }
  - { src: ../../../assets/shots/active-events.png, alt: Prima pagină a site-ului de evenimente și drumeții, caption: Prima pagină }
---

## Nevoia

Pentru o drumeție de weekend trebuie să știi cine vine, cine a plătit, cine conduce și cine așteaptă un loc. Într-un grup de chat, toate astea se pierd.

## Ce am construit

- **Înscrieri** la drumeții, via ferrata, fotbal și alte evenimente, cu locuri limitate și listă de așteptare. Membrii pot aduce prieteni.
- **Plăți** urmărite pentru fiecare participant, cu termen pentru confirmarea locului.
- **Mașini împărțite:** aplicația propune cine cu cine merge.
- **Un chat** pentru fiecare eveniment, care se închide dacă evenimentul este anulat.
- **O pagină de administrare pentru fiecare eveniment**, unde organizatorii confirmă jucătorii, gestionează lista de așteptare și aleg detaliile, de exemplu teren mic sau mare, sintetic sau cu iarbă naturală.
- **Evenimente create de membri**, nu doar de organizatori.
- **Română și engleză**, cu fiecare eveniment ușor de găsit pe Google.

Turneele de padel apar și ele aici, iar fiecare eveniment ajunge singur în Active Management.
