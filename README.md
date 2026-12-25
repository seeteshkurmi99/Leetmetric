# LeetMetric – LeetCode Statistics Tracker

LeetMetric is a web-based application that allows users to track and visualize their LeetCode problem-solving progress. Users can enter their LeetCode username and view their solved problems across Easy, Medium, and Hard difficulties.

## Features

- Search LeetCode users by username.
-  View total solved problems.
-  Track Easy problems solved.
-  Track Medium problems solved.
- Track Hard problems solved.
- Visual progress circles for each difficulty.
- Fetch live statistics using LeetCode GraphQL API through a Node.js backend.

## Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript (Vanilla JS)

**Backend**
- Node.js
- Express.js
- CORS
- Fetch API

**API**
- LeetCode GraphQL API

##  Project Structure

```text
LeetMetric/
│
├── pro.html
├── pro.css
├── pro.js
│
├── server.js
├── package.json
├── package-lock.json
│
└── .gitignore
```

##  Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to project directory

```bash
cd LeetMetric
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the backend server

```bash
npm start
```

The backend server will run on:

```text
http://localhost:3000
```

### 5. Run the frontend

Open `pro.html` using VS Code Live Server.

##  How It Works

1. User enters a LeetCode username.
2. JavaScript validates the username.
3. Frontend sends a POST request to the Express backend.
4. Backend forwards the GraphQL query to LeetCode.
5. LeetCode returns user statistics.
6. Frontend processes the response and updates progress circles.

##  Future Improvements

- Display total submissions.
- Add acceptance rate.
- Show ranking and contest statistics.
- Add submission history.
- Improve responsive design.
- Deploy the application online.

## Author

**Seetesh Kurmi**

B.Tech – Electronics and Communication Engineering  
MANIT Bhopal (NIT Bhopal)


