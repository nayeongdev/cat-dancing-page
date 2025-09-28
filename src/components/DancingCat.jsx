import { useState, useEffect } from 'react'
import catImage from '../assets/images/cat.svg'
import '../styles/animations.css'

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(false)

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  // 키보드 네비게이션 (스페이스바로 토글)
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space') {
        event.preventDefault()
        toggleAnimation()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  // 접근성을 위한 스크린 리더 안내
  const screenReaderText = isAnimating
    ? "고양이가 춤추고 있습니다. 스페이스바 또는 버튼을 눌러 정지하세요."
    : "고양이가 정지해 있습니다. 스페이스바 또는 버튼을 눌러 춤추게 하세요."

  return (
    <div className="dancing-cat-container">
      {/* 스크린 리더를 위한 숨겨진 텍스트 */}
      <div className="sr-only" aria-live="polite">
        {screenReaderText}
      </div>

      <div className={`cat-wrapper ${isAnimating ? 'dancing' : ''}`}>
        <img
          src={catImage}
          alt="Dancing Cat"
          className="cat-image"
          role="img"
          aria-describedby="cat-status"
        />
      </div>

      <div className="controls">
        <button
          className="dance-button"
          onClick={toggleAnimation}
          aria-label={isAnimating ? "애니메이션 정지" : "애니메이션 시작"}
          tabIndex="0"
        >
          {isAnimating ? '🛑 정지' : '💃 춤추기'}
        </button>
      </div>

      <div className="dance-status" id="cat-status">
        {isAnimating ? (
          <p>🎵 고양이가 신나게 춤추고 있어요! 🎵</p>
        ) : (
          <p>😴 고양이가 쉬고 있어요. 버튼을 눌러 춤춰보세요!</p>
        )}
        <small>💡 팁: 스페이스바로도 조작할 수 있어요!</small>
      </div>
    </div>
  )
}

export default DancingCat