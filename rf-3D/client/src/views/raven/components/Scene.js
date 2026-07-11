import React, { useContext, useEffect, useRef, useState } from 'react'
import { AppContext } from 'src/context/app/appContext'
import mernDashApi from 'src/helpers/apiUtils'

function Scene({scene}) {

    const {setScenes,changeIsDirty,state,setNotification} = useContext(AppContext)
    const {isDirty,selectedScene,id,title: ravenTitle} = state;
    const [openEdit,setOpenEdit] = useState(false)
    const [sureDelete,setSureDelete] = useState(false)
    const buttonRef = useRef(null)
    const titleRef = useRef(null)
    const sureBtnRef = useRef(null)
    const [title,setTitle] = useState('');

    const handleOpenEdit = function(){
        setOpenEdit(true)
    }

    const handleTitleChange = function(e){
        const val = e.currentTarget.value;
        setTitle(val);
        // update viewer and local state immediately
        try{
          window.rfa.changeSceneTitle(scene.id,val)
        }catch(err){
          console.warn('rfa changeSceneTitle error',err)
        }
        setScenes(window.rfa?.getScenes?.() || []);
        if(!isDirty) changeIsDirty(true)
    }

    const persistRaven = async (scenes, successMessage = 'Saved') => {
        if(!state?.id) return;
        try{
            const configs = window.rfa?.viewer?.getConfig?.() || {};
            const data = {
                title: ravenTitle || configs.default?.title || 'Untitled Raven',
                default: configs.default || {},
                scenes: scenes || window.rfa?.getScenes?.() || []
            }
            await mernDashApi.post('/api/raven/update/'+state.id, data)
            setNotification(false, successMessage)
            changeIsDirty(false)
        }catch(err){
            console.error('Persist raven error',err)
            setNotification(true, err?.response?.data?.message || err.message || 'Unable to save changes')
        }
    }

    const handleTitleBlur = function(){
        // persist updated scenes/title to DB when editing finishes
        persistRaven(window.rfa?.getScenes?.() || [])
    }

        const handleDeleteScene = async function(e,id){
                e.stopPropagation()
                if(!sureDelete){
                        setSureDelete(true);
                        return;
                }
                try{
                    window.rfa.viewer.removeScene(id);
                }catch(err){
                    console.warn('removeScene error',err)
                }
                const scenesAfter = window.rfa?.getScenes?.() || [];
                try{
                    window.rfa.updateDefaultScene();
                }catch(err){
                    console.warn('updateDefaultScene error',err)
                }
                setScenes(scenesAfter);
                changeIsDirty(true)
                // persist removal
                await persistRaven(scenesAfter, 'Deleted')
        }

    const handleSceneChange = function(){
        window.rfa.changeScene(scene.id)
    }

    useEffect(() => {
        
        function handleClickOutside(event) {
            if (buttonRef.current && titleRef.current && !buttonRef.current.contains(event.target) && !titleRef.current.contains(event.target)) {
                setOpenEdit(false);
            }
            if(sureBtnRef.current && !sureBtnRef.current.contains(event.target)){
                setSureDelete(false)
            }
        }
    
        if (openEdit || sureDelete) {
            document.addEventListener('click', handleClickOutside);
        }
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, [openEdit]);

    useEffect(()=>{
        setTitle(scene.title)
    },[])

  return (
    <div className="smooth-dnd-draggable-wrapper">
        <div data-id="gallery" className={"gallery__item__card " + (selectedScene === scene.id ? "gallery__item__card--current":"")} >
            <div className="gallery__item gallery__item--current">
                <div className="gallery__item__inner" onClick={handleSceneChange}>
                    <img 
                        data-id="https://panoraven.s3.amazonaws.com/ravens/58386/588889/thumbnail-svqcSJt07s7FNi249SaPXiKtgEzCD8DZ.jpg?t=1745916693" 
                        src="https://panoraven.s3.amazonaws.com/ravens/58386/588889/thumbnail-svqcSJt07s7FNi249SaPXiKtgEzCD8DZ.jpg?t=1745916693" 
                        alt="" 
                        className="vue-lazy gallery__item__inner__thumb--hidden loaded" 
                        data-ll-status="loaded" 
                        style={{display: 'none'}}/> 
                    <div className="gallery__item__inner__thumb gallery__item__inner__thumb--loaded" style={{backgroundImage: `url(${encodeURI(scene.panorama)})`}}></div>
                    {/* <img src={scene.panorama}/> */}
                </div>
                <div ref={sureBtnRef} className={`delete-scene__wrapper ${sureDelete ? ' delete-scene--pending':''}`}>
                    <div className="delete-scene" onClick={(e)=>handleDeleteScene(e,scene.id)} data-click-outside-id="10">
                        <div className="delete-scene__img"><i className="delete-scene__img__svg-icon"></i></div>
                        <div className="delete-scene__overlay" style={{width: sureDelete ? '78px' : '28px'}}><span>Sure?</span></div>
                    </div>
                </div>
                <div className="item-title__wrapper">
                    <div data-key="input" ref={buttonRef} class="item-title item-title--input v-enter-to" style={{flexGrow: 1, display: openEdit ? 'flex' : 'none'}}>
                        <div class="item-title__inner">
                            <input type="text" value={title} onChange={handleTitleChange} onBlur={handleTitleBlur} class="drag-disabled" style={{width: '169.875px'}}/>
                        </div>
                        <div class="item-title__btn" onClick={()=>setOpenEdit(false)}>
                            <svg width="14" height="13" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3696 1.15061C10.3181 1.08881 10.2419 1.05316 10.1615 1.05305H9.24487C9.11927 0.748838 8.82268 0.550122 8.49349 0.549805H4.67408C4.3449 0.550122 4.0483 0.748838 3.9227 1.05316H2.51688C1.76921 1.054 1.16332 1.65989 1.16248 2.40756V11.1954C1.16332 11.9431 1.76921 12.549 2.51688 12.5498H11.4633C12.211 12.549 12.8169 11.9431 12.8177 11.1954V4.18574C12.8177 4.12236 12.7955 4.06109 12.755 4.01242L10.3696 1.15061ZM4.4032 1.36245C4.40341 1.21293 4.52457 1.09178 4.67408 1.09157H8.49349C8.64301 1.09178 8.76427 1.21293 8.76437 1.36245V4.06977H4.4032V1.36245ZM10.1188 12.008H3.86144V8.64987H10.1188V12.008ZM12.2761 11.1954C12.2756 11.644 11.912 12.0075 11.4634 12.008H10.6605V8.37899C10.6605 8.22937 10.5393 8.10811 10.3897 8.10811H3.59056C3.44094 8.10811 3.31968 8.22937 3.31968 8.37899V12.008H2.51677C2.06823 12.0075 1.70466 11.6439 1.70413 11.1954V2.40756C1.70466 1.95902 2.06823 1.59545 2.51677 1.59492H3.86144V4.34065C3.86144 4.49027 3.9827 4.61153 4.13232 4.61153H9.03525C9.18487 4.61153 9.30613 4.49027 9.30613 4.34065V1.59492H10.0348L12.2762 4.28383V11.1954H12.2761Z" fill="white" stroke="white" stroke-width="0.5"></path></svg>
                        </div>
                    </div>
                    <div data-key="title" style={{display: openEdit ? 'none' : 'flex'}} ref={titleRef} className="item-title item-title--title" onClick={()=>handleOpenEdit()}>
                        <div className="item-title__inner item-title__text text-truncate"><span className="text-truncate">{scene.title}</span></div>
                    </div>
                    <div className="title__txt">{scene.title}</div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Scene