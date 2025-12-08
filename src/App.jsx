import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Game from './components/Game/landing'
import Games from './components/Games_badge/game'
import GameDetail from './components/GameDetail/GameDetail'
import Contact from './components/Contact/contact'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Game />} />
        <Route path="/games" element={<Games />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/game/:id" element={<GameDetail />} />
      </Routes>
    </Router>
  )
}

export default App
