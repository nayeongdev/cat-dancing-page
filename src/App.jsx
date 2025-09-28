import DancingCat from './components/DancingCat'
import './styles/global.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>🐱 Dancing Cat 🐱</h1>
        <p>고양이와 함께 춤춰보세요!</p>
      </header>
      <main className="main">
        <DancingCat />
      </main>
    </div>
  )
}

export default App
