# 🎬 Movie Recommendation App

A modern and responsive **Movie Recommendation Web Application** built using React.js.  
The application allows users to search for movies, view movie details, and manage their favourite movies.

## 🚀 Features

- 🔍 Search for movies
- 🎬 Display popular and recommended movies
- ⭐ Add movies to favourites
- ❤️ View favourite movies
- 💾 Store favourites using Local Storage
- 📱 Responsive user interface
- ⚡ Fast development using Vite
- 🔄 Dynamic movie data using API
- 🧭 Easy navigation between pages

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3

### Development Tools
- Vite
- VS Code
- Git & GitHub
- npm

### React Concepts Used
- React Components
- useState Hook
- useEffect Hook
- Context API
- React Router
- Props
- Event Handling

### Storage
- Browser Local Storage

![image alt](https://github.com/danishnehru/Movie-Recommendation-System/blob/7cbad87df683e9bb569a85e7f62d80db04ca5eff/Screenshot%202026-07-12%20185437.png)

![image alt](https://github.com/danishnehru/Movie-Recommendation-System/blob/7cbad87df683e9bb569a85e7f62d80db04ca5eff/Screenshot%202026-07-12%20185449.png)


## 🌐 API Used

This project uses a movie API to fetch movie information such as:

- Movie title
- Movie poster
- Movie description
- Release date
- Rating
- Movie genre

### API

**TMDB (The Movie Database) API**

The API is used to fetch real-time movie information and display it in the application.

You can get your own API key from:

https://www.themoviedb.org/

## ⚙️ Installation & Setup

Follow these steps to run the project locally:

**Step 1: Clone the repository**

```bash
git clone https://github.com/danishnehru/Movie-Recommendation-System.git
```

**Step 2: Open the project**

```bash
cd movie-recommendation-app
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Add API Key**

Create a `.env` file in the project folder and add:

```env
VITE_TMDB_API_KEY=your_api_key
```

**Step 5: Start the application**

```bash
npm run dev
```

The application will now be available on the local development server.


## 📂 Project Structure

```text
movie-app/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── Favourite.jsx
│   │
│   ├── contexts/
│   │   └── MovieContext.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md
