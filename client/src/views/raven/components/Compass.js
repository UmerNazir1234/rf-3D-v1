import React from 'react'

function Compass() {

    const handleResetCompass = function(){
        if(window?.rfa?.setViewerYaw) window.rfa.setViewerYaw(0)
        if(window?.rfa?.setViewerPitch) window.rfa.setViewerPitch(0)
    }

  return (
    <div className="compass__wrapper" onClick={handleResetCompass}>
        <svg id='compass-knob' xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 57 57" style={{transform: 'rotate(0deg)', transition: 'none'}}>
        <g clipPath="url(#compass-a)">
            <circle cx="28.5" cy="28.5" r="20.152" fill="#000" fillOpacity=".3"></circle>
            <path transform="rotate(28.5 28.5 28.5)" fill="url(#compass-b)" d="m24.992 28.004-11.235-2.632s.931-6.251 7.288-9.921c6.357-3.67 12.094-1.27 12.094-1.27l-3.294 11.022s-1.448-.754-3.065.18c-1.618.934-1.788 2.621-1.788 2.621Z"></path>
            <path fill="#000" stroke="#BBB" strokeWidth="1.18" d="M32.08 26.45c1.15 1.993.521 4.46-1.435 5.59-1.977 1.141-4.55.495-5.688-1.477-1.136-1.969-.405-4.503 1.576-5.646 1.959-1.131 4.399-.456 5.547 1.534Z"></path>
        </g>
        <defs>
            <linearGradient id="compass-b" x1="18.967" x2="26.201" y1="14.376" y2="26.907" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F3F2F2"></stop>
                <stop offset="1"></stop>
            </linearGradient>
            <clipPath id="compass-a" className="a">
                <path fill="#fff" d="M0 0h41v41H0z" transform="rotate(-30 39.428 9.572)"></path>
            </clipPath>
        </defs>
        </svg>
    </div>
  )
}

export default Compass