# Test Instruction

Hi there! 👋  
Thanks for applying to our company.

This is a small take-home assignment where you'll contribute to a simple **Book Tracker App**.  
You can choose how to contribute based on your strongest area: **Frontend, Backend, DevOps, QA, or Data**.

---

## 🧭 Goal

We want to see how you solve problems, write code, and structure your work — all in about **2–4 hours**.

---

If you're applying for **DevOps**, **QA**, or **Data**, you can use the provided base code in the `backend/` or `frontend/` folders.

---

## ✅ What to Do

1. **Fork this repo** into your own GitHub account.
2. **Pick ONE area** you're applying in:
   - Frontend
   - Backend
   - DevOps
   - QA
   - Data
   - Project/Product Manager
   - UI/UX
   - Customer Services
3. **Work only in the part that fits your chosen role.**
4. Push your code and include in your `README.md`:
   - Your chosen role
   - How to run/test your part
   - Any notes or decisions you made
5. Create a Pull Request (PR) to the main branch of this repository
6. Share the PR link with us for review

---

## 🔧 Tasks by Role

Choose your role and follow the detailed task instructions:

- [🔹 **Fullstack** (Junior)](TASKS_FULLSTACK.md) - Complete Library Browse page features
- [🔹 **Fullstack** (Mid-Level)](TASKS_FULLSTACK_MID.md) - Complete Library Browse page features (mid-level)
- [🔹 **Frontend**](TASKS_FRONTEND.md) - Build User Authentication, Settings, and Insight UIs
- [🔹 **Backend**](TASKS_BACKEND.md) - Build REST API with search and filtering
- [🔹 **DevOps** (Junior)](TASKS_DEVOPS.md) - Create Dockerfiles and CI/CD workflows
- [🔹 **DevOps** (Mid-Level)](TASKS_DEVOPS_MID.md) - Create Dockerfiles and CI/CD workflows (mid-level)
- [🔹 **QA**](TASKS_QA.md) - Create comprehensive test plans and execute testing
- [🔹 **UI/UX**](TASKS_UIUX.md) - Design User Authentication and Settings pages
- [🔹 **Project/Product Manager** (Junior)](TASKS_PM.md) - Create project timelines and task breakdowns
- [🔹 **Project/Product Manager** (Mid-Level)](TASKS_PM_MID.md) - Create full project plan with risk register and stakeholder plan
- [🔹 **Data Analytic Engineer**](TASKS_DATA.md) - Build data analytics solution and dashboard
- [🔹 **Customer Service**](TASKS_CUSTOMER_SERVICE.md) - Create customer support system

---

## 🌟 Bonus Points (Optional)

We appreciate extra touches like:

- ✅ Clean code structure / design pattern
- ✅ Branching with meaningful commit history
- ✅ README with clear instructions
- ✅ Use of linters, formatters, or type checkers
- ✅ Tests even if you're not applying for QA
- ✅ CI workflow using GitHub Actions
- ✅ UI polish, error handling, logging, etc.

---

## 🕐 Timebox

This should take around **2–4 hours**.  
No need to overengineer — focus on clarity and your best work in a short time.

---

## 📩 Submission

Once you're done:
1. Create a Pull Request (PR) to the main branch of this repository
2. Share the PR link with us for review

**Note**: We prefer PRs to the original repository rather than separate repo links, as this allows us to see your changes in context and review your contribution directly.

Good luck, and have fun! 🚀

---

# Book Tracker App

A full-stack web application for managing your reading list, built with Flask and React. Build for People Recruitment Test. Integration with backend only works on page Library section Browse Library. Live preview on: https://book-app.cinte.id/

<img src="./assets/home.png" height="200" alt="Home">
<img src="./assets/library.png" height="200" alt="Library">

## Features

- 📚 Add, view, update, and delete books
- 📖 Track reading status (unread/reading/completed)
- 🎨 Modern and responsive UI with Tailwind CSS
- 🔄 Real-time updates
- ⚡ Fast and efficient with React + Vite
- 🛡️ Type-safe with TypeScript

## Tech Stack

### Backend
- Python 3.x
- Flask
- Flask-CORS
- SQLAlchemy
- python-dotenv

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Axios
- shadcn/ui components

## Prerequisites

- Python 3.x
- Node.js 16.x or later
- npm or yarn

## Getting Started

### Backend Setup

1. Create and activate a virtual environment:
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

2. Install backend dependencies:
```bash
pip install -r requirements.txt
```

3. Start the Flask server:
```bash
cd backend
python app.py
```

The backend server will start on http://localhost:5000

### Frontend Setup

1. Install frontend dependencies:
```bash
cd frontend
npm install
```

2. Start the development server:
```bash
npm run dev
```

The frontend will be available at http://localhost:5173

## API Documentation

