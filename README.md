Movie Collection Display API
1. About the Collection

This movie collection includes a mix of classic and modern films across multiple genres. It contains timeless masterpieces released before the year 2000, along with recent audience favorites. The goal is to provide a fun and diverse movie set that showcases different storytelling styles and cinematic experiences.

2. Project Description

The Movie Collection Display API is a Node.js and Express-based project that provides movie data through REST API endpoints. It also includes a simple frontend webpage built using HTML, CSS, and JavaScript that fetches and displays the movies dynamically.

Technologies Used:
Node.js
Express.js
HTML
CSS

JavaScript (Fetch API)

3. Genres Available

The movie collection includes the following genres:
Drama
Crime
Sci-Fi
Action
Comedy

4. Project Structure
movie-collection-api/
│── server.js
│── package.json
│── .gitignore
│── README.md
│
└── public/
    │── index.html
    │── style.css
    │── script.js

5. API Documentation
GET /movies

Method: GET

Description: Returns a list of all movies in the collection

Sample Response:

[
  {
    "id": 1,
    "title": "The Shawshank Redemption",
    "genre": "Drama",
    "releaseYear": 1994,
    "isClassic": true,
    "director": "Frank Darabont"
  }
]

GET /movies/classics

Method: GET

Description: Returns only classic movies (released before the year 2000)

Sample Response:

[
  {
    "id": 1,
    "title": "The Godfather",
    "genre": "Crime",
    "releaseYear": 1972,
    "isClassic": true,
    "director": "Francis Ford Coppola"
  }
]

GET /movies/genres

Method: GET

Description: Returns a list of unique genres and the number of movies in each genre

Sample Response:

{
  "genres": [
    { "name": "Drama", "movieCount": 2 },
    { "name": "Sci-Fi", "movieCount": 2 },
    { "name": "Action", "movieCount": 1 }
  ]
}

6. Installation & Setup Instructions
Step 1: Clone the Repository
git clone <https://github.com/ayishafarheens95-oss/movie-collection-api.git>

Step 2: Navigate into the Project Folder
cd movie-collection-api

Step 3: Install Dependencies
npm install

Step 4: Start the Server
npm start

Step 5: Access the API Endpoints

All Movies → http://localhost:3000/movies

Classic Movies → http://localhost:3000/movies/classics

Genres → http://localhost:3000/movies/genres

Step 6: Access the Frontend Page

Open in your browser:

http://localhost:3000/

7. Features

✔️ 3 fully working GET API endpoints

✔️ Clean frontend UI to display movies

✔️ Classic movies labeled with a badge

✔️ Uses Fetch API for real-time data loading

✔️ Genre grouping and counting

✔️ Simple and clean project structure

8. GitHub Repository Link

👉 Your GitHub Link: https://github.com/ayishafarheens95-oss/movie-collection-api.git

9. Author Information

Name: Ayisha Farheen