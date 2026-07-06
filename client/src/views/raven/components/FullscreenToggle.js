import React, { useState } from 'react'

function FullscreenToggle() {
  const [fullScreen, setFullScreen] = useState(false)

  const handleScreenToggle = function(){
    const viewer = document.querySelector('.viewer');
    if(!viewer) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
      viewer.classList.remove('viewer--fullscreen')
    } else {
      viewer.requestFullscreen();
      viewer.classList.add('viewer--fullscreen')
    }
    setFullScreen(!fullScreen);
  }


  return (
    <div className="viewer-core__fullscreen-toggle__wrapper" >
        <button type="button" onClick={handleScreenToggle} className="viewer-core__fullscreen-toggle viewer-core__fullscreen-toggle--fullscreen" data-min-width="41px" data-max-width="139px">
          {fullScreen ? (<svg viewBox="0 0 32 32" x="144" y="0">
            <path fill="#fff" d="M13.098 18h-9.805c-0.714 0-1.293 0.579-1.293 1.293s0.579 1.293 1.293 1.293h8.512v8.512c0 0.714 0.579 1.293 1.293 1.293s1.293-0.579 1.293-1.293v-9.805c0-0.714-0.579-1.293-1.293-1.293z"></path>
            <path fill="#fff" d="M29.098 11.805h-8.512v-8.512c0-0.714-0.579-1.293-1.293-1.293s-1.293 0.579-1.293 1.293v9.805c0 0.714 0.579 1.293 1.293 1.293h9.805c0.714 0 1.293-0.579 1.293-1.293s-0.579-1.293-1.293-1.293z"></path>
            <path fill="#fff" d="M31.621 0.379c-0.505-0.505-1.323-0.505-1.828 0l-11.439 11.439c-0.505 0.505-0.505 1.323 0 1.828 0.252 0.252 0.583 0.379 0.914 0.379s0.662-0.126 0.914-0.379l11.439-11.439c0.505-0.505 0.505-1.323 0-1.828z"></path>
            <path fill="#fff" d="M13.646 18.354c-0.505-0.505-1.323-0.505-1.828 0l-11.439 11.439c-0.505 0.505-0.505 1.323 0 1.828 0.252 0.253 0.583 0.379 0.914 0.379s0.662-0.126 0.914-0.379l11.439-11.439c0.505-0.505 0.505-1.323 0-1.828z"></path>
          </svg>) :
          (<svg viewBox="0 0 32 32" x="192" y="0">
            <path fill="#fff" d="M30.707 0h-9.805c-0.714 0-1.293 0.579-1.293 1.293s0.579 1.293 1.293 1.293h8.512v8.512c0 0.714 0.579 1.293 1.293 1.293s1.293-0.579 1.293-1.293v-9.805c0-0.714-0.579-1.293-1.293-1.293z"></path>
            <path fill="#fff" d="M11.098 29.415h-8.512v-8.512c0-0.714-0.579-1.293-1.293-1.293s-1.293 0.579-1.293 1.293v9.805c0 0.714 0.579 1.293 1.293 1.293h9.805c0.714 0 1.293-0.579 1.293-1.293s-0.579-1.293-1.293-1.293z"></path>
            <path fill="#fff" d="M31.621 0.379c-0.505-0.505-1.323-0.505-1.828 0l-11.439 11.439c-0.505 0.505-0.505 1.323 0 1.828 0.252 0.252 0.583 0.379 0.914 0.379s0.662-0.126 0.914-0.379l11.439-11.439c0.505-0.505 0.505-1.323 0-1.828z"></path>
            <path fill="#fff" d="M13.646 18.354c-0.505-0.505-1.323-0.505-1.828 0l-11.439 11.439c-0.505 0.505-0.505 1.323 0 1.828 0.252 0.253 0.583 0.379 0.914 0.379s0.662-0.126 0.914-0.379l11.439-11.439c0.505-0.505 0.505-1.323 0-1.828z"></path>
        </svg>)}
          <div data-overlay="" className="viewer-core__fullscreen-toggle__overlay"><span>Full-screen</span></div>
        </button>
    </div>
  )
}

export default FullscreenToggle