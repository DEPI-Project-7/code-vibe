import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import './GameDetail.css';
import Navigator from '../Navigator/Navigator';
import logo from '../../images/Logo.png';

export default function GameDetail() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGameDetail = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`https://api.rawg.io/api/games/${id}?key=0812d7221c054db5b730c6a4c44d8b4a`);

      if (!response.ok) {
        throw new Error('Failed to fetch game details');
      }

      const data = await response.json();
      setGame(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchGameDetail();
  }, [fetchGameDetail]);

  if (loading) {
    return (
      <div className="game-detail-page">
        <div className="bg-gradient"></div>
        <Navigator />
        <div className="loading-state">
          <div className="loader"></div>
          <p>Loading game details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="game-detail-page">
        <div className="bg-gradient"></div>
        <Navigator />
        <div className="error-state">
          <span className="error-icon">⚠️</span>
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
          <Link to="/games" className="btn btn-primary">
            <span>Back to Games</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="game-detail-page">
      {/* Animated Background */}
      <div className="bg-gradient"></div>

      {/* Navigator */}
      <Navigator />

      {/* Game Detail Content */}
      <section className="game-detail-hero">
        <div className="container">
          <div className="game-detail-content">
            <div className="game-image-section">
              <img
                src={game.background_image}
                alt={game.name}
                className="game-detail-image"
              />
              <div className="game-actions">
                <a
                  href={`https://rawg.io/games/${game.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  VIEW ON RAWG
                </a>
                <Link to="/games" className="btn btn-secondary">
                  Back to Games
                </Link>
              </div>
            </div>

            <div className="game-info-section">
              <h1 className="game-title">{game.name}</h1>

              <div className="game-stats">
                <div className="stat-item">
                  <span className="stat-label">Rating:</span>
                  <span className="stat-value">{game.rating.toFixed(1)} ⭐</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Release Date:</span>
                  <span className="stat-value">{game.released ? new Date(game.released).toLocaleDateString() : 'TBA'}</span>
                </div>
                {game.playtime > 0 && (
                  <div className="stat-item">
                    <span className="stat-label">Playtime:</span>
                    <span className="stat-value">{game.playtime} hours</span>
                  </div>
                )}
              </div>

              {game.metacritic && (
                <div className="metacritic-score">
                  <span className="score-label">Metacritic Score:</span>
                  <span className={`score-value ${game.metacritic >= 75 ? 'excellent' : game.metacritic >= 50 ? 'good' : 'poor'}`}>
                    {game.metacritic}
                  </span>
                </div>
              )}
              <br />
              {game.genres && game.genres.length > 0 && (
                <div className="game-genres">
                  <h3>Genres</h3>
                  <div className="genres-list">
                    {game.genres.map(genre => (
                      <span key={genre.id} className="genre-tag">{genre.name}</span>
                    ))}
                  </div>
                </div>
              )}
              <br />
              {game.platforms && game.platforms.length > 0 && (
                <div className="game-platforms">
                  <h3>Platforms</h3>
                  <div className="platforms-list">
                    {game.platforms.map(platform => (
                      <span key={platform.platform.id} className="platform-tag">{platform.platform.name}</span>
                    ))}
                  </div>
                </div>
              )}
              <br />
              <div className="game-description">
                <h3>About This Game</h3>
                {game.description_raw ? (
                  <p>{game.description_raw}</p>
                ) : (
                  <p>
                    {game.name}
                  </p>
                )}
              
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <Link to="/" className="logo">
                <img src={logo} alt="GameVerse" className="logo-icon" />
                <span className="logo-text">GameVerse</span>
              </Link>
              <p>Your ultimate destination for premium digital games</p>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/games">Games</Link></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="https://www.facebook.com/share/1WE4Qg9u5i/" className="social-link" target='_blank' rel="noopener noreferrer">
                  <span>Facebook</span>
                </a>
                <a href="https://x.com/ahmedma54918095?t=bjBMuo1mZBEdWWFYrRjPHg&s=09" className="social-link" target='_blank' rel="noopener noreferrer">
                  <span>X</span>
                </a>
                <a href="https://www.instagram.com/a7med.ma7moud.7?igsh=MW9rcXBqOTYwNWV3eg==" className="social-link" target='_blank' rel="noopener noreferrer">
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 GameVerse. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
