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

### Summary of Changes
- **Backend (`backend/app.py`, `backend/test_app.py`)**
  - Added `GET /api/books/<int:book_id>` returning `200` with the book payload or `404` when not found.
  - Added optional case-insensitive `q` and `genre` query parameters on `GET /api/books` while remaining fully backward compatible.
  - Hardened `DATA_FILE` resolution relative to `backend/`, validated JSON payloads and reading status (`400`), fixed ID generation after deletions, and delegated CORS preflight handling cleanly to `flask-cors`.
  - Added unit tests using Python's standard `unittest` library (no extra dependencies).
- **Frontend (`frontend/src/`)**
  - Extracted shared `Book` / `BookStatus` types into `src/types/book.ts` and normalized `API_BASE_URL` in `src/services/api.ts` so both `http://localhost:5001` and `http://localhost:5001/api` work without duplicate `/api/api` paths.
  - Enhanced **Library > Browse** (`src/components/BrowseLibrary.tsx`, `src/pages/Index.tsx`) with real-time search by title/author working alongside genre filtering, sorting (`Default`, `Highest Rated`, `Most Pages`, `Title A–Z`), keyboard shortcuts (`/` to focus search, `Esc` to clear), URL query-param state persistence (`tab`, `view`, `q`, `genre`, `sort`), functional Add-to-Library action with toast feedback, and loading, empty (`No results found` + reset), and API-error (with retry) states.
  - Connected **Library > My Books** (`src/components/MyLibrary.tsx`) to live backend data (`GET /api/books`) with reading status filters (`All`, `Reading`, `Read`) and direct links to book details.
  - Added Book Detail page at `/books/:id` (`src/pages/BookDetail.tsx`, `src/App.tsx`) displaying cover image with smooth loading fallback (`src/components/BookCover.tsx`), title, author, genre, pages, rating, library status controls persisted via `PUT /api/books/:id`, loading/404/error states, and Back navigation restoring Browse filters.
  - Fixed `const` reassignment bug in `frontend/setup.js` and added GitHub Actions CI (`.github/workflows/ci.yml`) running backend `unittest` plus frontend `tsc`, `eslint`, and `vite build`.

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
Frontend runs on `http://localhost:8080`. Open **Library → Browse** to search, filter by genre, open book details (`/books/:id`), update library status, and navigate back with filter state preserved.

#### 3. Frontend Verification
```bash
cd frontend
npx tsc --noEmit
npx eslint src/App.tsx src/pages/Index.tsx src/pages/BookDetail.tsx src/pages/NotFound.tsx src/components/BrowseLibrary.tsx src/components/MyLibrary.tsx src/components/BookCard.tsx src/components/BookCover.tsx src/components/StateIllustration.tsx src/services/api.ts src/types/book.ts
npm run build
```

### Engineering Decisions
- **URL Search Params for Filter & Tab Persistence:** Storing `tab`, `view`, `q`, and `genre` in URL query parameters (`useSearchParams`) preserves state across both the in-app Back button and browser Back/Refresh without introducing unnecessary client state stores.
- **Zero-Dependency Backend Tests:** Used Python's built-in `unittest` with temporary JSON files so tests run immediately without modifying `requirements.txt` or mutating `backend/books.json`.
- **Minimal-Impact Scope:** Kept existing UI components, styling conventions, and JSON data schema intact, avoiding unrelated refactors outside the Fullstack case study scope.
