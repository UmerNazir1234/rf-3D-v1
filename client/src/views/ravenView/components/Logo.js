import React from 'react'

function Logo() {
  return (
    <div>
        <div className="logo-wrapper">
            <div style={{transform: 'scale(1)', opacity: 1, transformOrigin: 'left top', transition: 'opacity 0.3s ease-in-out, transform 0.3s ease-in-out'}}>
                <a target="blank" className="viewer-core__logo viewer-core__logo--custom" style={{cursor:'default'}}>
                    <img src="https://panoraven.com/storage/logo/43952/1FHvHZUIURZdSwYN947DHyvPiR9DEdFj.png" alt="" className="vue-lazy viewer-core__logo__img loaded" data-ll-status="loaded"/>
                </a>
            </div>
        </div>
    </div>
  )
}

export default Logo