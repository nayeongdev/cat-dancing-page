import React from 'react';

const Cat = ({ isAnimating }) => {
  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={`cat-image ${isAnimating ? 'dancing' : ''}`}
      role="img"
      aria-describedby="cat-status"
    >
      <g id="cat-body">
        {/* 고양이 몸통 */}
        <ellipse cx="100" cy="140" rx="40" ry="35" fill="#FF8C42" stroke="#FF6B1A" strokeWidth="2"/>
        {/* 발 */}
        <ellipse id="leg-left" cx="80" cy="170" rx="8" ry="12" fill="#FF8C42" stroke="#FF6B1A" strokeWidth="2"/>
        <ellipse id="leg-right" cx="120" cy="170" rx="8" ry="12" fill="#FF8C42" stroke="#FF6B1A" strokeWidth="2"/>
      </g>

      <g id="cat-head">
        {/* 고양이 머리 */}
        <circle cx="100" cy="80" r="35" fill="#FF8C42" stroke="#FF6B1A" strokeWidth="2"/>
        {/* 고양이 귀 */}
        <polygon points="75,55 85,35 95,55" fill="#FF8C42" stroke="#FF6B1A" strokeWidth="2"/>
        <polygon points="105,55 115,35 125,55" fill="#FF8C42" stroke="#FF6B1A" strokeWidth="2"/>
        {/* 귀 안쪽 */}
        <polygon points="78,50 83,42 88,50" fill="#FFB74D"/>
        <polygon points="112,50 117,42 122,50" fill="#FFB74D"/>
        {/* 눈 */}
        <ellipse cx="90" cy="75" rx="6" ry="8" fill="#2E7D32"/>
        <ellipse cx="110" cy="75" rx="6" ry="8" fill="#2E7D32"/>
        {/* 눈 하이라이트 */}
        <ellipse cx="92" cy="73" rx="2" ry="3" fill="#81C784"/>
        <ellipse cx="112" cy="73" rx="2" ry="3" fill="#81C784"/>
        {/* 코 */}
        <polygon points="100,85 95,90 105,90" fill="#E91E63"/>
        {/* 입 */}
        <path d="M 100 92 Q 95 97 90 95" stroke="#424242" strokeWidth="2" fill="none"/>
        <path d="M 100 92 Q 105 97 110 95" stroke="#424242" strokeWidth="2" fill="none"/>
        {/* 수염 */}
        <line x1="65" y1="82" x2="85" y2="85" stroke="#424242" strokeWidth="2"/>
        <line x1="65" y1="88" x2="85" y2="88" stroke="#424242" strokeWidth="2"/>
        <line x1="115" y1="85" x2="135" y2="82" stroke="#424242" strokeWidth="2"/>
        <line x1="115" y1="88" x2="135" y2="88" stroke="#424242" strokeWidth="2"/>
      </g>

      {/* 팔 */}
      <path id="arm-left" d="M 70 120 C 60 130 60 140 70 150" stroke="#FF8C42" strokeWidth="10" fill="none" strokeLinecap="round"/>
      <path id="arm-right" d="M 130 120 C 140 130 140 140 130 150" stroke="#FF8C42" strokeWidth="10" fill="none" strokeLinecap="round"/>

      {/* 꼬리 */}
      <path id="cat-tail" d="M 65 130 Q 40 120 45 95 Q 50 85 65 90" stroke="#FF6B1A" strokeWidth="8" fill="none" strokeLinecap="round"/>
    </svg>
  );
};

export default Cat;