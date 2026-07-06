import React from 'react'

function CreateHotspotBtn() {
  return (
    <div>
        <div className="viewer-core__create-hotspot-btn__wrapper" style={{'--min-width': '41px', '--max-width': '174px'}}>
        <button type="button" className="viewer-core__create-hotspot-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="19" fill="none" viewBox="0 0 16 19">
                <path stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.351" d="M15.188 7.977c0 5.427-7.094 10.078-7.094 10.078S1 13.404 1 7.977a6.92 6.92 0 0 1 2.078-4.933A7.154 7.154 0 0 1 8.094 1c1.881 0 3.686.735 5.016 2.044a6.92 6.92 0 0 1 2.078 4.933Z"></path>
                <path fill="#fff" d="M8.094 10.303c1.306 0 2.364-1.041 2.364-2.326 0-1.284-1.058-2.326-2.364-2.326-1.306 0-2.365 1.042-2.365 2.326 0 1.285 1.059 2.326 2.365 2.326Z"></path>
            </svg>
            <div className="viewer-core__create-hotspot-btn__overlay" ><span>Create a hotspot</span></div>
        </button>
        </div>
    </div>
  )
}

export default CreateHotspotBtn