### Endpoints

#### GET /api/books
- Returns all books (supports optional `q` search and `genre` query parameters)
- Response: Array of book objects

#### GET /api/books/<id>
- Returns a single book by ID
- Response: Book object (`200`) or `{"error": "Book not found"}` (`404`)

#### POST /api/books
- Creates a new book
- Request Body:
```json
{
  "title": "string",
  "author": "string",
  "status": "unread" | "reading" | "completed"
}
```

#### PUT /api/books/<id>
- Updates an existing book
- Request Body: Same as POST

#### DELETE /api/books/<id>
- Deletes a book by ID

## Project Structure

```
book-app/
├── backend/
│   └── app.py              # Flask backend API
├── frontend/
│   ├── src/
│   │   ├── types/
│   │   │   └── book.ts     # TypeScript interfaces
│   │   ├── services/
│   │   │   └── api.ts      # API service functions
│   │   ├── App.tsx         # Main React component
│   │   ├── main.tsx        # React entry point
│   │   └── index.css       # Global styles
│   ├── tailwind.config.js  # Tailwind configuration
│   └── package.json        # Frontend dependencies
└── requirements.txt        # Backend dependencies
```

## Development

### Backend Development
- The backend uses Flask for the API
- CORS is enabled for frontend communication
- Currently using in-memory storage (can be extended to use a database)

### Frontend Development
- Built with React + Vite for fast development
- TypeScript for type safety
- Tailwind CSS for styling
- shadcn/ui components for consistent UI

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Future Enhancements

- [ ] Authentication system
- [ ] Search and filtering
- [ ] Sorting options
- [ ] Book categories/tags
- [ ] Reading progress tracking
- [ ] Book ratings and reviews
- [ ] Database integration
- [ ] User profiles and personal libraries

## License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## Submission Notes

### Chosen Role
**Fullstack Engineer** (`TASKS_FULLSTACK.md`)

### Interactive Demo Walkthrough

![Book Tracker App Fullstack Walkthrough](./docs/demo-preview.gif)

- **Animated Preview (inline on GitHub):** [`docs/demo-preview.gif`](./docs/demo-preview.gif) (640×360, 3.90 MB — real live-interaction motion preview)
- **Full HD Annotated Video (live cursor, typing, spotlight focus & reading pauses):** [`docs/demo-walkthrough.webm`](./docs/demo-walkthrough.webm) (1280×720 VP9, 2.70 MB — ready to drag-and-drop into GitHub PR descriptions for native inline HTML5 playback)

### Feature Screenshots

#### 1. Library Browse, Search, Genre Filter & Sorting
| Browse Catalog | Real-Time Search + Genre | Sort by Highest Rated | Live My Library |
| :---: | :---: | :---: | :---: |
| <img src="./docs/screenshots/01-browse-library.png" width="190" alt="Browse Library"> | <img src="./docs/screenshots/02-search-and-filter.png" width="190" alt="Search and Genre Filter"> | <img src="./docs/screenshots/03-sort-highest-rated.png" width="190" alt="Sort Highest Rated"> | <img src="./docs/screenshots/08-my-library-live.png" width="190" alt="Live My Library"> |

#### 2. Book Detail Page (`/books/:id`), Library Mutation & Back-Navigation State Preservation
| Book Detail View | Add to Library & Toast | Back Navigation Restores Filters |
| :---: | :---: | :---: |
| <img src="./docs/screenshots/05-book-detail.png" width="210" alt="Book Detail"> | <img src="./docs/screenshots/06-add-to-library.png" width="210" alt="Add to Library"> | <img src="./docs/screenshots/07-back-state-preserved.png" width="210" alt="Back State Preserved"> |

#### 3. Resilience, Empty, 404 & Error States (Custom Editorial Illustrations)
| Empty Search (`No results found`) | Book Not Found (`/books/999`) | API Unavailable (`Try Again`) |
| :---: | :---: | :---: |
| <img src="./docs/screenshots/04-empty-search.png" width="210" alt="Empty Search State"> | <img src="./docs/screenshots/09-book-not-found-404.png" width="210" alt="Book Not Found 404"> | <img src="./docs/screenshots/10-api-error-state.png" width="210" alt="API Error State"> |

### Backend API Implementation (`backend/app.py`)

