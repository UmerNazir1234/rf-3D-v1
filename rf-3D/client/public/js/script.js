window.rfa = {};

let currentMode = null; //Editor or Viewer
let isDragging = false;
let rightClickCoords = null;
let draggingItem = null; //dragging item object
let pannellumConfig = {
    title: '',
    default: {},
    scenes: []
};
let lastScene = '';

const svgIcons = {
    icon1: `<svg data-v-366740aa="" xmlns="http://www.w3.org/2000/svg" width="3" height="16" fill="none"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1.028 15V5.459M1.027 1H1"></path></svg>`,
    icon2: `<svg data-v-366740aa="" xmlns="http://www.w3.org/2000/svg" width="12" height="13" fill="none" viewBox="0 0 12 13" data-v-36554cd0=""><path data-v-366740aa="" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".85" d="M5.97 8.955a2.182 2.182 0 1 0 0-4.364 2.182 2.182 0 0 0 0 4.364Z"></path><path data-v-366740aa="" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".85" d="M9.126 4.623c.11.156.206.322.287.495l1.177.655c.147.658.149 1.341.005 2l-1.182.655a3.347 3.347 0 0 1-.287.496l.023 1.35a4.728 4.728 0 0 1-1.732 1.005l-1.16-.696a3.9 3.9 0 0 1-.572 0l-1.155.691a4.664 4.664 0 0 1-1.737-1l.023-1.346a3.642 3.642 0 0 1-.287-.5l-1.177-.655a4.638 4.638 0 0 1-.005-2l1.182-.655c.081-.173.177-.339.287-.495l-.023-1.35a4.728 4.728 0 0 1 1.732-1.005l1.16.695a4.2 4.2 0 0 1 .572 0l1.155-.69a4.665 4.665 0 0 1 1.737 1l-.023 1.35Z"></path></svg>`,
    icon3: `<svg data-v-366740aa="" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 7 7" data-v-36554cd0=""><path data-v-366740aa="" fill="currentColor" d="M6.406.315c-.42-.42-1.1-.42-1.519 0L.63 4.572a.239.239 0 00-.061.105l-.56 2.02a.239.239 0 00.293.294l2.022-.56a.239.239 0 00.105-.06l4.257-4.258a1.075 1.075 0 000-1.518l-.28-.28zM1.15 4.727l3.484-3.485 1.124 1.124L2.273 5.85 1.15 4.727zm-.225.45l.898.898-1.242.344.344-1.242zM6.35 1.776l-.254.253L4.972.905l.253-.253a.597.597 0 01.843 0l.28.28a.597.597 0 010 .844z"></path></svg>`,
    icon4: `<svg data-v-366740aa="" xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10" data-v-36554cd0=""><g data-v-366740aa="" class="icon"><path data-v-366740aa="" fill="currentColor" d="M9.31.691a2.368 2.368 0 00-3.345 0L4.293 2.363a.364.364 0 10.514.515L6.48 1.206A1.626 1.626 0 017.637.729a1.625 1.625 0 011.635 1.635c0 .438-.17.85-.477 1.157L6.608 5.708a1.64 1.64 0 01-2.315 0 .364.364 0 10-.515.515 2.358 2.358 0 001.672.691c.606 0 1.212-.23 1.672-.691L9.31 4.036c.446-.445.69-1.04.69-1.672 0-.634-.244-1.228-.69-1.673z" class="Vector"></path><path data-v-366740aa="" fill="currentColor" d="M4.935 7.38L3.52 8.795a1.626 1.626 0 01-1.157.477c-.44 0-.85-.17-1.158-.477a1.639 1.639 0 010-2.315L3.263 4.42a1.626 1.626 0 011.158-.477c.439 0 .85.17 1.157.477a.364.364 0 00.515-.514 2.368 2.368 0 00-3.345 0L.69 5.965A2.348 2.348 0 000 7.637C0 8.27.245 8.864.69 9.31c.445.446 1.04.69 1.672.69.634 0 1.228-.244 1.673-.69L5.45 7.894a.364.364 0 00-.515-.514z" class="Vector_2"></path></g></svg>`,
    icon5: `<svg data-v-366740aa="" data-v-36554cd0="" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 9 10"><g data-v-366740aa="" data-v-36554cd0=""><path data-v-366740aa="" data-v-36554cd0="" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".75" d="M1 2.6h7.2"></path><path data-v-366740aa="" data-v-36554cd0="" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".6" d="M3 2.6v-.8a.8.8 0 01.8-.8h1.6a.8.8 0 01.8.8v.8m1.2 0v5.6a.8.8 0 01-.8.8h-4a.8.8 0 01-.8-.8V2.6h5.6z"></path><path data-v-366740aa="" data-v-36554cd0="" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".6" d="M3.8 4.6V7"></path><path data-v-366740aa="" data-v-36554cd0="" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".6" d="M5.4 4.6V7"></path></g></svg>`,
    icon6: `<svg data-v-366740aa="" xmlns="http://www.w3.org/2000/svg" width="11" height="11" fill="none" viewBox="0 0 11 11"><g data-v-366740aa=""><path data-v-366740aa="" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".977" d="M8.5 5.843v2.932a.977.977 0 0 1-.977.977H2.148a.977.977 0 0 1-.977-.977V3.399a.977.977 0 0 1 .977-.977H5.08M7.035.955h2.932v2.932M4.591 6.33 9.967.955"></path></g></svg>`,
    link: `<svg data-v-8587d6ec="" xmlns="http://www.w3.org/2000/svg" width="17" height="10" fill="none"><path fill="currentColor" d="m7.827.825-7.16 7.16a.84.84 0 1 0 1.188 1.189L8.42 2.608l6.565 6.566a.84.84 0 0 0 1.189-1.189L9.015.825a.837.837 0 0 0-1.188 0z"></path></svg>`,
    rotate: `<svg data-v-8587d6ec="" data-v-36554cd0="" xmlns="http://www.w3.org/2000/svg" width="9" height="9" fill="none" viewBox="0 0 9 9"><g data-v-8587d6ec="" data-v-36554cd0="" clip-path="url(#clip0)" class="rotate-cw"><path data-v-8587d6ec="" data-v-36554cd0="" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".75" d="M8.625 1.5v2.25h-2.25" class="Vector"></path> <path data-v-8587d6ec="" data-v-36554cd0="" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".75" d="M7.684 5.625a3.375 3.375 0 11-.795-3.51L8.626 3.75" class="Vector_2"></path></g> <defs data-v-8587d6ec="" data-v-36554cd0=""><clipPath data-v-8587d6ec="" data-v-36554cd0="" id="clip0" class="clip0"><path data-v-8587d6ec="" data-v-36554cd0="" fill="currentColor" d="M0 0h9v9H0z"></path></clipPath></defs></svg>`
};

