import React, { useContext, useEffect, useState } from 'react'
import RangeSlider from './sliders/RangeSlider'
import { AppContext } from 'src/context/app/appContext';

function InitialView() {
    const { changeShowInitialView, state, changeIsDirty } = useContext(AppContext);
    const {initialView,isDirty} = state;
    const [northValue,setNorthValue] = useState(0);
    const [pitchValue,setPitchValue] = useState(0);

    const handleNorthChange = function(val){
        if(window?.rfa?.setViewerYaw) window.rfa.setSceneYaw(val)
        setNorthValue(val)
        if(!isDirty) changeIsDirty(true)
    }

    const handlePitchChnage = function(val){
        if(window?.rfa?.setViewerPitch) window.rfa.setScenePitch(val)
        setPitchValue(val)
        if(!isDirty) changeIsDirty(true)
    }

    useEffect(()=>{
        setNorthValue(initialView.north)
        setPitchValue(initialView.pitch)
    },[])

  return (
    <div data-v-223df8ef="" class="viewer__gallery__body simplebar-custom">
    <div data-v-f55f84a6="" data-v-223df8ef="" class="back-button__wrapper">
        <div data-v-f55f84a6="" class="back-button" onClick={()=>changeShowInitialView(false)}>
            <div data-v-f55f84a6="" class="back-button__icon">
              
                <svg data-v-f55f84a6="" xmlns="http://www.w3.org/2000/svg" width="16" height="12" fill="none" viewBox="0 0 16 12">
                    <path data-v-f55f84a6="" fill="#fff" d="M.374 5.49a.75.75 0 0 0 0 1.06l4.773 4.773a.75.75 0 0 0 1.06-1.06L1.966 6.02l4.243-4.243A.75.75 0 0 0 5.147.717L.374 5.488Zm14.991-.22H.905v1.5h14.46v-1.5Z"></path>
                </svg>
            </div>
        </div>
    </div>
    <div data-v-223df8ef="" class="h-100" data-simplebar="init">
        <div class="simplebar-wrapper" style={{margin: '0px'}}>
            <div class="simplebar-height-auto-observer-wrapper">
            <div class="simplebar-height-auto-observer"></div>
            </div>
            <div class="simplebar-mask">
            <div class="simplebar-offset" style={{right: '0px', bottom: '0px'}}>
                <div class="simplebar-content-wrapper" style={{height: '100%', overflow: 'hidden scroll'}}>
                    <div class="simplebar-content" style={{padding: '0px'}}>
                        <div data-v-223df8ef="" class="viewer__gallery__body__inner">
                        <div data-v-223df8ef="" class="viewer__gallery__body__inner__header__wrapper">
                            <div data-v-223df8ef="" class="viewer__gallery__body__inner__header">
                                <img data-v-223df8ef="" src="https://panoraven.com/assets/2.0/app/img/dashboard/viewer-aside-initial-view-icon.svg" class="viewer__gallery__body__inner__header__icon"/> 
                                <p data-v-223df8ef="" class="viewer__gallery__body__inner__header__title">
                                    Set initial view
                                </p>
                            </div>
                            <hr data-v-223df8ef="" class="viewer__gallery__body__inner__divider"/>
                        </div>
                        <div data-v-223df8ef="">
                            <div data-v-00d4bba1="">
                                <RangeSlider  label={'North'} min={-180} max={180} value={northValue} onChange={handleNorthChange}/>
                                <RangeSlider label={'Pitch'} min={-90} max={90} value={pitchValue} onChange={handlePitchChnage}/>
                            </div>
                            <div data-v-6f1f9eaf="" data-v-00d4bba1="" class="nav-dots initial-view-settings__dots-img__wrapper">
                                <img data-v-6f1f9eaf="" data-id="/assets/2.0/app/img//dashboard/loader-dots.svg" src="/assets/2.0/app/img//dashboard/loader-dots.svg" alt="" class="vue-lazy nav-dots__img loaded" data-ll-status="loaded"/>
                            </div>
                            <div data-v-00d4bba1="" class="position-relative">
                                <div data-v-00d4bba1="" class="initial-view-settings__tips-container">
                                </div>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            <div class="simplebar-placeholder" style={{width: 'auto', height: '436px'}}></div>
        </div>
        <div class="simplebar-track simplebar-horizontal" style={{visibility: 'hidden'}}>
            <div class="simplebar-scrollbar simplebar-visible" style={{width: '0px', display: 'none'}}></div>
        </div>
        <div class="simplebar-track simplebar-vertical" style={{visibility: 'visible'}}>
            <div class="simplebar-scrollbar simplebar-visible" style={{height: '0px', display: 'none'}}></div>
        </div>
    </div>
</div>
  )
}

export default InitialView