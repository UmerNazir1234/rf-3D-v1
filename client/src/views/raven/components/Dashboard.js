import React from 'react'
import BackButton from './BackButton'
import Viewer from './Viewer'
import ViewerAside from './ViewerAside'

function Dashboard() {
  return (
    <>
    <div className="page d-flex position-fixed visible page--current" data-page="viewer" style={{zIndex: 11, height: 'unset', flexGrow: 1, left: 0, right: 0}}>
      <div className="page-content">
         <div id="vue-viewer-modal-wrapper">
            <div className="viewer__wrapper viewer__wrapper--visible">
               <div data-v-0b552440="" className="d-flex viewer__modal__wrapper is-fixed">
                  <ViewerAside/>
                  <div className="viewer__main d-flex flex-column align-items-center justify-content-center">
                     <Viewer/>
                     <BackButton/>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </div>
    </>
  )
}

export default Dashboard