const iconDiv = (svg) => createElement('div', {
    class: 'hotspot-link-edit-btn__img'
}, [createSVGFromString(svg)]);

const createElement = (tag, attrs = {}, children = []) => {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (key === 'style') {
        el.style.cssText = value;
      }
      else if(key.startsWith('on') && typeof value === 'function') {
        // Convert 'onClick' to 'click', 'onMouseOver' to 'mouseover', etc.
        const eventName = key.slice(2).toLowerCase();
        el.addEventListener(eventName, value)
      }else {
        el.setAttribute(key, value);
      }
    }
    children.forEach(child => {
      if (typeof child === 'string') {
        el.innerHTML += child;
      } else {
        el.appendChild(child);
      }
    });
    return el;
  };

    // SVG icon helper
    const createSVGFromString = (svgString) => {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = svgString.trim();
        return wrapper.firstChild;
    };

    function handleOnSelectClick(e){
        e.stopPropagation()
        if(currentMode === 'viewer') return;
        const hotspotEl = e.target.closest('[data-h-id]');
        if(hotspotEl) hotspotEl.classList.add('is-editing');
    }

    function handleOnTextClick(e){
        if(currentMode === 'viewer') return;
        const hotspotEl = e.target.closest('[data-h-id]');
        if(hotspotEl) hotspotEl.classList.add('is-editing');
        // Autoresize Textarea
        const textArea = hotspotEl.querySelector('textarea');
        if(!textArea) return;
        textArea.style.height = 'auto';
        textArea.style.height = Math.min(textArea.scrollHeight, 68)+'px';
        textArea.focus()
        // Add class to the edit icon
        const editIcon = hotspotEl.querySelector('.edit-info-hotspot__btn--edit .hotspot-link-edit-btn');
        if(editIcon) editIcon.classList.add('hotspot-link-edit-btn--active')
    }

    function handleOnEditClick(e){
        const hotspotEl = e.target.closest('[data-h-id]');
        if(hotspotEl) hotspotEl.classList.add('is-editing');
        // Autoresize Textarea
        const textArea = hotspotEl.querySelector('textarea');
        if(!textArea) return;
        textArea.style.height = 'auto';
        textArea.style.height = Math.min(textArea.scrollHeight, 68)+'px';
        textArea.focus()
        // Add class to the edit icon
        const editIcon = hotspotEl.querySelector('.edit-info-hotspot__btn--edit .hotspot-link-edit-btn');
        if(editIcon) editIcon.classList.add('hotspot-link-edit-btn--active')
    }

    function onTextChange(e){
        // updateHotspotInfoText
        const hotspotEl = e.target.closest('[data-h-id]');
        const id = hotspotEl.dataset.hId;
        updateHotspotInfoText(id,e.target.value);
    }

    function handleOnSceneChange(e){
        const hotspotEl = e.target.closest('[data-h-id]');
        const id = hotspotEl.dataset.hId;
        updateHotspotLinkScene(id,e.target.value);
    }

    function onRemoveHotspot(e){
        e.stopPropagation()
        const hotspotEl = e.target.closest('[data-h-id]');
        console.log("Hotspot Elem",hotspotEl)
        const id = hotspotEl.dataset.hId;
        removeHotSpot(id)
    }

    function onTextareaKeypress(e){
        e.stopPropagation()
        const hotspotEl = e.target.closest('[data-h-id]');
        if(!hotspotEl) return;
        const id = hotspotEl.dataset.hId;
        updateHotspotInfoText(id,e.target.value);
        hotspotEl.querySelector('.edit-info-hotspot__list__content span').innerHTML = e.target.value;
        if(e.key === 'Enter'){
            if(hotspotEl) hotspotEl.classList.remove('is-editing');
            const editIcon = hotspotEl.querySelector('.edit-info-hotspot__btn--edit .hotspot-link-edit-btn');
            if(editIcon) editIcon.classList.remove('hotspot-link-edit-btn--active')
        }
    }

    function onTextareaMouseDown(e){
        e.stopPropagation()
    }

    function onTextareaInput(e){
        e.target.style.height = 'auto';
        e.target.style.height = Math.min(e.target.scrollHeight, 68)+'px';
    }

    function onRotateIcon(e){
        e.stopPropagation();
        const hotspotEl = e.target.closest('[data-h-id]');
        const id = hotspotEl.dataset.hId;
        const rotatedElem = hotspotEl.querySelector('.edit-link-hotspot__inner__icon__rotate');
        if(!rotatedElem) return;
        const rotated = rotatedElem?.dataset?.rotated;
        const newRotated = Number(rotated) + 0.392699;
        rotatedElem.style.transform = `rotate(${newRotated}rad)`;
        rotatedElem.dataset.rotated = newRotated
        updateHotspotLinkRotate(id,newRotated)
    }

    const textarea = function(text){
        const elem = createElement('textarea', {
            'name': 'text',
            'value': text,
            'rows': '1',
            'placeholder': 'Enter your text here...',
            'data-enable-grammarly': 'false',
            'style': 'overflow-x: hidden; overflow-wrap: break-word; height: 18px;',
            'onChange': onTextChange,
            'onKeydown':onTextareaKeypress,
            'onKeyup': onTextareaKeypress, 
            'onKeypress': onTextareaKeypress,
            'onMousedown': onTextareaMouseDown,
            'onInput': onTextareaInput
        },[text])

        setTimeout(() => {
            elem.style.height = 'auto';
            elem.style.height = Math.min(elem.scrollHeight, 68) + 'px';
        },[]);

        return elem;
    };

    const select = function(options = [], selectedValue = '') {
        const selectElem = createElement('select', {
            name: 'dropdown',
            style: 'height: 32px; padding: 4px;',
            onChange: handleOnSceneChange,
            onClick: handleOnSelectClick,
            onMousedown: (e)=>e.stopPropagation(),
            onmouseup: (e) => e.stopPropagation()
        }, 
        options.map(opt => 
            createElement('option', {
                value: opt.value,
                selected: opt.value === selectedValue
            }, [opt.label])
        ));
        selectElem.value = selectedValue;
    
        return selectElem;
    };

    const infoText = function(text){
        return createElement('span',{
            'data-id':'edit-info-hotspot',
            'style': 'flex-grow: 1;',
            'cursor': 'text',
            'onClick': handleOnTextClick
        },[text])
    }

    const urlBtn = createElement('a',{
        'href':'',
        "target":"_blank",
        "rel":"nofollow",
        "class":"edit-info-hotspot__list__content__url-btn",
        "style":"display: none;"
    },[iconDiv(svgIcons['icon6'])])

    const buttonWrapper = (btnClass, svgKey,clickEvent, active = false) => createElement('div', {
        class: `hotspot-link-edit-btn__wrapper edit-info-hotspot__btn ${btnClass}`
        }, [
        createElement('div', {
            class: `hotspot-link-edit-btn${active ? ' hotspot-link-edit-btn--active' : ''}`,
            onClick: clickEvent
        }, [iconDiv(svgIcons[svgKey])])
    ]);

  //Close tooltips for all other hotspots except active one
  function closeAllTooltips(hotSpotDiv){
    const hotspots = document.querySelectorAll('.pnlm-hotspot');

    hotspots.forEach(hotspot => {
        if (hotspot.getAttribute('data-h-id') !== hotSpotDiv.dataset.hId) {
            closeTooltip(hotspot)
        }
    });
  }

  function closeTooltip(hotSpotDiv){
    if(!hotSpotDiv.classList.contains('is-opened')) return;
    const list = hotSpotDiv.querySelector('.edit-info-hotspot__list');
    const content = hotSpotDiv.querySelector('.edit-info-hotspot__list__content');
    if(!list || !content) return;
    list.style.setProperty('--list-height', list.offsetHeight + 'px');
    list.style.setProperty('--list-width', list.offsetWidth + 'px');
    list.classList.add('grow-leave-active');
    content.classList.add('fade-in-out-leave-to');
    setTimeout(()=>{
        list.classList.remove('grow-leave-active');
        content.classList.remove('fade-in-out-leave-to');
        hotSpotDiv.classList.remove('is-opened');
    },700)
  }

  function openTooltip(hotSpotDiv){
    if(hotSpotDiv.classList.contains('is-opened')) return;
    hotSpotDiv.classList.add('is-opened');
    const list = hotSpotDiv.querySelector('.edit-info-hotspot__list');
    const content = hotSpotDiv.querySelector('.edit-info-hotspot__list__content');
    if(!list || !content) return;
    list.classList.add('grow-enter-active');
    content.classList.add('fade-in-out-enter');
    setTimeout(()=>{
        list.classList.remove('grow-enter-active');
        content.classList.remove('fade-in-out-enter');
    },700)
  }

  function createCustomTooltip(hotSpotDiv, args) {
    const type = args.type;
    const newId = args.id || `hotspot-${Date.now()}`;
    hotSpotDiv.dataset.hId = newId;

    let hoverOutTimeout = null;

    if(currentMode === 'editor') hotSpotDiv.addEventListener('mousedown', () => {
        isDragging = true
    });
    hotSpotDiv.addEventListener('mouseenter',()=>{
        if(!isDragging) openTooltip(hotSpotDiv)
        if(hoverOutTimeout) clearTimeout(hoverOutTimeout);
        closeAllTooltips(hotSpotDiv)
    });
    hotSpotDiv.addEventListener('mouseleave',()=>{
        if(hoverOutTimeout) clearTimeout(hoverOutTimeout)
        hoverOutTimeout = setTimeout(()=>{
            if(!hotSpotDiv.classList.contains('is-editing')){
                closeTooltip(hotSpotDiv)
            }
        },[3000])
    });

    const scenes = window.rfa.getScenes().map((item)=>{return{value:item.id,label:item.title}})

    hotSpotDiv.classList.add("hotspot");
    hotSpotDiv.style.display = 'block';
    hotSpotDiv.style.position = 'absolute';

    const hotspot = createElement('div', {
        class: 'hotspot',
        style: 'display: block; transform: translateX(-7px) translateY(-7px) translateZ(0px); position: absolute;'
    }, [
        createElement('div', {
        class: 'vue-wrapper hotspot-wrapper',
        'data-click-outside-id': '16',
        style: 'position: absolute; top: 0px; left: 0px;',
        }, [
        createElement('div', {
            class: 'edit-info-hotspot__wrapper',
            'data-id': 'hotspot-edit',
            'data-click-outside-id': '15',
            style: '--icon-color-60: #000000; --bg-color: #000; --bg-color-0: rgba(0, 0, 0, 0); --bg-color-15: rgba(0, 0, 0, 0.15); --bg-color-30: rgba(0, 0, 0, 0.3); --bg-color-60: rgba(0, 0, 0, 0.6); --stroke-color-60: #000000; --size: 40px; --scale: 1;',
        }, [
            createElement('div', {
                class: 'edit-info-hotspot edit-info-hotspot--opened',
            }, [
                createElement('div', {
                    class: 'edit-info-hotspot__inner edit-info-hotspot__inner--pulse edit-info-hotspot__inner--stroke'
                }, [
                    createElement('div', {
                        class: 'edit-info-hotspot__inner__icon'
                    }, [
                        type === 'info' ? createSVGFromString(svgIcons.icon1) : 
                        createElement('div',{
                            class: 'edit-link-hotspot__inner__icon__rotate',
                            style: `transform: rotate(${args?.rotate}rad)`,
                            'data-rotated': args?.rotate
                        },[createSVGFromString(svgIcons.link)])
                    ])
                ])
            ]),
            ...(currentMode === 'viewer' && type === 'scene' ? [] : [createElement('div', {
            class: 'edit-info-hotspot__list',
            style: '--list-height: 40px; --list-width: 295px;'
            }, [
                createElement('div', {
                    class: 'edit-info-hotspot__list__inner'
                }, [
                    createElement('div', {
                    class: 'edit-info-hotspot__list__content'
                    }, [
                    createElement('div', {
                        class: 'd-flex align-items-center h-100',
                        style: 'width: 275px;'
                    }, [
                        ...(type === 'info' ? [textarea(args.text)] : [select(scenes,args.selectedScene)]),
                        urlBtn,
                        ...(type === 'info' ? [infoText(args.text)] : []),
                        
                    ])
                    ])
                ])
            ])]),
            ...(currentMode === 'editor' ? [buttonWrapper('edit-info-hotspot__btn--edit', 'icon3',handleOnEditClick)] : []),
            ...(currentMode === 'editor' ? [buttonWrapper('edit-info-hotspot__btn--delete', 'icon5',onRemoveHotspot)] : []),
            ...(type === 'scene' && currentMode === 'editor' ? [buttonWrapper('edit-link-hotspot__btn--rotate', 'rotate', onRotateIcon)] : [])
        ])
        ])
    ]);

    hotSpotDiv.appendChild(hotspot);
  
    // Optional: toggle tooltip on click
    // marker.addEventListener("click", () => {
    //   tooltip.classList.toggle("visible");
    // });
  }



