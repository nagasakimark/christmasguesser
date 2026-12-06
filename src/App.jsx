import { useEffect, useMemo, useRef, useState } from 'react'
import GuessMap from './GuessMap.jsx'
import { LOCATIONS } from './locations.js'

// Every video found in src/videos, matched to a place by file name (rovaniemi.mp4 -> id "rovaniemi")
const VIDEO_FILES = import.meta.glob('./videos/*.{mp4,webm}', { eager: true, query: '?url', import: 'default' })
const VIDEO_BY_ID = {}
for (const [path, url] of Object.entries(VIDEO_FILES)) {
  const id = path.split('/').pop().replace(/\.(mp4|webm)$/i, '').toLowerCase()
  VIDEO_BY_ID[id] = url
}
const AVAILABLE = LOCATIONS.filter((l) => VIDEO_BY_ID[l.id]).map((l) => ({ ...l, video: VIDEO_BY_ID[l.id] }))

const MAX_POINTS = 5000
const BEST_KEY = 'christmasguesser.best'

function distanceKm([lat1, lng1], [lat2, lng2]) {
  const rad = (v) => (v * Math.PI) / 180
  const dLat = rad(lat2 - lat1)
  const dLng = rad(lng2 - lng1)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2
  return 2 * 6371 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h))
}

// Full points within 50 km, then drops off smoothly the further away the guess is
function scoreFor(km) {
  return Math.round(MAX_POINTS * Math.exp(-Math.max(0, km - 50) / 1500))
}

function shuffle(list) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function readBest() {
  try { return Number(localStorage.getItem(BEST_KEY)) || 0 } catch { return 0 }
}
function writeBest(v) {
  try { localStorage.setItem(BEST_KEY, String(v)) } catch { /* private mode etc. */ }
}

function Snow() {
  const flakes = useMemo(
    () => Array.from({ length: 36 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 8 + Math.random() * 16,
      dur: 7 + Math.random() * 9,
      delay: -Math.random() * 14,
      drift: (Math.random() - 0.5) * 80,
    })),
    [],
  )
  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f) => (
        <span key={f.id} style={{ left: `${f.left}%`, fontSize: f.size, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, '--drift': `${f.drift}px` }}>❄</span>
      ))}
    </div>
  )
}

function FullscreenButton() {
  const [full, setFull] = useState(Boolean(document.fullscreenElement))
  useEffect(() => {
    const on = () => setFull(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', on)
    return () => document.removeEventListener('fullscreenchange', on)
  }, [])
  if (!document.fullscreenEnabled) return null
  return (
    <button
      className="icon-btn fs-btn"
      title="Full screen"
      onClick={() => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())}
    >
      {full ? '🗗' : '⛶'}
    </button>
  )
}

