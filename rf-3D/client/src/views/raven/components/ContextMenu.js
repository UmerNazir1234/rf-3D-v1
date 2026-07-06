import React, { useContext } from 'react'
import { AppContext } from 'src/context/app/appContext'

function ContextMenu() {
    const {setNotification} = useContext(AppContext)

    const handleAddInfoHotspot = function(){
        window.rfa.addInfoHotspot()
    }

    const handleAddLinkHotspot = function(){
        const scenes = window.rfa.getScenes();
        console.log("Scenes",scenes)
        if(scenes.length === 1){
            setNotification(true,'Add more scenes to link!')
            return;
        }
        window.rfa.addLinkHotspot()
    }

  return (
    <div className="hotspot" id='context-menu' style={{display: 'none', position: 'absolute'}}>
        <div data-v-5c96c5d0="" className="vue-wrapper hotspot-wrapper" data-click-outside-id="53" style={{position: 'absolute', top: '0px', left: '0px'}}>
            <div data-v-5c96c5d0="" className="menu-hotspot__wrapper" data-click-outside-id="52" hotspot="[object Object]" current-scene-id="1262960">
                <div className="menu-hotspot">
                    <div className="menu-hotspot__inner"></div>
                </div>
                <div className="menu-hotspot__list" style={{'--list-width': '129.640625px'}}>
                    <div className="menu-hotspot__list__item__inner">
                        <div className="menu-hotspot__list__item__content">
                            <div className="menu-hotspot__list__item" onClick={handleAddLinkHotspot}>
                                <div className="menu-hotspot__list__item__icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" fill="none">
                                        <g>
                                        <path fill="#fff" d="M7.612.5a1.71 1.71 0 00-2.415 0L3.989 1.706a.263.263 0 10.372.371L5.568.871c.223-.222.52-.345.836-.345a1.174 1.174 0 011.181 1.181c0 .317-.122.614-.345.836l-1.579 1.58c-.46.46-1.21.46-1.672 0a.263.263 0 10-.372.371c.333.333.77.5 1.208.5.438 0 .875-.167 1.208-.5l1.58-1.58c.32-.32.498-.75.498-1.207 0-.457-.177-.886-.499-1.208z"></path>
                                        <path fill="#fff" d="M4.454 5.33L3.432 6.352c-.223.222-.52.344-.836.344-.317 0-.614-.122-.837-.344a1.184 1.184 0 010-1.672l1.487-1.487c.222-.222.519-.344.836-.344.317 0 .614.122.836.344a.263.263 0 10.372-.371 1.71 1.71 0 00-2.416 0L1.388 4.308c-.322.322-.499.75-.499 1.208 0 .457.177.886.499 1.207.321.322.75.499 1.207.499.458 0 .887-.177 1.208-.499l1.022-1.021a.263.263 0 00-.371-.372z"></path>
                                        </g>
                                    </svg>
                                </div>
                                <p className="menu-hotspot__list__item__text">
                                    Create a Hotspot
                                </p>
                            </div>
                            <div className="menu-hotspot__list__item" onClick={handleAddInfoHotspot}>
                                <div className="menu-hotspot__list__item__icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="2" height="7" fill="none">
                                        <g>
                                        <path stroke="#fff" strokeLinecap="round" strokeLinejoin="round" d="M.5 6V3"></path>
                                        <path stroke="#fff" strokeLinecap="round" strokeLinejoin="round" d="M.5 1h.008"></path>
                                        </g>
                                    </svg>
                                </div>
                                <p className="menu-hotspot__list__item__text">
                                    Create an Infospot
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ContextMenu