function startCompassSync() {
    if (!window?.rfa?.viewer) return;

    function updateCompass() {
        const yaw = window.rfa.viewer.getYaw();
        const needle = document.getElementById('compass-knob');
        if (needle) {
            needle.style.transform = `rotate(${yaw}deg)`;
        }
        requestAnimationFrame(updateCompass);
    }

    updateCompass();
}

function getMapSceneId() {
    const scenes = window.rfa.viewer.getConfig().scenes;
    for (const [id, scene] of Object.entries(scenes)) {
      if (scene.tag === 'map') {
        return id;
      }
    }
    return null;
  }

function hasMapScene(){
    const scenes = window.rfa.viewer.getConfig().scenes;
    return Object.values(scenes).some(scene => scene.tag === 'map');
}

function loadMap(){
    const map = getMapSceneId();
    if(!map) return;
    changeScene(map)
}

function setViewerYaw(yaw) {
    if(!window?.rfa?.viewer) return;
    window.rfa.viewer.setYaw(yaw)
}

function setSceneYaw(yaw) {
    if(!window?.rfa?.viewer) return;
    window.rfa.viewer.getConfig().scenes[window.rfa.viewer.getScene()].yaw = yaw;
    window.rfa.viewer.setYaw(yaw)
}

function setViewerPitch(pitch) {
    if(!window?.rfa?.viewer) return;
    window.rfa.viewer.setPitch(pitch)
}

