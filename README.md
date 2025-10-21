# String Analyzer API  

A lightweight **Express.js REST API** that analyzes, stores, filters, and retrieves strings. It also includes support for **NLP (Natural Language Processing)** queries such as:  
> “all single word palindromic strings” or “strings longer than 10 characters”.

---

## Overview  

The **String Analyzer API** allows you to send a string, automatically compute its properties, and retrieve it later using either exact matches or flexible filters.  
It includes traditional query-based filtering and an additional **Natural Language Filtering** feature powered by a simple parser.

This project demonstrates:
- Clean and secure Express.js setup  
- Basic NLP interpretation  
- In-memory database (using Map)  
- RESTful API principles  

---

## Features  

- **Analyze Strings:** Computes length, word count, palindrome check, unique character count, SHA-256 hash, and frequency map.  
- **Retrieve Strings:** Fetch a specific string by value or list all stored strings.  
- **Delete Strings:** Remove a string from the in-memory store.  
- **Filter by Query Parameters:** Filter strings by length, palindrome, or contained character.  
- **Filter by NLP Query:** Accepts plain English phrases and converts them into structured filters.  
- **Secure & Monitored:** Includes Helmet, CORS, Rate Limiting, and Morgan logging.

---

## Example NLP Queries  

| Example Query | Interpreted Filters |
|----------------|---------------------|
| “all single word palindromic strings” | `{ word_count: 1, is_palindrome: true }` |
| “strings longer than 10 characters” | `{ min_length: 11 }` |
| “strings containing the letter z” | `{ contains_character: 'z' }` |
| “palindromic strings that contain the first vowel” | `{ is_palindrome: true, contains_character: 'a' }` |

---

## Project Structure  

```javascript
stage1-string-analyser
├── src
|   ├── controllers
|     └── deleteController.js
|     └── getAllStringsController.js
|     └── getSpecificStringController.js
|     └── getStringNLPController.js
|     └── postStringController.js
|   ├── db
|     └── memoryStore.js
|   ├── routes
|     └── stringRoutes.js 
|   ├── controllers
|   ├── utils
│     └── nlpParser.js 
│     └── stringAnalyserUtil.js 
|   ├── server.js 
├── .gitignore
├── package-lock.js 
├── package.js 
└── README.md
```
---

## Core Analysis Properties  

Each string analyzed is stored with these computed properties:
- **length:** Number of characters  
- **is_palindrome:** Boolean (reads same forward & backward)  
- **unique_characters:** Count of distinct characters  
- **word_count:** Number of words separated by spaces  
- **sha256_hash:** Unique identifier hash of the string  
- **character_frequency_map:** Object showing frequency of each character  

---

## API Endpoints  


### Endpoints Table  

| Method | Endpoint | Description |
|--------|-----------|-------------|
| `POST` | `/strings` | Analyze and store a string |
| `GET` | `/strings` | Retrieve all strings (supports filters) |
| `GET` | `/strings/:string_value` | Retrieve a specific string |
| `DELETE` | `/strings/:string_value` | Delete a specific string |
| `GET` | `/strings/filter-by-natural-language?query=...` | Filter using NLP queries |

---

## Example Requests  

### 1. Add - Analyze a String  

**Request:**  
```http
POST /strings
Content-Type: application/json

{
  "value": "madam"
}

Response (201 Created):
{
  "id": "f1c9645dbc14efddc7d8a322685f26eb",
  "value": "madam",
  "properties": {
    "length": 5,
    "is_palindrome": true,
    "unique_characters": 3,
    "word_count": 1,
    "sha256_hash": "f1c9645dbc14efddc7d8a322685f26eb",
    "character_frequency_map": { "m": 2, "a": 2, "d": 1 }
  },
  "created_at": "2025-08-27T10:00:00Z"
}
```

### 2. Retrieve a String by Value
Request:

```http
GET /strings/madam

Response (200 OK):
{
  "id": "f1c9645dbc14efddc7d8a322685f26eb",
  "value": "madam",
  "properties": { /* same as above */ },
  "created_at": "2025-08-27T10:00:00Z"
}
```

### 3. Get All Strings with Filters
Request:

```http
GET /strings?is_palindrome=true&min_length=3&max_length=10

Response:
{
  "data": [
    {
      "id": "f1c9645dbc14efddc7d8a322685f26eb",
      "value": "madam",
      "properties": { /* ... */ },
      "created_at": "2025-08-27T10:00:00Z"
    }
  ],
  "count": 1,
  "filters_applied": {
    "is_palindrome": true,
    "min_length": 3,
    "max_length": 10
  }
}
```

### 4. NLP Query Filter
Request:

```http
GET /strings/filter-by-natural-language?query=all%20single%20word%20palindromic%20strings

Response:
{
  "data": [
    {
      "id": "f1c9645dbc14efddc7d8a322685f26eb",
      "value": "madam",
      "properties": { /* ... */ },
      "created_at": "2025-08-27T10:00:00Z"
    }
  ],
  "count": 1,
  "interpreted_query": {
    "original": "all single word palindromic strings",
    "parsed_filters": {
      "word_count": 1,
      "is_palindrome": true
    }
  }
}
```

### 5. Delete a String
Request:

```http
DELETE /strings/madam

Response:
204 No Content
```

### NLP Query Parser Example
```javascript
export function parseNaturalQuery(query) {
  const result = { parsed_filters: {} };
  const text = decodeURIComponent(query.toLowerCase());

  if (/palindrom/i.test(text)) result.parsed_filters.is_palindrome = true;
  if (/single word|one word/i.test(text)) result.parsed_filters.word_count = 1;

  const longer = text.match(/longer than (\d+)/);
  if (longer) result.parsed_filters.min_length = parseInt(longer[1]) + 1;

  const containLetter = text.match(/contain(?:ing)? the letter (\w)/);
  if (containLetter) result.parsed_filters.contains_character = containLetter[1];

  if (/first vowel/i.test(text)) result.parsed_filters.contains_character = "a";

  if (Object.keys(result.parsed_filters).length === 0) {
    throw new Error("Unable to parse query");
  }

  result.original = query;
  return result;
}
```

### Example Memory Store
```javascript
export const db = new Map();
```

This simple in-memory database is reset every time the server restarts.


## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/osazuwamatthewogbebor/hng-stage-1-string-analyser-nlp.git

cd string-analyzer-api
```
### 2. Install Dependencies
```bash
npm install
```

### 3. Create .env File
```env
PORT=3000
```

### 4. Run the Server
```bash
npm start
```

You’ll see:

```bash
Server running on http://localhost:3000
```


## Middleware Overview

| Middleware            | Purpose                      |
| :---                  | :--- |
| `helmet()`            | Secures HTTP headers         |
| `morgan('tiny')`      | Logs HTTP requests           |
| `cors()`              | Allows cross-origin access   |
| `express-rate-limit`  | Limits requests per IP       |
| `express.json()`      | Parses JSON bodies           |

---

## Final app.js

```javascript
import express from 'express';
import dotenv from 'dotenv';
import { stringRoutes } from './routes/stringRoutes.js';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// --- Security & Middleware ---
app.use(helmet());
app.use(morgan('tiny'));
app.use(cors({
  origin: "*",
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.use(const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP, please try again later!"
})
);


app.use(express.json());

// --- Routes ---
app.use('/strings', stringRoutes);

// --- Error Handler ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

// --- Server Startup ---
app.listen(port, () => {
  console.log(`Server running on port:${port}`);
});
```


## Author
Osazuwa Ogbebor (Matthew Osazuwa)
Developer
GitHub: @osazuwamatthewogbebor