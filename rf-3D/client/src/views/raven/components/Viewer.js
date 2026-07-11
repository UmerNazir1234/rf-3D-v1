import React, { useContext, useEffect, useState } from 'react'
import Gallery from './Gallery'
import EmptyState from './EmptyState'
import CreateHotspotBtn from './CreateHotspotBtn'
import FullscreenToggle from './FullscreenToggle'
import Logo from './Logo'
import Title from './Title'
import Compass from './Compass'
import MapBtn from './MapBtn'
import AddSceneModel from './AddSceneModel'
import { uploadFileDirectToR2 } from 'src/helpers/uploadHelper'
import { AppContext } from 'src/context/app/appContext'
import ContextMenu from './ContextMenu'
import SaveBtn from './SaveBtn'
import { useParams } from 'react-router-dom'

function Viewer() {
    const {id} = useParams()
    const {changeShowInitialView,changeInitialView,changeSelectedScene,setNotification,setScenes,state} = useContext(AppContext)
    const { scenes } = state;
    const [showModal,setShowModal] = useState(false)
    const [isUploading,setIsUploading] = useState(false)
    const [uploadError,setUploadError] = useState('')

    const handleInitialView = function(){
        changeShowInitialView(true)
    }

    const handleSceneAdd = async function (file) {
        setUploadError('')
        setIsUploading(true)
        try {
            const uploadedFile = await uploadFileDirectToR2(file)
            const panoramaUrl = uploadedFile?.url
            if (!panoramaUrl) {
                throw new Error('The scene upload did not return a valid file URL.')
            }

            const existingScenes = window.rfa?.getScenes?.() || []
            if (existingScenes.some((scene) => scene.panorama === panoramaUrl || scene.panoramaId === uploadedFile.id)) {
                setUploadError('This scene has already been added.')
                return
            }

            window.rfa.addScene({
                panorama: {
                    url: panoramaUrl,
                    id: uploadedFile.id
                },
                tag: 'map'
            })
            setScenes(window.rfa.getScenes())
            setShowModal(false)
        } catch (error) {
            console.error('Upload failed:', error)
            setUploadError(error?.response?.data?.message || error?.message || 'Upload failed. Make sure the file size and format are correct.')
        } finally {
            setIsUploading(false)
        }
    }

    useEffect(()=>{
          const handler = (e) => {
            let north = e.detail.value || 0;
            changeInitialView({north})
          };
          window.addEventListener("changeSceneYaw", handler);
          return () => window.removeEventListener("changeSceneYaw", handler);
    },[])

    useEffect(()=>{
          const handler = (e) => {
            let pitch = e.detail.value || 0;
            changeInitialView({pitch})
          }
          window.addEventListener("changeScenePitch", handler);
          return () => window.removeEventListener("changeScenePitch", handler);
    },[])

    useEffect(()=>{
          const handler = (e) => {
            let scene = e.detail.value || '';
            changeSelectedScene(scene)
          }
          window.addEventListener("changeSelectedScene", handler);
          return () => window.removeEventListener("changeSelectedScene", handler);
    },[])

  const handleCopy = () => {
    const link = `${window.location.origin}/embed/${id}`;
    navigator.clipboard.writeText(link)
      .then(() => {
        setNotification(false,"Copied to the Clipboard!")
      })
      .catch(err => {
        console.error("Failed to copy: ", err)
      })
  }

  return (
    <>
      <AddSceneModel
        visible={showModal}
        setVisible={setShowModal}
        onChange={handleSceneAdd}
        progress={0}
        isSubmitting={isUploading}
        errorMessage={uploadError}
      />
      <div className="viewer__main__body">
        <button type="button" className="viewer__add-scene-mobile-btn" onClick={() => setShowModal(true)}>
          +
        </button>
        <div className="viewer__main__header d-flex align-items-center flex-wrap flex-xl-nowrap">
        <div className="copy-btn d-flex align-items-center justify-content-between" style={{width:'36px'}}>
            {/* <div>
                <div className="social-share__icon" aria-expanded="false">
                    <svg width="17" height="19" viewBox="0 0 17 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.5001 6.11133C14.8808 6.11133 16.0001 4.99204 16.0001 3.61133C16.0001 2.23062 14.8808 1.11133 13.5001 1.11133C12.1194 1.11133 11.0001 2.23062 11.0001 3.61133C11.0001 4.99204 12.1194 6.11133 13.5001 6.11133Z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M3.5 11.9446C4.88071 11.9446 6 10.8253 6 9.44461C6 8.0639 4.88071 6.94461 3.5 6.94461C2.11929 6.94461 1 8.0639 1 9.44461C1 10.8253 2.11929 11.9446 3.5 11.9446Z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M13.5001 17.7779C14.8808 17.7779 16.0001 16.6586 16.0001 15.2779C16.0001 13.8972 14.8808 12.7779 13.5001 12.7779C12.1194 12.7779 11.0001 13.8972 11.0001 15.2779C11.0001 16.6586 12.1194 17.7779 13.5001 17.7779Z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M5.65845 10.7029L11.3501 14.0195" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M11.3418 4.86957L5.65845 8.18623" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                </div>
                <div style={{display: 'none'}}></div>
            </div> */}
            <div>
                <div data-clipboard-text="https://panoraven.com/en/embed/1NFhE4b2aq" onClick={handleCopy}  className="copy-btn__icon" aria-expanded="false">
                    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.7564 1.36585C15.0969 -0.310105 12.3964 -0.309444 10.7366 1.36585L7.72673 4.40558C7.47099 4.66385 7.47099 5.08251 7.72673 5.34078C7.98246 5.59905 8.39701 5.59905 8.65274 5.34078L11.6626 2.30105C12.2163 1.74218 12.9564 1.43397 13.7462 1.43397C14.5363 1.43397 15.2763 1.74218 15.83 2.30138C16.3837 2.86058 16.6889 3.60795 16.6889 4.40591C16.6889 5.20354 16.3837 5.95091 15.83 6.51011L11.8945 10.4857C10.7451 11.6458 8.87573 11.6458 7.7264 10.4857C7.47066 10.2274 7.05612 10.2274 6.80038 10.4857C6.54465 10.744 6.54465 11.163 6.80038 11.4209C7.63013 12.2589 8.72019 12.6779 9.81026 12.6779C10.9003 12.6779 11.9904 12.2589 12.8201 11.4209L16.7564 7.44564C17.5576 6.63677 17.999 5.55705 17.999 4.40591C17.999 3.25444 17.5576 2.17505 16.7564 1.36585Z" fill="white"></path>
                    <path d="M8.88424 13.5251L6.33737 16.0972C5.78366 16.6564 5.04364 16.9646 4.25351 16.9646C3.46371 16.9646 2.72336 16.6564 2.16965 16.0972C1.02064 14.9368 1.02064 13.0486 2.16965 11.8882L5.87437 8.14669C6.42808 7.58782 7.1681 7.27961 7.95823 7.27961C8.74803 7.27961 9.48805 7.58782 10.0418 8.14669C10.2975 8.40496 10.712 8.40496 10.9678 8.14669C11.2235 7.88842 11.2235 7.46976 10.9678 7.21149C9.30861 5.53587 6.60817 5.53554 4.94802 7.21149L1.2433 10.9533C0.442373 11.7622 0.000976562 12.8419 0.000976562 13.993C0.000976562 15.1438 0.442373 16.2235 1.24363 17.0324C2.04456 17.8416 3.11367 18.2874 4.25318 18.2874C5.39302 18.2874 6.46213 17.8416 7.26306 17.0324L9.80993 14.4603C10.0657 14.202 10.0657 13.7834 9.80993 13.5251C9.5542 13.2668 9.13998 13.2668 8.88424 13.5251Z" fill="white"></path>
                    </svg>
                </div>
                <div style={{display: 'none'}}></div>
            </div>
            {/* <div>
                <div data-clipboard-text="<iframe width=&quot;90%&quot; height=&quot;500px&quot; allowFullScreen=&quot;true&quot; allow=&quot;accelerometer; magnetometer; gyroscope&quot; style=&quot;display:block; margin:20px auto; border:0 none; max-width:880px;border-radius:8px; box-shadow: 0 1px 1px rgba(0,0,0,0.11),0 2px 2px rgba(0,0,0,0.11),0 4px 4px rgba(0,0,0,0.11),0 6px 8px rgba(0,0,0,0.11),0 8px 16px rgba(0,0,0,0.11);&quot; src=&quot;https://panoraven.com/en/embed/1NFhE4b2aq&quot;></iframe>" className="copy-btn__icon" aria-expanded="false">
                    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11.2231 0.312458L10.6131 0.14357C10.5346 0.117127 10.4573 0.125443 10.3821 0.168448C10.3066 0.211488 10.2556 0.276099 10.2295 0.362178L6.56055 13.1867C6.53436 13.2728 6.54256 13.354 6.58518 13.43C6.6278 13.5062 6.69164 13.5576 6.77701 13.584L7.38684 13.753C7.46553 13.7796 7.5426 13.7713 7.61801 13.7282C7.69346 13.6849 7.74431 13.6205 7.77046 13.5346L11.4395 0.709905C11.4656 0.623826 11.4575 0.542617 11.4148 0.466385C11.3722 0.390187 11.3084 0.338867 11.2231 0.312458Z" fill="white"></path>
                    <path d="M5.72476 2.81594C5.72476 2.72986 5.69193 2.65363 5.62637 2.58745L5.1345 2.09074C5.06894 2.02453 4.99349 1.99133 4.90825 1.99133C4.82302 1.99133 4.74754 2.02456 4.68201 2.09074L0.0983945 6.71981C0.0327293 6.78602 0 6.86222 0 6.9483C0 7.03438 0.0328326 7.11058 0.0983945 7.17675L4.68197 11.8058C4.7475 11.8721 4.82285 11.9051 4.90822 11.9051C4.99359 11.9051 5.06894 11.872 5.13447 11.8058L5.62634 11.3094C5.6919 11.2432 5.72473 11.167 5.72473 11.0808C5.72473 10.9948 5.6919 10.9186 5.62634 10.8524L1.76073 6.9483L5.62637 3.04443C5.69204 2.97825 5.72476 2.90202 5.72476 2.81594Z" fill="white"></path>
                    <path d="M17.9017 6.71969L13.318 2.09062C13.2524 2.02444 13.177 1.99121 13.0919 1.99121C13.0065 1.99121 12.9313 2.02444 12.8655 2.09062L12.3739 2.58729C12.3083 2.65351 12.2756 2.7296 12.2756 2.81578C12.2756 2.90197 12.3083 2.97809 12.3739 3.04427L16.2396 6.94825L12.3739 10.8524C12.3083 10.9186 12.2756 10.9948 12.2756 11.0808C12.2756 11.167 12.3083 11.2432 12.3739 11.3094L12.8655 11.8058C12.9313 11.8721 13.0065 11.9051 13.0919 11.9051C13.177 11.9051 13.2524 11.872 13.318 11.8058L17.9017 7.17677C17.9673 7.11059 18 7.03426 18 6.94818C18 6.86206 17.9673 6.78586 17.9017 6.71969Z" fill="white"></path>
                    </svg>
                </div>
                <div style={{display: 'none'}}></div>
            </div>
            <div>
                <div className="copy-btn__icon" aria-expanded="false">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.6421 0.718881C13.6835 -0.239627 12.1294 -0.239627 11.1708 0.718881L1.43958 10.4493C1.37289 10.5159 1.32473 10.5986 1.29959 10.6894L0.0199041 15.3089C-0.0327237 15.4983 0.0207563 15.7011 0.159677 15.8403C0.29881 15.9792 0.501651 16.0326 0.691068 15.9802L5.31102 14.7004C5.40179 14.6753 5.48446 14.6271 5.55115 14.5605L15.2822 4.82987C16.2393 3.87073 16.2393 2.31803 15.2822 1.35888L14.6421 0.718881ZM2.62807 10.8038L10.5923 2.84L13.1609 5.4083L5.19639 13.3721L2.62807 10.8038ZM2.115 11.8332L4.16706 13.8853L1.32857 14.6717L2.115 11.8332ZM14.5109 4.05864L13.9324 4.63707L11.3636 2.06855L11.9423 1.49012C12.4748 0.957709 13.3381 0.957709 13.8706 1.49012L14.5109 2.13012C15.0425 2.66317 15.0425 3.5258 14.5109 4.05864Z" fill="white"></path>
                    </svg>
                </div>
                <div style={{position: 'absolute', overflow: 'hidden', width: '0px', height: '0px'}}>
                </div>
            </div> */}
        </div>
        <div data-v-44c08968="" data-id="change-initial-view-btn" onClick={()=>handleInitialView()} className="change-initial-view viewer__main__header__item" >
            <div data-v-44c08968="" className="change-initial-view__icon">
                <svg data-v-44c08968="" xmlns="http://www.w3.org/2000/svg" width="21" height="21" fill="none" viewBox="0 0 21 21">
                    <path data-v-44c08968="" fill="#fff" fillRule="evenodd" d="m9.02 7.734 5.36-1.57a.62.62 0 0 1 .684.422.6.6 0 0 1 .026.285l-1.67 5.234a1.168 1.168 0 0 1-.78.762l-5.352 1.574-.058.004a.543.543 0 0 1-.113-.004L7 14.414a.618.618 0 0 1-.245-.152.617.617 0 0 1-.177-.532L8.237 8.5c.117-.371.41-.656.783-.766Zm1.814 2.891a.5.5 0 1 0 .001-.999.5.5 0 0 0-.001.999Z" clipRule="evenodd"></path>
                    <path data-v-44c08968="" fill="#fff" fillRule="evenodd" d="M20.774 10.125c0 5.488-4.45 9.938-9.94 9.938-5.49 0-9.94-4.45-9.94-9.938 0-5.492 4.45-9.941 9.94-9.941 5.49 0 9.94 4.449 9.94 9.941Zm-2.688-.5h1.46c-.25-4.418-3.79-7.965-8.212-8.223v1.47a.497.497 0 0 1-.5.5.499.499 0 0 1-.395-.192l-.042-.063a.511.511 0 0 1-.063-.246V1.398a8.744 8.744 0 0 0-8.24 8.227H3.58c.063 0 .123.012.179.035l.097.047a.5.5 0 0 1-.276.918H2.094c.25 4.434 3.805 7.988 8.24 8.23V17.38a.5.5 0 1 1 1 0v1.473a8.745 8.745 0 0 0 8.212-8.227h-1.46a.5.5 0 1 1 0-1Z" clipRule="evenodd"></path>
                </svg>
            </div>
            <div data-v-44c08968="" className="change-initial-view__text text-truncate"><span data-v-44c08968="" className="text-truncate">
                Set initial view
                </span>
            </div>
            <div data-v-44c08968="" style={{position: 'absolute', overflow: 'hidden', width: '0px', height: '0px'}}></div>
        </div>
        <SaveBtn/>
        </div>
        <div className="viewer__main__body__inner">
        <div id="viewer-wrapper" className="w-100 h-100 position-relative">
            <div className="viewer">
                <div className="viewport" style={{overflow: 'hidden', cursor: 'grab'}}>
                    <div id="panorama" style={{width:'100%',height:'100%'}}></div>
                    <div style={{position: 'absolute', height: '100%', width: '100%', touchAction: 'none', userSelect: 'none', WebkitUserDrag: 'none', WebkitTapHighlightColor: 'rgba(0, 0, 0, 0)'}}>
                        <div style={{position: 'absolute', height: '100%', width: '100%', backgroundColor: 'rgb(0, 0, 0)', opacity: 0}}></div>
                        <div style={{position: 'absolute', pointerEvents: 'none', display: 'none', transform: 'translateX(0px) translateY(0px) translateZ(0px)', height: '0px', width: '0px', overflow: 'visible'}}>
                            <div style={{position: 'absolute', pointerEvents: 'all', opacity: 0, transition: 'opacity 0.3s ease-in-out'}}></div>
                        </div>
                        <div style={{position: 'absolute', pointerEvents: 'none', display: 'none', transform: 'translateX(0px) translateY(0px) translateZ(0px)', height: '0px', width: '0px', overflow: 'visible'}}>
                            <div style={{position: 'absolute', pointerEvents: 'all', opacity: 0, transition: 'opacity 0.3s ease-in-out'}}></div>
                        </div>
                        <div style={{position: 'absolute', pointerEvents: 'none', display: 'none', transform: 'translateX(0px) translateY(0px) translateZ(0px)', height: '0px', width: '0px', overflow: 'visible'}}>
                            <div style={{position: 'absolute', pointerEvents: 'all', opacity: 0, transition: 'opacity 0.3s ease-in-out'}}></div>
                        </div>
                        <div style={{position: 'absolute', pointerEvents: 'none', display: 'none', transform: 'translateX(0px) translateY(0px) translateZ(0px)', height: '0px', width: '0px', overflow: 'visible'}}>
                            <div style={{position: 'absolute', pointerEvents: 'all', opacity: 0, transition: 'opacity 0.3s ease-in-out'}}>
                                <div className="hotspot" style={{display: 'block', transform: 'translateX(831.704px) translateY(259.782px) translateZ(0px)', position: 'absolute'}}>
                                    <div data-v-5c96c5d0="" className="vue-wrapper hotspot-wrapper" data-click-outside-id="21" style={{position: 'absolute', top: '0px', left: '0px'}}>
                                    <div data-v-8587d6ec="" data-v-5c96c5d0="" data-id="hotspot-edit" className="edit-link-hotspot__wrapper" data-click-outside-id="20" style={{'--vortex-diameter': '125px', '--bg-color': '#000', '--bg-color-0': 'rgba(0, 0, 0, 0)', '--bg-color-30': 'rgba(0, 0, 0, 0.3)', '--bg-color-60': 'rgba(0, 0, 0, 0.6)', '--bg-color-70': 'rgba(0, 0, 0, 0.7)', '--stroke-color-60': '#000000', '--size': '40px', '--scale': 1}}>
                                        <div data-v-8587d6ec="" className="edit-link-hotspot__list" style={{'--list-width': '115.078125px', display: 'none'}}>
                                            <div data-v-8587d6ec="" className="edit-link-hotspot__list__inner edit-link-hotspot__list__inner--preview" style={{display: 'none'}}>
                                                <div data-v-8587d6ec="" className="edit-link-hotspot__list__content"><span data-v-8587d6ec="" style={{overflow: 'hidden'}}><span style={{boxShadow: 'transparent 0px 0px'}}><span aria-label="Scene 2">
                                                Scene 2
                                                </span></span></span>
                                                </div>
                                            </div>
                                        </div>
                                        <div data-v-8587d6ec="" className="edit-link-hotspot" >
                                            <div data-v-8587d6ec="" className="edit-link-hotspot__inner edit-link-hotspot__inner--pulse edit-link-hotspot__inner--thumbnail edit-link-hotspot__inner--stroke" style={{"--thumbnail-img-url": "url(https://panoraven.s3.amazonaws.com/ravens/58386/588889/thumbnail-u3w1P80JYpEdKsfaKDJhDtRuNkeayyjV.jpg?t=1745916883)"}}>
                                                <div data-v-8587d6ec="" className="edit-link-hotspot__inner__icon">
                                                <div data-v-8587d6ec="" className="edit-link-hotspot__inner__icon__rotate" style={{transform: 'rotate(0rad)'}}>
                                                    <svg data-v-8587d6ec="" xmlns="http://www.w3.org/2000/svg" width="17" height="10" fill="none">
                                                        <path fill="currentColor" d="m7.827.825-7.16 7.16a.84.84 0 1 0 1.188 1.189L8.42 2.608l6.565 6.566a.84.84 0 0 0 1.189-1.189L9.015.825a.837.837 0 0 0-1.188 0z"></path>
                                                    </svg>
                                                </div>
                                                </div>
                                                <div data-v-8587d6ec="" className="edit-link-hotspot__inner__title" style={{display: 'none', '--title-width': '58.921875px'}}><span data-v-8587d6ec="" style={{overflow: 'hidden'}}><span style={{boxShadow: 'transparent 0px 0px'}}><span aria-label="Scene 2">
                                                Scene 2
                                                </span></span></span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                                <div className="hotspot" style={{display: 'block', transform: 'translateX(165.622px) translateY(352.163px) translateZ(0px)', position: 'absolute'}}>
                                    <div data-v-5c96c5d0="" className="vue-wrapper hotspot-wrapper" data-click-outside-id="25" style={{position: 'absolute', top: '0px', left: '0px'}}>
                                    <div data-v-8587d6ec="" data-v-5c96c5d0="" data-id="hotspot-edit" className="edit-link-hotspot__wrapper" data-click-outside-id="24" style={{'--vortex-diameter': '125px', '--bg-color': '#000', '--bg-color-0': 'rgba(0, 0, 0, 0)', '--bg-color-30': 'rgba(0, 0, 0, 0.3)', '--bg-color-60': 'rgba(0, 0, 0, 0.6)', '--bg-color-70': 'rgba(0, 0, 0, 0.7)', '--stroke-color-60': '#000000', '--size': '40px', '--scale': 1}}>
                                        <div data-v-8587d6ec="" className="edit-link-hotspot__list" style={{'--list-width': '191.03125px', display: 'none'}}>
                                            <div data-v-8587d6ec="" className="edit-link-hotspot__list__inner edit-link-hotspot__list__inner--preview" style={{display: 'none'}}>
                                                <div data-v-8587d6ec="" className="edit-link-hotspot__list__content"><span data-v-8587d6ec="" style={{overflow: 'hidden'}}><span style={{boxShadow: 'transparent 0px 0px'}}><span aria-label="Adobe Express - file">
                                                Adobe Express - file
                                                </span></span></span>
                                                </div>
                                            </div>
                                        </div>
                                        <div data-v-8587d6ec="" className="edit-link-hotspot" >
                                            <div data-v-8587d6ec="" className="edit-link-hotspot__inner edit-link-hotspot__inner--pulse edit-link-hotspot__inner--thumbnail edit-link-hotspot__inner--stroke" style={{"--thumbnail-img-url": "url(https://panoraven.s3.amazonaws.com/ravens/58386/588889/thumbnail-svqcSJt07s7FNi249SaPXiKtgEzCD8DZ.jpg?t=1745916693)"}}>
                                                <div data-v-8587d6ec="" className="edit-link-hotspot__inner__icon">
                                                <div data-v-8587d6ec="" className="edit-link-hotspot__inner__icon__rotate" style={{transform: 'rotate(0rad)', transition: 'color 0.3s ease-in-out'}}>
                                                    <svg data-v-8587d6ec="" xmlns="http://www.w3.org/2000/svg" width="17" height="10" fill="none">
                                                        <path fill="currentColor" d="m7.827.825-7.16 7.16a.84.84 0 1 0 1.188 1.189L8.42 2.608l6.565 6.566a.84.84 0 0 0 1.189-1.189L9.015.825a.837.837 0 0 0-1.188 0z"></path>
                                                    </svg>
                                                </div>
                                                </div>
                                                <div data-v-8587d6ec="" className="edit-link-hotspot__inner__title" style={{display: 'none', '--title-width': '106px'}}><span data-v-8587d6ec="" style={{overflow: 'hidden'}}><span style={{boxShadow: 'transparent 0px 0px'}}><span aria-label="Adobe Express - file">
                                                Adobe Express - file
                                                </span></span></span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div style={{position: 'absolute', pointerEvents: 'none', display: 'none', transform: 'translateX(0px) translateY(0px) translateZ(0px)', height: '0px', width: '0px', overflow: 'visible'}}>
                            <div style={{position: 'absolute', pointerEvents: 'all', opacity: 0, transition: 'opacity 0.3s ease-in-out'}}></div>
                        </div>

                    </div>
                </div>
                {/* <EmptyState/> */}
                {scenes.length > 1 && <Gallery/>}
                <FullscreenToggle/>
                {/* <CreateHotspotBtn/> */}
                <Logo/>
                <Title/>
                <Compass/>
                {/* <MapBtn/> */}
                <div style={{position: 'absolute', pointerEvents: 'none', display: 'block', transform: 'translateX(0px) translateY(0px) translateZ(0px)', height: '0px', width: '0px', overflow: 'visible'}}>
                    <div style={{position: 'absolute', pointerEvents: 'all', opacity: 1, transition: 'opacity 0.3s ease-in-out'}}>
                        <ContextMenu/>
                    </div>
                </div>
                <input type="file" name="files[]" multiple="multiple" style={{position: 'absolute', visibility: 'hidden', width: '0px', height: '0px'}}/> 
                <input type="file" name="files[]" style={{position: 'absolute', visibility: 'hidden', width: '0px', height: '0px'}}/>
            </div>
        </div>
        <div className="viewer__main__body__controls">
            <div className="viewer__control viewer__control--prev">
                <svg width="20" height="40" viewBox="0 0 20 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.23109 20.5763L18.5645 39.7431C18.8835 40.0735 19.4109 40.0882 19.7429 39.7692C20.075 39.4509 20.0864 38.9236 19.7689 38.5908L1.98728 20.0001L19.769 1.4094C20.0864 1.07659 20.075 0.549239 19.743 0.231032C19.5818 0.0764227 19.3735 -6.20436e-05 19.1668 -6.20616e-05C18.9471 -6.20809e-05 18.729 0.0861882 18.5646 0.257125L0.23109 19.424C-0.0765687 19.7462 -0.0765688 20.254 0.23109 20.5763Z" fill="inherit"></path>
                </svg>
            </div>
            <div className="viewer__control viewer__control--next">
                <svg width="20" height="40" viewBox="0 0 20 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19.769 19.4237L1.43551 0.256855C1.11652 -0.0735385 0.589175 -0.0882261 0.25714 0.23084C-0.0748941 0.549046 -0.0862999 1.07639 0.231125 1.40921L18.0128 19.9999L0.231046 38.5906C-0.0863786 38.9234 -0.0749716 39.4508 0.257063 39.769C0.418236 39.9236 0.62652 40.0001 0.83324 40.0001C1.05301 40.0001 1.27106 39.9138 1.43543 39.7429L19.769 20.576C20.0766 20.2538 20.0766 19.746 19.769 19.4237Z" fill="inherit"></path>
                </svg>
            </div>
        </div>
        </div>
        <div className="viewer__main__footer">
        </div>
    </div>
    </>
  )
}

export default Viewer