import React from 'react'

function Logo() {
  return (
    <div>
        <div className="logo-wrapper">
        <div style={{transform: 'scale(1)', opacity: 1, transformOrigin: 'left top', transition: 'opacity 0.3s ease-in-out, transform 0.3s ease-in-out'}}><a target="blank" className="viewer-core__logo viewer-core__logo--custom" style={{cursor:'default'}}>
            <img data-id="https://res.cloudinary.com/dvk4zgeh4/image/upload/v1746876512/RF_Architect_Logo_hhnlye.png" src="https://res.cloudinary.com/dvk4zgeh4/image/upload/v1746876512/RF_Architect_Logo_hhnlye.png" alt="" className="vue-lazy viewer-core__logo__img loaded" data-ll-status="loaded"/></a></div>
        <div className="logo-link-btn__wrapper" data-click-outside-id="9" style={{"--offset-left": "41px", "--overlay-width-min": "41px", "--overlay-width-max": "138px", "--overlay-text-width": "50px", display: "none"}}>
            <div className="logo-link-btn__overlay">
                <div className="logo-link-btn__overlay__inner"><span className="logo-link-btn__overlay__text logo-link-btn__overlay__text--placeholder">
                    Edit link
                    </span>
                </div>
            </div>
            <div className="logo-link-btn logo-link-btn--default">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" fill="#A7ADC0" viewBox="0 0 16 17" className="vue-svg-icon vue-svg-icon--fill">
                    <g>
                    <path fill="inherit" d="M14.893 1.117a3.762 3.762 0 00-5.35 0L6.866 3.82a.592.592 0 000 .832c.227.23.596.23.823 0l2.676-2.702a2.589 2.589 0 011.852-.771c.702 0 1.36.274 1.852.77a2.64 2.64 0 01.763 1.872 2.64 2.64 0 01-.763 1.87l-3.498 3.534a2.605 2.605 0 01-3.705 0 .578.578 0 00-.823 0 .592.592 0 000 .831 3.753 3.753 0 002.675 1.117 3.75 3.75 0 002.675-1.117l3.5-3.533a3.813 3.813 0 001.104-2.702 3.814 3.814 0 00-1.105-2.703z"></path>
                    <path fill="inherit" d="M7.896 11.926l-2.264 2.286a2.588 2.588 0 01-1.852.77c-.702 0-1.36-.273-1.852-.77a2.667 2.667 0 010-3.742L5.22 7.145a2.589 2.589 0 011.852-.771c.702 0 1.36.274 1.852.77.227.23.596.23.823 0a.592.592 0 000-.83 3.762 3.762 0 00-5.35 0L1.103 9.64A3.814 3.814 0 000 12.34a3.81 3.81 0 001.105 2.702A3.738 3.738 0 003.78 16.16a3.738 3.738 0 002.675-1.116l2.264-2.286a.592.592 0 000-.831.578.578 0 00-.823 0z"></path>
                    </g>
                </svg>
            </div>
            <div className="logo-link-btn__shadow-text">
                Edit link
            </div>
        </div>
        </div>
    </div>
  )
}

export default Logo