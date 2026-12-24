# Civic • Raport de verificare

## 1. Navigarea la ghid

- Reproducere — Din catalog, apasă „Ghid”.
- Observat — La `/ajutor` apare „Pagină inexistentă”.
- Așteptat — La `/ghid` trebuie să apară instrucțiunile.
- Cauză și corecție — În `src/App.jsx`, componenta App folosea în NavLink altă adresă decât ruta Guide. Am schimbat destinația în `/ghid`.
- Retestare — Apare „Ghid de utilizare”. Adresele necunoscute și ID-urile inexistente oferă o cale de întoarcere.

## 2. Resetarea filtrelor

- Reproducere — Scrie „DOMICILIU”, selectează „Acte”, apoi apasă „Resetează”.
- Observat — Căutarea se golește, dar rămân cele două servicii din categoria „Acte”.
- Așteptat — Câmp gol, toate categoriile și șase rezultate.
- Cauză și corecție — În `src/Catalog.jsx`, funcția reset din Catalog actualiza doar query. Am adăugat și setCategory('').
- Retestare — Filtrele combinate dau un rezultat, iar după resetare apar toate cele șase.

## 3. Serviciile gratuite

- Reproducere — Deschide fișa „Confirmarea domiciliului”.
- Observat — Cardul arată „Gratuit”, iar fișa „Nespecificată”.
- Așteptat — Ambele trebuie să afișeze „Gratuit”.
- Cauză și corecție — În `src/Details.jsx`, componenta Details trata zero ca valoare falsă. Am comparat explicit taxa cu zero.
- Retestare — Am verificat titlurile, taxele, termenele și actele tuturor celor șase servicii. Datele corespund cu `src/services.js`.

## Servicii favorite

App păstrează ID-urile în starea React și transmite selecția și acțiunea de modificare prin props. Catalog și noua pagină Favorites reutilizează ServiceCard. Butonul adaugă ID-ul dacă lipsește sau îl elimină dacă există. Meniul afișează lungimea listei la fiecare actualizare. Un efect scrie lista în localStorage, iar la pornire aplicația citește ID-urile valide.

În Chromium am salvat două servicii, am deschis /favorite și am reîncărcat pagina. Ambele carduri au rămas vizibile. Am deschis detaliile, am revenit și am eliminat ambele servicii. După reîncărcare, contorul a rămas la zero și linkul din lista goală a deschis catalogul.

## Verificare și susținere

- `npm run build` a reușit. Istoricul se vede cu `git log --oneline -4`.
- Un fork creează o copie a proiectului în contul GitHub. Comanda clone descarcă depozitul și istoricul pe calculator.
- În `/servicii/:id`, parametrul id identifică serviciul. Details îl citește cu useParams și caută în lista locală înregistrarea cu același ID.