function setScenePitch(pitch) {
    if(!window?.rfa?.viewer) return;
    window.rfa.viewer.getConfig().scenes[window.rfa.viewer.getScene()].pitch = pitch;
    window.rfa.viewer.setPitch(pitch)
}

function setIsDirty(value){
    const event = new CustomEvent("changeIsDirty", { detail: { value } });
    window.dispatchEvent(event);
}

function updateHotspotsOnloadNewScene(scene){
    const hotSpots = window.rfa.viewer.getConfig().scenes[scene]?.hotSpots;
    console.log("Hotspots",hotSpots)
    if(hotSpots){
        hotSpots.forEach((hotSpot)=>{
            removeHotSpot(hotSpot.id,scene)
            createHotspot({...hotSpot,scene})
        })
    }
}
  
const infHotSpotId = `hotspot-${Date.now()}`;
const linkHotSpotId = `hotspot-${Date.now()}2`;
// pannellumConfig = {
//     default: {
//         "firstScene": "scene1",
//         "author": "My Name",
//         "autoLoad": true,
//         "type": "equirectangular",
//         "sceneFadeDuration": 1000,
//         "showControls": false
//     },
//     scenes: {
//         "scene1": {
//             "title": "First Scene",
//             "panorama": "https://panoraven.s3.amazonaws.com/ravens/58386/590199/eLvOICZb30GBIOgNLRk3JpDxzJTvbK2l.jpg",
//             "yaw": 0,
//             "pitch": 0,
//             "hotSpots": [
//                 {
//                     "id": linkHotSpotId,
//                     "pitch": 0,
//                     "yaw": 90,
//                     "type": "scene",
//                     "text": "Go to Scene 2",
//                     "sceneId": "scene2",
//                     "rotate": 0.5,
//                     "createTooltipFunc": createCustomTooltip,
//                     "createTooltipArgs": {
//                         id: linkHotSpotId,
//                         text: 'Info text',
//                         type: 'scene',
//                         rotate: 0.5,
//                         selectedScene: ''
//                     }
//                 },
//                 {
//                     "id": infHotSpotId,
//                     "pitch": 0,
//                     "yaw": 40,
//                     "type": "info",
//                     "text": "info text",
//                     "createTooltipFunc": createCustomTooltip,
//                     'createTooltipArgs': {
//                         id: infHotSpotId,
//                         text: 'info text and this is updated text with longa dn lal jkd fksad',
//                         type: 'info'
//                     }
//                 }
//             ]
//         }
//     }
//   };