function SetupView() {
  return (
    <div className="screen setup">
      <h1>Video check</h1>
      <p>Drop video files into <code>src/videos</code> named after the place id. Places with a ✅ will appear in the game.</p>
      <table>
        <tbody>
          {LOCATIONS.map((l) => (
            <tr key={l.id} className={VIDEO_BY_ID[l.id] ? 'ok' : ''}>
              <td>{VIDEO_BY_ID[l.id] ? '✅' : '—'}</td>
              <td><code>{l.id}.mp4</code></td>
              <td>{l.name}, {l.country}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function StartScreen({ onStart, best }) {
  const n = AVAILABLE.length
  const options = n >= 10 ? [3, 5, 10] : n >= 5 ? [3, 5] : n > 0 ? [n] : []
  const [count, setCount] = useState(Math.min(5, n))
  const chosen = options.includes(count) ? count : options[options.length - 1]

  return (
    <div className="screen start">
      <Snow />
      <FullscreenButton />
      <div className="start-card">
        <div className="title-tree">🎄</div>
        <h1>Christmas Guesser</h1>
        <p className="how">
          Watch the video. <b>Where in the world is it?</b> Click the map, then press <b>Guess</b>!
        </p>
        <p className="how ja">ビデオを みて、どこか あてよう！<br />ちずを クリックして、<b>Guess</b> を おそう。</p>
        {n === 0 ? (
          <p className="empty">No videos yet! Add some to <code>src/videos</code>, then check <code>?setup</code> on the address.</p>
        ) : (
          <>
            <div className="rounds-pick">
              {options.map((o) => (
                <button key={o} className={`chip ${chosen === o ? 'on' : ''}`} onClick={() => setCount(o)}>
                  {o} rounds
                </button>
              ))}
            </div>
            <button className="big-btn" onClick={() => onStart(chosen)}>Play 🎅</button>
            {best > 0 && <p className="best">Best score: {best.toLocaleString()}</p>}
          </>
        )}
      </div>
    </div>
  )
}

function PlayScreen({ round, index, total, score, guess, setGuess, onSubmit }) {
  const videoRef = useRef(null)
  const [muted, setMuted] = useState(true)
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState(false)
  const [hover, setHover] = useState(false)
  const [pinned, setPinned] = useState(false)
  const expanded = hover || pinned

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = muted
  }, [muted])

  function togglePause() {
    const v = videoRef.current
    if (!v) return
    if (v.paused) { v.play(); setPaused(false) } else { v.pause(); setPaused(true) }
  }

  return (
    <div className="screen play">
      <video
        ref={videoRef}
        key={round.id}
        className="clip"
        src={round.video}
        autoPlay
        loop
        muted
        playsInline
        onError={() => setFailed(true)}
      />
      {failed && <div className="video-error">Oops, this video would not play. 🎬</div>}

      <div className="hud hud-left">
        <span className="pill">🎄 Round {index + 1} / {total}</span>
      </div>
      <div className="hud hud-right">
        <span className="pill">⭐ {score.toLocaleString()}</span>
        <FullscreenButton />
      </div>

      <div className="clip-controls">
        <button className="icon-btn" title={muted ? 'Sound on' : 'Sound off'} onClick={() => setMuted((m) => !m)}>{muted ? '🔇' : '🔊'}</button>
        <button className="icon-btn" title={paused ? 'Play' : 'Pause'} onClick={togglePause}>{paused ? '▶' : '⏸'}</button>
        <button className="icon-btn" title="Restart video" onClick={() => { const v = videoRef.current; if (v) { v.currentTime = 0; v.play(); setPaused(false) } }}>⟲</button>
      </div>

      <div
        className={`minimap ${expanded ? 'expanded' : ''}`}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div className="minimap-map">
          <GuessMap guess={guess} onPick={setGuess} />
          <button className="icon-btn pin-toggle" title="Make the map bigger or smaller" onClick={() => setPinned((p) => !p)}>
            {pinned ? '⤡' : '⤢'}
          </button>
        </div>
        <button className="guess-btn" disabled={!guess} onClick={onSubmit}>
          {guess ? 'Guess! 🎅' : 'Click the map 🗺️'}
        </button>
      </div>
    </div>
  )
}

function ResultScreen({ round, result, isLast, onNext }) {
  return (
    <div className="screen result">
      <GuessMap guess={result.guess} correct={[round.lat, round.lng]} />
      <FullscreenButton />
      <div className="result-card">
        <div className="result-top">
          <div>
            <h2>🎁 {round.name}</h2>
            <div className="country">{round.country}</div>
          </div>
          <div className="result-score">
            <div className="points">+{result.points.toLocaleString()}</div>
            <div className="km">{Math.round(result.km).toLocaleString()} km away</div>
          </div>
        </div>
        <p className="fact">{round.fact}</p>
        <button className="big-btn" onClick={onNext}>{isLast ? 'See my score 🏆' : 'Next place ➜'}</button>
      </div>
    </div>
  )
}

function FinalScreen({ results, rounds, score, best, isNewBest, onAgain }) {
  const max = rounds.length * MAX_POINTS
  const pct = score / max
  const message = pct > 0.8 ? 'Amazing! You are a Christmas explorer! 🌟' : pct > 0.5 ? 'Great job! Santa is proud! 🎅' : pct > 0.25 ? 'Nice try! Keep exploring! 🎄' : 'Good start! Play again and get closer! ❄️'
  return (
    <div className="screen final">
      <Snow />
      <FullscreenButton />
      <div className="start-card final-card">
        <h1>{score.toLocaleString()} <small>/ {max.toLocaleString()}</small></h1>
        <p className="how">{message}</p>
        {isNewBest && <p className="best new">🏆 New best score!</p>}
        {!isNewBest && best > 0 && <p className="best">Best score: {best.toLocaleString()}</p>}
        <ol className="recap">
          {rounds.map((r, i) => (
            <li key={r.id}>
              <span>{r.name}</span>
              <b>{results[i].points.toLocaleString()}</b>
            </li>
          ))}
        </ol>
        <button className="big-btn" onClick={onAgain}>Play again 🎁</button>
      </div>
    </div>
  )
}

export default function App() {
  const setup = new URLSearchParams(window.location.search).has('setup')
  const [screen, setScreen] = useState('start')
  const [rounds, setRounds] = useState([])
  const [index, setIndex] = useState(0)
  const [guess, setGuess] = useState(null)
  const [results, setResults] = useState([])
  const [best, setBest] = useState(readBest)
  const [isNewBest, setIsNewBest] = useState(false)

  const score = results.reduce((s, r) => s + r.points, 0)

  if (setup) return <SetupView />

  function start(count) {
    setRounds(shuffle(AVAILABLE).slice(0, count))
    setIndex(0)
    setGuess(null)
    setResults([])
    setIsNewBest(false)
    setScreen('play')
  }

  function submit() {
    const r = rounds[index]
    const km = distanceKm(guess, [r.lat, r.lng])
    setResults([...results, { guess, km, points: scoreFor(km) }])
    setScreen('result')
  }

  function next() {
    if (index + 1 < rounds.length) {
      setIndex(index + 1)
      setGuess(null)
      setScreen('play')
    } else {
      if (score > best) {
        setBest(score)
        writeBest(score)
        setIsNewBest(true)
      }
      setScreen('final')
    }
  }

  if (screen === 'play') {
    return <PlayScreen round={rounds[index]} index={index} total={rounds.length} score={score} guess={guess} setGuess={setGuess} onSubmit={submit} />
  }
  if (screen === 'result') {
    return <ResultScreen round={rounds[index]} result={results[index]} isLast={index + 1 >= rounds.length} onNext={next} />
  }
  if (screen === 'final') {
    return <FinalScreen results={results} rounds={rounds} score={score} best={best} isNewBest={isNewBest} onAgain={() => setScreen('start')} />
  }
  return <StartScreen onStart={start} best={best} />
}
