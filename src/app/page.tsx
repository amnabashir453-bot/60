"use client";

import React, { useState, useEffect } from "react";

export default function Page() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState<any[]>([]);
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<any | null>(null);

  useEffect(() => {
    // Sample movies data (static)
    const sampleMovies = [
      { id: 1, title: "Inception", year: 2010, genre: "Sci-Fi", rating: 8.8 },
      { id: 2, title: "The Dark Knight", year: 2008, genre: "Action", rating: 9.0 },
      { id: 3, title: "Interstellar", year: 2014, genre: "Sci-Fi", rating: 8.6 },
      { id: 4, title: "Parasite", year: 2019, genre: "Thriller", rating: 8.6 },
      { id: 5, title: "Avatar", year: 2009, genre: "Fantasy", rating: 7.8 },
    ];
    setMovies(sampleMovies);

    const saved = localStorage.getItem("watchlist");
    if (saved) {
      setWatchlist(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const addToWatchlist = (movie: any) => {
    if (!watchlist.find((m) => m.id === movie.id)) {
      setWatchlist([...watchlist, movie]);
    }
  };

  const removeFromWatchlist = (id: number) => {
    setWatchlist(watchlist.filter((m) => m.id !== id));
  };

  const filteredMovies = movies.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "Arial, sans-serif", lineHeight: 1.6 }}>
      {/* Header */}
      <header
        style={{
          background: "linear-gradient(to right, #141e30, #243b55)",
          padding: "20px",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <h1 style={{ margin: 0 }}>🎬 CineWave</h1>
        <p style={{ margin: 0 }}>Cinema at your fingertips</p>
      </header>

      {/* Search */}
      <section style={{ padding: "20px", textAlign: "center" }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search movies..."
          style={{ padding: "10px", width: "80%", maxWidth: "400px" }}
        />
      </section>

      {/* Movies */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
          padding: "20px",
        }}
      >
        {filteredMovies.map((movie) => (
          <div
            key={movie.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "10px",
              background: "#fff",
              cursor: "pointer",
            }}
            onClick={() => setSelectedMovie(movie)}
          >
            <h3>{movie.title}</h3>
            <p>{movie.year} • {movie.genre}</p>
            <p>⭐ {movie.rating}</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToWatchlist(movie);
              }}
              style={{ padding: "6px 12px", marginTop: "10px" }}
            >
              ➕ Add to Watchlist
            </button>
          </div>
        ))}
      </section>

      {/* Watchlist */}
      <section style={{ padding: "20px", background: "#f4f4f9" }}>
        <h2>Your Watchlist</h2>
        {watchlist.length === 0 ? (
          <p>No movies in watchlist</p>
        ) : (
          <ul>
            {watchlist.map((m) => (
              <li key={m.id}>
                {m.title}
                <button
                  onClick={() => removeFromWatchlist(m.id)}
                  style={{ marginLeft: "10px" }}
                >
                  ❌ Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Modal */}
      {selectedMovie && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
          onClick={() => setSelectedMovie(null)}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "8px",
              maxWidth: "500px",
              width: "90%",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>{selectedMovie.title}</h2>
            <p>{selectedMovie.year} • {selectedMovie.genre}</p>
            <p>⭐ {selectedMovie.rating}</p>
            <button onClick={() => setSelectedMovie(null)}>Close</button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer
        style={{
          padding: "20px",
          textAlign: "center",
          background: "#141e30",
          color: "#fff",
        }}
      >
        <p>&copy; {new Date().getFullYear()} CineWave. All rights reserved.</p>
      </footer>
    </div>
  );
}