const loadViewer = function(id,raven,mode){
    if(!window.pannellum) return null;
    currentMode = mode;
    // reset scenes & hotspots to avoid leaking previous raven data
    pannellumConfig.scenes = {};
    pannellumConfig.hotSpots = raven.hotSpots || [];
    pannellumConfig.title = raven.title || '';
    pannellumConfig.default = raven.default || {};

    for (const scene of raven.scenes) {
        const newScene = { ...scene,crossOrigin: "anonymous" };
        if(scene?.hotSpots){
            newScene.hotSpots = scene.hotSpots.map((hotSpot)=>{
                return {
                    ...hotSpot,
                    createTooltipFunc: createCustomTooltip,
                    createTooltipArgs: {
                        id: hotSpot.id,
                        text: hotSpot.text,
                        type: hotSpot.type,
                        rotate: hotSpot?.rotate || null,
                        selectedScene: hotSpot?.sceneId || null
                    }
                }
            })
        }
        pannellumConfig.scenes[scene.id] = newScene
    }
    console.log("PannellumConfig",pannellumConfig)
    const viewer = pannellum.viewer(id,pannellumConfig)

    if(mode === 'editor') viewer.getContainer().addEventListener("contextmenu", handleRightClick);
    window.rfa.viewer = viewer;
    lastScene = viewer.getScene();


    viewer.on('scenechange', function (sceneId) {
        if(lastScene === sceneId) return;
        updateHotspotsOnloadNewScene(lastScene);
        lastScene = sceneId;

        //Update yaw and pitch from local configs
        let yaw = window.rfa.viewer.getConfig().scenes[sceneId]?.yaw;
        let pitch = window.rfa.viewer.getConfig().scenes[sceneId]?.pitch;
        if(pitch){
            window.rfa.viewer.setPitch(pitch);
            const event = new CustomEvent("changeScenePitch", { detail: { value: pitch } });
            window.dispatchEvent(event);
        }
        if(yaw){
            window.rfa.viewer.setYaw(yaw);
            const event = new CustomEvent("changeSceneYaw", { detail: { value: yaw } });
            window.dispatchEvent(event);
        }
        const event = new CustomEvent("changeSelectedScene", {detail: {value: window.rfa.viewer.getScene()}});
        window.dispatchEvent(event);

    });

    viewer.on('load', function (){
        const scene = viewer.getScene();
        //Update yaw and pitch from local configs
        let yaw = window.rfa.viewer.getConfig().scenes[scene]?.yaw;
        let pitch = window.rfa.viewer.getConfig().scenes[scene]?.pitch;
        if(pitch){
            window.rfa.viewer.setPitch(pitch);
            const event = new CustomEvent("changeScenePitch", { detail: { value: pitch } });
            window.dispatchEvent(event);
        }
        if(yaw){
            window.rfa.viewer.setYaw(yaw);
            const event = new CustomEvent("changeSceneYaw", { detail: { value: yaw } });
            window.dispatchEvent(event);
        }

    })
    startCompassSync()
    return viewer;
}