| Method | Endpoint | Query / Body | Status Codes | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/test` | — | `200` | CORS & server health verification |
| `GET` | `/api/books` | Optional `?q=` and `?genre=` | `200` | Returns full book list or filtered by title/author and genre |
| `GET` | `/api/books/<id>` | Path param `id: int` | `200`, `404` | Returns a single book object or `{"error": "Book not found"}` |
| `POST` | `/api/books` | JSON (`title`, `author`, optional fields) | `201`, `400` | Validates required fields & status; assigns unique `max(id) + 1` |
| `PUT` | `/api/books/<id>` | JSON (partial book update, e.g. `status`) | `200`, `400`, `404` | Validates JSON & status (`read`, `reading`, `want-to-read`), persists to `books.json` |
| `DELETE` | `/api/books/<id>` | Path param `id: int` | `200`, `404` | Removes book by ID and persists updated list |

**Example: `GET /api/books/4` (`200 OK`)**
```json
{
  "id": 4,
  "title": "Pride and Prejudice",
  "author": "Jane Austen",
  "cover": "https://covers.openlibrary.org/b/id/12749897-L.jpg",
  "rating": 4.4,
  "pages": 432,
  "genre": "Romance",
  "status": "want-to-read"
}
```

**Example: `GET /api/books/999` (`404 Not Found`)**
```json
{
  "error": "Book not found"
}
```

**Backend Hardening & Unit Tests (`backend/test_app.py` — 7 tests, 0 extra dependencies):**
- Resolves `DATA_FILE` relative to `backend/app.py` so the API works regardless of working directory.
- Validates JSON body and reading status (`400`) instead of raising unhandled `500` errors.
- Uses `max(id) + 1` for new book IDs to prevent collisions after deletions.
- Delegates `OPTIONS` preflight cleanly to `flask-cors` (removing conflicting `*` wildcard headers).
- Unit tests isolate state with temporary JSON files so `backend/books.json` seed data stays untouched.

### Frontend Implementation (`frontend/src/`)
- **Shared Domain Types & API Client (`src/types/book.ts`, `src/services/api.ts`):** Extracted `Book` / `BookStatus` types and normalized `API_BASE_URL` so both `http://localhost:5001` and `http://localhost:5001/api` avoid duplicate `/api/api` requests.
- **Browse Library (`src/components/BrowseLibrary.tsx`, `src/pages/Index.tsx`):** Real-time title/author search combined with scrollable genre pills, sorting (`Default`, `Highest Rated`, `Most Pages`, `Title A–Z`), keyboard shortcuts (`/` to focus search, `Esc` to clear), URL search-param persistence (`tab`, `view`, `q`, `genre`, `sort`), shimmer skeletons, and functional Add-to-Library with top-center toast feedback.
- **Live My Library (`src/components/MyLibrary.tsx`):** Connected to `GET /api/books` with `All` / `Reading` / `Read` filters so library updates reflect immediately.
- **Book Detail (`/books/:id`, `src/pages/BookDetail.tsx`, `src/App.tsx`):** Cover display with OpenLibrary `1x1` blank-image detection and styled fallback (`src/components/BookCover.tsx`), metadata grid, persistent Add-to-Library & status switcher, loading/404/error states, and Back navigation preserving Browse filters.
- **Visual Polish & Stacking Hygiene:** Custom editorial state illustrations (`src/components/StateIllustration.tsx`, `public/illustrations/`), tactile hover/press micro-interactions, isolated cover stacking + `z-40` on `BottomNav.tsx` preventing scroll bleed-through, `frontend/setup.js` `const` reassignment fix, and GitHub Actions CI (`.github/workflows/ci.yml`).

### How to Run & Test

#### 1. Backend
```bash
cd backend
cp env.development .env
pip install -r requirements.txt
python -m unittest discover -v
python app.py
```
Backend runs on `http://127.0.0.1:5001`.

#### 2. Frontend
```bash
cd frontend
cp env.development .env
npm install
npm run dev
```
Frontend runs on `http://localhost:8080`. Open **Library → Browse** to search, filter by genre, sort, open book details (`/books/:id`), update library status, and navigate back with filter state preserved.

#### 3. Frontend Verification
```bash
cd frontend
npx tsc --noEmit
npx eslint src/App.tsx src/pages/Index.tsx src/pages/BookDetail.tsx src/pages/NotFound.tsx src/components/BrowseLibrary.tsx src/components/MyLibrary.tsx src/components/BookCard.tsx src/components/BookCover.tsx src/components/BottomNav.tsx src/components/StateIllustration.tsx src/services/api.ts src/types/book.ts
npm run build
```

### Engineering Decisions
- **URL Search Params for Filter & Tab Persistence:** Storing `tab`, `view`, `q`, `genre`, and `sort` in URL query parameters (`useSearchParams`) preserves state across both the in-app Back button and browser Back/Refresh without introducing unnecessary client state stores.
- **Zero-Dependency Backend Tests:** Used Python's built-in `unittest` with temporary JSON files so tests run immediately without modifying `requirements.txt` or mutating `backend/books.json`.
- **Minimal-Impact Scope:** Kept existing seed data (`backend/books.json`), UI conventions, and JSON schema intact, avoiding unrelated refactors outside the Fullstack case study scope.
