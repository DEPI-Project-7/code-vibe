import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './game.css';
import Navigator from '../Navigator/Navigator';
import Footer from '../Footer/Footer';
export default function Games() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('Rating: High to Low');
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://api.rawg.io/api/games?key=0812d7221c054db5b730c6a4c44d8b4a&page_size=30&ordering=-rating');

      if (!response.ok) {
        throw new Error('Failed to fetch games');
      }

      const data = await response.json();
      setGames(data.results);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const filteredGames = games.filter(game =>
    game.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

      const sortedGames = [...filteredGames].sort((a, b) => {
    switch(sortBy) {
      case 'Rating: Low to High':
        return a.rating - b.rating;
      case 'Rating: High to Low':
        return b.rating - a.rating;
      case 'Name A-Z':
        return a.name.localeCompare(b.name);
      case 'Name Z-A':
        return b.name.localeCompare(a.name);
      default:
        return b.rating - a.rating;
    }
  });

  return (
    <div className="games-page">
      {/* Animated Background */}
      <div className="bg-gradient"></div>

      {/* Navigator */}
      <Navigator />

      {/* Hero Section */}
      <section className="games-hero">
        <div className="games-hero-content">
            <h1 className="games-title">
              <span className="title-line">DISCOVER</span>
              <span className="title-main">AMAZING GAMES</span>
            </h1>
          <p className="games-subtitle">Discover amazing games from GameVerse</p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="filters-section">
        <div className="container">
          <div className="filters-wrapper">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search games..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="sort-box">
              <label>Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option>Rating: High to Low</option>
                <option>Rating: Low to High</option>
                <option>Name A-Z</option>
                <option>Name Z-A</option>
              </select>
            </div>
          </div>
          
          <div className="results-count">
            <span>{sortedGames.length} Games Found</span>
          </div>
        </div>
      </section>

      {/* Games Grid */}
      <section className="games-grid-section">
        <div className="container">
          {loading ? (
            <div className="loading-state">
              <div className="loader"></div>
              <p>Loading amazing games...</p>
            </div>
          ) : error ? (
            <div className="error-state">
              <span className="error-icon">⚠️</span>
              <h3>Oops! Something went wrong</h3>
              <p>{error}</p>
              <button onClick={fetchGames} className="btn-1 btn-primary">
                <span>Try Again</span>
              </button>
            </div>
          ) : sortedGames.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">🎮</span>
              <h3>No games found</h3>
              <p>Try adjusting your search</p>
            </div>
          ) : (<>
            <div className="games-grid">
              {sortedGames.slice(0, visibleCount).map((game, index) => (
                <Link
                  to={`/game/${game.id}`}
                  key={game.id}
                  className="game-card-link"
                >
                  <div
                    className="game-card-de"
                    style={{animationDelay: `${index * 0.05}s`}}
                  >
                    <div className="game-image-wrapper">
                    <img
                      src={game.background_image}
                      alt={game.name}
                      className="game-image"
                      loading="lazy"
                    />
                    {game.rating > 4.5 && (
                      <span className="hot-deal-badge">⭐ TOP RATED</span>
                    )}
                    <div className="game-overlay">
                      <a
                        href={`https://rawg.io/games/${game.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="view-deal-btn"
                      >
                        VIEW GAME
                      </a>
                    </div>
                  </div>

                  <div className="game-info">
                    <h3 className="game-title-1">{game.name}</h3>

                    <div className="game-meta">
                      <div className="meta-item">
                        <span className="meta-icon">⭐</span>
                        <span className="meta-text">{game.rating.toFixed(1)}</span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-icon">📅</span>
                        <span className="meta-text">{game.released ? new Date(game.released).getFullYear() : 'TBA'}</span>
                      </div>
                    </div>
                  </div>
                </div>
                </Link>
              ))}

              </div>

              {visibleCount < sortedGames.length && (
                <div style={{textAlign: 'center', marginTop: '2rem'}}>
                  <button
                    className="btn-1 btn-primary play-more-btn"
                    onClick={() => setVisibleCount(prev => Math.min(prev + 12, sortedGames.length))}
                  >
                    Show More
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}