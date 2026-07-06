import React, { useContext } from 'react'
import { AppContext } from 'src/context/app/appContext'

function Title() {
  const {state} = useContext(AppContext)
  const {title} = state;

  return (
    <div className='raven-title'>
        <div className="viewer-core__title force-title-visibility"><span>{title}</span></div>
    </div>
  )
}

export default Title