const formatScenesObject = function(scenes){
    const scenesArray = Object.entries(scenes).map(([id, data]) => ({
        id,
        ...data
    }));

    return scenesArray;
}

const getScene = function(id){
    try {
        const configs = window.rfa.viewer.getConfig();
        const scene = configs.scenes[id];
        return scene; 
    } catch (error) {
        return null;
    }

}

const getScenes = function(){
    const configs = window.rfa.viewer.getConfig();
    const scenes = formatScenesObject(configs.scenes);
    return scenes;
}

const getScenesLength = function(){
    const scenes = getScenes();
    return scenes.length;
}

const getHotspot = function(id){
    const configs = window.rfa.viewer.getConfig();
    const hotspots = configs.hotSpots;
    if(!hotspots || hotspots?.length === 0) return;
    return hotspots.find((h)=>h.id === id);
}

const removeHotSpot = function(id,sceneId=null){
    window.rfa.viewer.removeHotSpot(id,...(sceneId ? [sceneId] : []));
    setIsDirty(true)
}

const updateHotspotInfoText = function(id,text){
    const configs = window.rfa.viewer.getConfig();
    const hotspots = configs.hotSpots;
    const index = hotspots.findIndex(h => h.id === id);
    window.rfa.viewer.getConfig().hotSpots[index].text = text;
    setIsDirty(true)
}

