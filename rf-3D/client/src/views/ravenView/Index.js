import React, { useContext, useEffect, useState } from 'react'
import Gallery from '../raven/components/Gallery'
import FullscreenToggle from '../raven/components/FullscreenToggle'
import CreateHotspotBtn from '../raven/components/CreateHotspotBtn'
import Compass from '../raven/components/Compass'
import ContextMenu from '../raven/components/ContextMenu'
import mernDashApi from 'src/helpers/apiUtils'
import { useParams } from 'react-router-dom'
import { AppContext } from 'src/context/app/appContext'
import Title from './components/Title'
import Logo from './components/Logo'

function Index() {
    const {id} = useParams()
    const {setNotification,setScenes,changeTitle} = useContext(AppContext)
    const [isLocked, setIsLocked] = useState(false)
    const [enteredPassword, setEnteredPassword] = useState("")
    const [incorrectPassword, setIncorrectPassword] = useState("")
    const [isLoading, setIsLoading] = useState(true)
    const [loadedRavenData, setLoadedRavenData] = useState(null)

    async function loadRaven(currentId){
        setEnteredPassword("");
        setIncorrectPassword("");
        setLoadedRavenData(null);
        setIsLocked(false);
        setIsLoading(true);
        try {
            const { data } = await mernDashApi.get(`/api/raven/${currentId}?t=${Date.now()}`, {
                headers: {
                    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
                    Pragma: 'no-cache',
                    Expires: '0'
                }
            })
            if (data.isPasswordProtected) {
                setIsLocked(true);
            } else {
                setLoadedRavenData(data.raven);
                setIsLocked(false);
            }
        } catch (error) {
            console.log("Error",error)
            setNotification(true,error.message)
        } finally {
            setIsLoading(false);
        }
    }

    const handlePasswordSubmit = async () => {
        if (!enteredPassword.trim()) {
            setIncorrectPassword("Please enter a password.");
            return;
        }

        setIsLoading(true);
        setIncorrectPassword("");
        try {
            const { data } = await mernDashApi.get(`/api/raven/${id}?password=${encodeURIComponent(enteredPassword)}&t=${Date.now()}`, {
                headers: {
                    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
                    Pragma: 'no-cache',
                    Expires: '0'
                }
            })
            if (data.status === false) {
                setIncorrectPassword(data.message || "Incorrect password. Please try again.");
            } else {
                setLoadedRavenData(data.raven);
                setIsLocked(false);
                setEnteredPassword("");
            }
        } catch (error) {
            console.log("Error", error);
            setIncorrectPassword(error.response?.data?.message || "Incorrect password. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(()=>{
        loadRaven(id)
    },[id])

    useEffect(() => {
        if (!isLoading && !isLocked && loadedRavenData) {
            if (window.rfa) {
                window.rfa.loadViewer('panorama', loadedRavenData, 'viewer');
                setScenes(window.rfa.getScenes());
                changeTitle(loadedRavenData?.title || '');
            }
        }
    }, [isLoading, isLocked, loadedRavenData]);

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100 bg-dark text-white">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (isLocked) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100 bg-dark text-white p-3">
        <div className="card bg-secondary text-white p-4 w-100" style={{ maxWidth: '400px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <h4 className="text-center mb-3">Protected Shared Link</h4>
          <p className="text-center text-light mb-4 font-14">This collection is password-protected. Please enter the password to view the content.</p>
          <div className="mb-3">
            <input
              type="password"
              autoComplete="new-password"
              name="shared-raven-password"
              placeholder="Enter password"
              className="form-control mb-2"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handlePasswordSubmit()}
              style={{ borderRadius: '8px' }}
            />
            {incorrectPassword && (
              <div className="text-danger small mt-2 text-center">{incorrectPassword}</div>
            )}
          </div>
          <button className="btn btn-primary w-100 py-2" onClick={handlePasswordSubmit}>
            Unlock Content
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="embed-wrapper view-mode" style={{position:'fixed',top:0,right:0,left:0,bottom:0}}>
        <div className="viewer__main d-flex h-100">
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
                <Gallery isPublic={true} />
                <FullscreenToggle/>
                {/* <CreateHotspotBtn/> */}
                <Logo/>
                <Title/>
                <Compass/>
                {/* <MapBtn/> */}
                <div style={{position: 'absolute', pointerEvents: 'none', display: 'block', transform: 'translateX(0px) translateY(0px) translateZ(0px)', height: '0px', width: '0px', overflow: 'visible'}}>
                    <div style={{position: 'absolute', pointerEvents: 'all', opacity: 1, transition: 'opacity 0.3s ease-in-out'}}>
                        {/* <ContextMenu/> */}
                    </div>
                </div>
                <input type="file" name="files[]" multiple="multiple" style={{position: 'absolute', visibility: 'hidden', width: '0px', height: '0px'}}/> 
                <input type="file" name="files[]" style={{position: 'absolute', visibility: 'hidden', width: '0px', height: '0px'}}/>
            </div>
            </div>
        </div>
    </div>
  )
}

export default Index