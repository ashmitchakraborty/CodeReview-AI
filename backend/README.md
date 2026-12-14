# CodeReview AI

A web-based code review tool that analyzes Python and JavaScript code, detects common issues, and provides a code quality score.

## Features

- Python code analysis using Python AST.
- JavaScript syntax analysis using Acorn.
- Unused variable and parameter detection.
- Code quality score out of 100.
- Review history with search and score filters.
- Dashboard statistics.
- Browser-based history storage.
- Dark-themed user interface.

## Tech Stack

**Frontend**
- React
- JavaScript
- HTML
- CSS
- Vite

**Backend**
- Python
- Flask
- Flask-CORS
- Python AST
- Acorn
- ESLint Scope

## Project Structure

```text
CodeReview-AI/
├── backend/
│   ├── app.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CodeReview-AI
```

### 2. Install JavaScript analysis dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
pip install -r requirements.txt
python app.py
```

The backend runs at:

`http://127.0.0.1:5000`

### 4. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in your terminal.

## How It Works

1. Select Python or JavaScript.
2. Paste your source code into the editor.
3. Click Analyze My Code.
4. The backend analyzes the submitted code.
5. View detected issues and the quality score.
6. Review previous analyses in Review History.

## Current Limitations

- Uses rule-based analysis rather than an AI language model.
- Detects selected syntax and code-quality issues, not every possible bug.
- Python unused-variable detection uses a basic heuristic.
- Does not replace a full security audit or professional code review.

## Future Improvements

- Add more programming languages.
- Improve bug and security detection.
- Add AI-powered code explanations.
- Support exporting review reports.

## Author

**Ashmit Chakraborty**

GitHub: [ashmitchakraborty](https://github.com/ashmitchakraborty)