const updateHotspotLinkRotate = function(id,value){
    const configs = window.rfa.viewer.getConfig();
    const hotspots = configs.hotSpots;
    const index = hotspots.findIndex(h => h.id === id);
    window.rfa.viewer.getConfig().hotSpots[index].rotate = value;
    setIsDirty(true)
}

const updateHotspotLinkScene = function(id,value){
    const configs = window.rfa.viewer.getConfig();
    const hotspots = configs.hotSpots;
    const index = hotspots.findIndex(h => h.id === id);
    window.rfa.viewer.getConfig().hotSpots[index].sceneId = value;
    setIsDirty(true)
}

const changeScene = function(id){
    const currentScene = window.rfa.viewer.getScene();
    if(currentScene === id) return;
    window.rfa.viewer.loadScene(id);
    console.log("Sceenes",getScenes())
}

const changeSceneTitle = function(id,title){
    const scene = getScene(id);
    if(scene){
        window.rfa.viewer.getConfig().scenes[id].title = title;
    }
}

const updateDefaultScene = function(){
    const scenes = getScenes();
    if(scenes.length > 0){
        const firstScene = scenes[0].id;
        const defaultFirstScene = window.rfa.viewer.getConfig().default.firstScene;
        if(firstScene != defaultFirstScene){
            window.rfa.viewer.getConfig().default.firstScene = firstScene;
        }
    }
    
}

