import React, { useContext, useEffect, useRef, useState } from 'react'
import { AppContext } from 'src/context/app/appContext'

function Title() {
  const titleRef = useRef(null)
  const inputRef = useRef(null)
  const {changeTitle,state,changeIsDirty} = useContext(AppContext)
  const {title,isDirty} = state;
  const [isEditing,setIsEditing] = useState(false)

  function handleTitleChange(e){
    changeTitle(e.target.value)
    if(!isDirty) changeIsDirty(true)
  }

  function handleTitleClick(e){
    e.stopPropagation();
    setIsEditing(true)
    if(inputRef.current) inputRef.current.focus()
  }

  function handleKeyDown(e){
    if(e.key === 'Enter'){
        setIsEditing(false)
    }
  }

    useEffect(() => {
        function handleClickOutside(event) {
            if (titleRef.current && !titleRef.current.contains(event.target)) {
                setIsEditing(false);
            }
        }
    
        if (isEditing) {
            document.addEventListener('click', handleClickOutside);
        }
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, [isEditing]);

  return (
    <div className='raven-title'>
        <div className="item-title__wrapper force-title-visibility">
            {isEditing ? (<div class="item-title item-title--input" ref={titleRef} data-click-outside-id="2">
                <div data-key="input" class="item-title__inner v-enter-to">
                    <input type="text" style={{width: '124.422px'}} ref={inputRef} value={title} onKeyDown={handleKeyDown} onChange={handleTitleChange}/>
                </div>
                <div class="item-title__btn" onClick={()=>setIsEditing(false)}>
                    <svg width="14" height="13" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.3696 1.15061C10.3181 1.08881 10.2419 1.05316 10.1615 1.05305H9.24487C9.11927 0.748838 8.82268 0.550122 8.49349 0.549805H4.67408C4.3449 0.550122 4.0483 0.748838 3.9227 1.05316H2.51688C1.76921 1.054 1.16332 1.65989 1.16248 2.40756V11.1954C1.16332 11.9431 1.76921 12.549 2.51688 12.5498H11.4633C12.211 12.549 12.8169 11.9431 12.8177 11.1954V4.18574C12.8177 4.12236 12.7955 4.06109 12.755 4.01242L10.3696 1.15061ZM4.4032 1.36245C4.40341 1.21293 4.52457 1.09178 4.67408 1.09157H8.49349C8.64301 1.09178 8.76427 1.21293 8.76437 1.36245V4.06977H4.4032V1.36245ZM10.1188 12.008H3.86144V8.64987H10.1188V12.008ZM12.2761 11.1954C12.2756 11.644 11.912 12.0075 11.4634 12.008H10.6605V8.37899C10.6605 8.22937 10.5393 8.10811 10.3897 8.10811H3.59056C3.44094 8.10811 3.31968 8.22937 3.31968 8.37899V12.008H2.51677C2.06823 12.0075 1.70466 11.6439 1.70413 11.1954V2.40756C1.70466 1.95902 2.06823 1.59545 2.51677 1.59492H3.86144V4.34065C3.86144 4.49027 3.9827 4.61153 4.13232 4.61153H9.03525C9.18487 4.61153 9.30613 4.49027 9.30613 4.34065V1.59492H10.0348L12.2762 4.28383V11.1954H12.2761Z" fill="white" stroke="white" stroke-width="0.5"></path>
                    </svg>
                </div>
            </div>) :
            (<div className="item-title" data-click-outside-id="43" onClick={handleTitleClick}>
                <div data-key="title" className="item-title__inner text-truncate"><span className="text-truncate">{title}</span></div>
                <div className="item-title__btn">
                    <div className="item-title__btn__edit-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" width="50" height="50" preserveAspectRatio="xMidYMid meet" style={{width: '100%', height: '100%', transform: 'translate3d(0px, 0px, 0px)'}}>
                            <defs>
                            <clipPath id="__lottie_element_409">
                                <rect width="50" height="50" x="0" y="0"></rect>
                            </clipPath>
                            </defs>
                            <g clipPath="url(#__lottie_element_409)">
                            <g transform="matrix(1,0,0,1,0,0)" opacity="1" style={{display: 'block'}}>
                                <g opacity="1" transform="matrix(1,0,0,1,42.75,7.150000095367432)">
                                    <path strokeLinecap="butt" strokeLinejoin="round" fillOpacity="0" stroke="rgb(255,255,255)" strokeOpacity="1" strokeWidth="2.7" d=" M0.37794196605682373,4.021329402923584 C0.37794196605682373,4.021329402923584 1.8779419660568237,2.521329402923584 1.8779419660568237,2.521329402923584 C3.07794189453125,1.3213293552398682 3.07794189453125,-0.6786705851554871 1.8779419660568237,-1.878670573234558 C0.6789419651031494,-3.0786705017089844 -1.3210580348968506,-3.0786705017089844 -2.5210580825805664,-1.878670573234558 C-2.5210580825805664,-1.878670573234558 -4.021058082580566,-0.3786706030368805 -4.021058082580566,-0.3786706030368805"></path>
                                </g>
                                <g opacity="1" transform="matrix(1,0,0,1,24.100000381469727,25.899999618530273)">
                                    <path strokeLinecap="round" strokeLinejoin="round" fillOpacity="0" stroke="rgb(255,255,255)" strokeOpacity="1" strokeWidth="2.7" d=" M19.627941131591797,-14.128670692443848 C19.627941131591797,-14.128670692443848 -10.691685676574707,16.19168472290039 -10.691685676574707,16.19168472290039 C-10.691685676574707,16.19168472290039 -19.49168586730957,19.49168586730957 -19.49168586730957,19.49168586730957 C-19.49168586730957,19.49168586730957 -16.19168472290039,10.691685676574707 -16.19168472290039,10.691685676574707 C-16.19168472290039,10.691685676574707 14.127942085266113,-19.62866973876953 14.127942085266113,-19.62866973876953 C14.127942085266113,-19.62866973876953 19.627941131591797,-14.128670692443848 19.627941131591797,-14.128670692443848z"></path>
                                </g>
                                <g opacity="1" transform="matrix(1,0,0,1,23.700000762939453,26.299999237060547)">
                                    <path strokeLinecap="round" strokeLinejoin="round" fillOpacity="0" stroke="rgb(255,255,255)" strokeOpacity="1" strokeWidth="2.7" d=" M10.427942276000977,-15.827775001525879 C10.427942276000977,-15.827775001525879 15.82794189453125,-10.428670883178711 15.82794189453125,-10.428670883178711 M-15.691685676574707,10.491789817810059 C-15.691685676574707,10.491789817810059 -14.09168529510498,12.09268569946289 -14.09168529510498,12.09268569946289 C-14.09168529510498,12.09268569946289 -12.09168529510498,12.09268569946289 -12.09168529510498,12.09268569946289 C-12.09168529510498,12.09268569946289 -12.09168529510498,14.09268569946289 -12.09168529510498,14.09268569946289 C-12.09168529510498,14.09268569946289 -10.491684913635254,15.690789222717285 -10.491684913635254,15.690789222717285"></path>
                                </g>
                                <g opacity="1" transform="matrix(1,0,0,1,6.25,43.75)">
                                    <path fill="rgb(255,255,255)" fillOpacity="1" d=" M-0.34168529510498047,-2.3583147525787354 C-0.34168529510498047,-2.3583147525787354 2.3583147525787354,0.34168529510498047 2.3583147525787354,0.34168529510498047 C2.3583147525787354,0.34168529510498047 -1.1416852474212646,1.1416852474212646 -1.1416852474212646,1.1416852474212646 C-1.1416852474212646,1.1416852474212646 -0.34168529510498047,-2.3583147525787354 -0.34168529510498047,-2.3583147525787354z"></path>
                                </g>
                            </g>
                            <g transform="matrix(-0.7071067690849304,-0.7071067690849304,0.7071067690849304,-0.7071067690849304,25,60.35533905029297)" opacity="1" style={{display: 'block'}}>
                                <g opacity="1" transform="matrix(1,0,0,1,25,25)">
                                    <path strokeLinecap="round" strokeLinejoin="round" fillOpacity="0" stroke="rgb(255,255,255)" strokeOpacity="1" strokeWidth="2.7" d="M0 0"></path>
                                </g>
                            </g>
                            </g>
                        </svg>
                    </div>
                </div>
            </div>)}
        </div>
    </div>
  )
}

export default Title