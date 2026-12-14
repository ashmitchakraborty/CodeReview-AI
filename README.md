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
- Responsive dark-themed interface.

## Tech Stack

**Frontend:** React, JavaScript, HTML, CSS, Vite

**Backend:** Python, Flask, Flask-CORS, Acorn, ESLint Scope

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ashmitchakraborty/CodeReview-AI.git
cd CodeReview-AI
```

### 2. Install root dependencies

```bash
npm install
```

### 3. Start the backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

Backend URL: `http://127.0.0.1:5000`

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
2. Paste your code into the editor.
3. Click Analyze My Code.
4. View detected issues and the quality score.
5. Access previous reviews through Review History.

## Limitations

- Uses rule-based analysis, not an AI language model.
- Does not detect every possible bug.
- Python unused-variable detection uses a basic heuristic.
- Does not replace a professional code review or security audit.

## Future Improvements

- Support more programming languages.
- Improve bug and security detection.
- Add AI-powered code explanations.
- Export review reports.

## Author

**Ashmit Chakraborty**

GitHub: https://github.com/ashmitchakraborty

## Repository

https://github.com/ashmitchakraborty/CodeReview-AI