const addScene = function({title='default',panorama,tag=null}){
    try {
        const panoramaUrl = typeof panorama === 'string' ? panorama : panorama?.url;
        const panoramaId = typeof panorama === 'string' ? null : panorama?.id;
        if (!panoramaUrl) {
            console.warn('Cannot add scene without a valid panorama URL.', panorama);
            return;
        }

        const id = 'scene' + (getScenesLength() + Date.now())
        window.rfa.viewer.addScene(id,{ 
            "title": title,
            "panorama": panoramaUrl,
            "panoramaId": panoramaId,
            "tag": tag || "map",
            "type": 'equirectangular'
        })
        window.rfa.viewer.loadScene(id)
        updateDefaultScene();
        setIsDirty(true)
    } catch (error) {
        console.log("Error",error)
    }
}

function showContextMenu(x, y) {
    const menu = document.getElementById("context-menu");
    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;
    menu.style.display = "block";
}

function hideContextMenu() {
    const menu = document.getElementById('context-menu');
    if(!menu) return;
    menu.style.display = "none";
}

function createHotspot({ id, pitch, yaw, text, type, sceneId = '', rotate=null,scene=null }) {
    const newId = id || `hotspot-${Date.now()}`;
    window.rfa.viewer.addHotSpot({
        id: newId,
        pitch,
        yaw,
        type,
        text,
        rotate,
        sceneId: sceneId,
        createTooltipFunc: createCustomTooltip,
        createTooltipArgs: {
            id: newId,
            text,
            type,
            rotate,
            selectedScene: sceneId
        },
        clickHandlerFunc: (e) => console.log('Click',e.currentTarget.dataset.hId),
        clickHandlerArgs: {},
    },...(scene ? [scene] : []));

    const elem = getHotspot(newId)?.div;
    if(elem){
        elem.addEventListener('click',function(e){
            console.log("Event",e)
        })
    }
}

function handleRightClick(event) {
    event.preventDefault();
    rightClickCoords = window.rfa.viewer.mouseEventToCoords(event);
    if (!rightClickCoords) return;
    showContextMenu(event.offsetX, event.offsetY);
}


document.addEventListener("click", hideContextMenu); // Hide on click outside
document.addEventListener('mouseup', () => {
    isDragging = false;
    draggingItem = null;
});
document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const hotspotEl = e.target.closest('[data-h-id]');
    if(hotspotEl){
        draggingItem = getHotspot(hotspotEl.dataset.hId);
    }else{
        draggingItem = null;
    }

    const coords = window.rfa.viewer.mouseEventToCoords(e);
    if (coords && draggingItem) {
        const [pitch, yaw] = coords;
        // Remove old hotspot
        window.rfa.viewer.removeHotSpot(draggingItem.id);

        // Add updated hotspot at new position
        // window.rfa.viewer.addHotSpot({
        //     ...draggingItem,pitch,yaw
        // });
        createHotspot({...draggingItem,pitch,yaw})
        setIsDirty(true)
    }
});

const addInfoHotspot = function(){
    if (!rightClickCoords) return;
    const [pitch, yaw] = rightClickCoords;
    createHotspot({ pitch, yaw, text: "Info Point", type: "info" });
    hideContextMenu();
    setIsDirty(true)
}

const addLinkHotspot = function(){
    if (!rightClickCoords) return;
    const [pitch, yaw] = rightClickCoords;
    createHotspot({ pitch, yaw, text: "Go to Another Scene",rotate: 0, type: "scene" });
    hideContextMenu();
    setIsDirty(true)
}


window.rfa.loadViewer = loadViewer;
window.rfa.addScene = addScene;
window.rfa.getScenes = getScenes;
window.rfa.changeScene = changeScene;
window.rfa.updateDefaultScene = updateDefaultScene;
window.rfa.loadMap = loadMap;
window.rfa.changeSceneTitle = changeSceneTitle;
window.rfa.addInfoHotspot = addInfoHotspot;
window.rfa.addLinkHotspot = addLinkHotspot;
window.rfa.setViewerYaw = setViewerYaw;
window.rfa.setViewerPitch = setViewerPitch;
window.rfa.setSceneYaw = setSceneYaw;
window.rfa.setScenePitch = setScenePitch;
window.rfa.hasMapScene = hasMapScene;
