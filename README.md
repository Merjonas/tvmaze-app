# TVmaze-appen

En React-applikation som hämtar serier från [TVmaze API](https://api.tvmaze.com/shows). Projektet är en gruppexaminationsuppgift i Frontend 2.

## Innehåll

1. [Kom igång](#1-kom-igång)
2. [Teamet och rollerna](#2-teamet-och-rollerna)
3. [Teamkontrakt](#3-teamkontrakt)
4. [Tekniskt kontrakt](#4-tekniskt-kontrakt)
5. [Git-regler](#5-git-regler)
6. [Definition of Done](#6-definition-of-done)
7. [Mappstruktur](#7-mappstruktur)

---

## 1. Kom igång

```bash
git clone https://github.com/Merjonas/tvmaze-app.git
cd tvmaze-app
npm install
npm run dev
```

Appen körs på `http://localhost:5173/`.

**Teknik:** Vite, React, React Router, React Context, localStorage.

---

## 2. Teamet och rollerna

| Roll | Ansvarsområde | Route | Ansvarig (GitHub) |
|---|---|---|---|
| 1 | Översikt, Card-komponent och navigering | `/` | Jonas |
| 2 | Detaljvy och favoritknapp | `/item/:id` |  |
| 3 | Sök, sökformulär och sökresultat | `/sok` | Maryam |
| 4 | Min samling, favoriter och anteckningar | `/min-samling` | Shakir |

**Gemensamt ansvar ("Alla"):** routing i `App.jsx`, 404-sidan, README, slutstädning och demo.

**Äganderätt till filer:** Du ändrar i första hand filer som din roll äger. Behöver du ändra någon annans fil, prata med ägaren först eller be om en review från ägaren.

| Fil | Ägare |
|---|---|
| `components/Card.jsx`, `components/Navbar.jsx`, `pages/Home.jsx` | Roll 1 |
| `pages/ItemDetail.jsx`, `components/FavoriteButton.jsx`, `context/FavoritesContext.jsx` | Roll 2 |
| `pages/Search.jsx`, `components/SearchForm.jsx` | Roll 3 |
| `pages/MyCollection.jsx`, `components/NoteForm.jsx` | Roll 4 |
| `App.jsx`, `main.jsx`, `pages/NotFound.jsx`, `README.md` | Alla |

---

## 3. Teamkontrakt

### Arbetssätt

- Vi arbetar enligt **Scrumban** med korta sprintar och en Kanban-tavla i Trello.
- Tavlans kolumner: **Backlog → To Do → In progress → Review → Done**.
- **WIP-gräns:** max 2 kort per person i In progress.
- **Standup** varje projektdag. Var och en svarar kort på: vad gjorde jag senast, vad gör jag nu, behöver jag hjälp?
- Alla kort har en ansvarig, en user story ("Som … vill jag … så att …") och acceptanskriterier.
- Ett kort flyttas till **Review** först när en pull request är öppen, och till **Done** först när den är mergad.

### Kommunikation

- Kanal för daglig kommunikation: Discord-grupp
- Vi svarar på frågor i kanalen inom 3 timmar under projektdagar.

### Tider och närvaro

- Projektdagar och tider: _fyll i_.
- Är du sjuk eller förhindrad, meddela gruppen **före** standup så att vi kan omfördela arbetet.
- Kommer du för sent till standup uppdaterar du gruppen i kanalen.

### Förväntningar på varandra

- Vi gör det vi har lovat, eller säger i tid att vi inte hinner.
- Vi granskar varandras pull requests **inom en arbetsdag**.
- Vi ger feedback på koden, inte på personen, och förklarar varför.
- Vi hjälper varandra, men var och en ansvarar för sin egen roll.

### Om något går snett

1. Ta upp det med den det gäller, i första hand direkt och vänligt.
2. Fungerar inte det, ta upp det på standup eller ett gruppmöte.
3. Löser det sig fortfarande inte, kontakta läraren i god tid.

### Signaturer

Genom att skriva våra namn nedan godkänner vi kontraktet.

| Namn | Datum |
|---|---|
| Jonas | 17/12-26 |
 | Maryam Raufi | 22/12-2026 |
| _fyll i_ | _fyll i_ |
| _fyll i_ | _fyll i_ |

---

## 4. Tekniskt kontrakt

Det här är det rollerna är överens om så att delarna fungerar ihop. Ändras något här ska alla veta om det, och ändringen ska göras i en pull request som alla granskar.

### Routes

| Path | Sida | Roll |
|---|---|---|
| `/` | `Home` | 1 |
| `/item/:id` | `ItemDetail` | 2 |
| `/sok` | `Search` | 3 |
| `/min-samling` | `MyCollection` | 4 |
| `*` | `NotFound` | Alla |

### API-endpoints

| Syfte | URL |
|---|---|
| Lista med serier (paginerad) | `https://api.tvmaze.com/shows?page=0` |
| En serie | `https://api.tvmaze.com/shows/:id` |
| Sök | `https://api.tvmaze.com/search/shows?q=sökord` |

**Obs:** Sökresultaten är inslagna som `{ score, show }`. Använd `result.show` när du skickar data till Card.

### Card-komponenten

```jsx
<Card show={show}>{/* valfri children */}</Card>
```

| Prop | Typ | Obligatorisk | Beskrivning |
|---|---|---|---|
| `show` | objekt från TVmaze | ja | Hela show-objektet (`id`, `name`, `image`, `rating`, `genres`, `premiered`) |
| `children` | React-noder | nej | Extra innehåll under kortet, t.ex. en ta bort-knapp |

Alla roller använder Card för att visa serier i listor. Använd inte `show.summary` i Card, den innehåller HTML och hör hemma i detaljvyn.

### FavoritesContext

```jsx
const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
```

| Funktion | Beskrivning |
|---|---|
| `favorites` | Array med **hela show-objekt** |
| `addFavorite(show)` | Lägger till en serie (skickar hela objektet, inte bara id) |
| `removeFavorite(id)` | Tar bort en serie via id |
| `isFavorite(id)` | Returnerar `true` om serien är favorit |

### localStorage

| Nyckel | Innehåll | Ägare |
|---|---|---|
| `favorites` | Array med show-objekt | Roll 2 (via Context) |
| `notes` | Objekt: `{ [showId]: "anteckningstext" }` | Roll 4 |

Läs och skriv favoriter **bara via Context**, aldrig direkt mot localStorage från andra komponenter.

### Kodstandard

- Komponenter och sidor: PascalCase, en komponent per fil (`Card.jsx`).
- Variabler och funktioner: camelCase.
- Funktionskomponenter med hooks, inga klasskomponenter.
- Hantera alltid **laddning, fel och tomt resultat** vid fetch.
- Använd `key` i listor och ge bilder ett `alt`-attribut.
- Inga `console.log` kvar i kod som mergas.
- CSS-klasser delas i `index.css`. Prefixa nya klasser med komponentens namn (t.ex. `.search-form`) för att undvika krockar.

---

## 5. Git-regler

1. **Aldrig direkt push till `main`** (förutom grundstrukturen vid projektstart).
2. En **branch per Trello-kort**, med namnet `feature/kort-beskrivning`, t.ex. `feature/card-component`. Buggfixar: `fix/beskrivning`.
3. Börja alltid med `git checkout main && git pull` innan du skapar en ny branch.
4. **Committa ofta** med tydliga meddelanden i presens eller imperativ, t.ex. `Add search form` eller `Fix missing image in Card`.
5. Öppna en **pull request** mot `main` med en kort beskrivning och länk till Trello-kortet.
6. **Minst en annan person** granskar och godkänner innan merge. Du mergar aldrig din egen PR utan godkännande.
7. Lös mergekonflikter tillsammans med den som äger filen.
8. Ta bort din branch efter merge.

---

## 6. Definition of Done

Ett kort är klart när:

- [ ] Alla acceptanskriterier på kortet är uppfyllda.
- [ ] Koden fungerar utan fel i webbläsarens konsol.
- [ ] Laddning, fel och tomma tillstånd hanteras.
- [ ] Det ser rimligt ut på både bred och smal skärm.
- [ ] Pull requesten är granskad, godkänd och mergad till `main`.
- [ ] Trello-kortet är flyttat till Done.

---

## 7. Mappstruktur

```
src/
  components/   Card, Navbar, SearchForm, FavoriteButton, NoteForm
  pages/        Home, ItemDetail, Search, MyCollection, NotFound
  context/      FavoritesContext
  App.jsx       Routes
  main.jsx      BrowserRouter + FavoritesProvider
  index.css     Gemensam CSS
``` 