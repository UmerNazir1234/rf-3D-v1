import React, { useContext, useState } from 'react'
import AddSceneModel from './AddSceneModel';
import { AppContext } from 'src/context/app/appContext';
import mernDashApi from 'src/helpers/apiUtils';

function MapBtn() {
  const {setScenes} = useContext(AppContext)
  const [isHovered, setIsHovered] = useState(false);
  const [showModal,setShowModal] = useState(false)

  const handleSceneAdd = async function(file){
    console.log("!1")
    const formData = new FormData();
    formData.append("scene", file);

    try {
      const res = await mernDashApi.post("/api/raven/file/add", formData);

      const { file: uploadedFile } = res.data;
      const panoramaUrl = uploadedFile?.url;
      if (!panoramaUrl) {
        throw new Error('Upload response did not include a valid url.');
      }

      const existingScenes = window.rfa?.getScenes?.() || [];
      if (existingScenes.some((scene) => scene.panorama === panoramaUrl || scene.panoramaId === uploadedFile.id)) {
        alert('This scene has already been added.');
        return;
      }

      window.rfa.addScene({panorama:uploadedFile,tag:'map'})
      setScenes(window.rfa.getScenes());
      setShowModal(false);
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Upload failed: Make sure file size and format is correct.");
    }
  }

  const handleClick = function(e){
    if(window.rfa.hasMapScene()){
        window.rfa.loadMap();
    }else{
        setShowModal(true)
    }
  }
  
  return (
    <div >
        <AddSceneModel visible={showModal} setVisible={setShowModal} onChange={handleSceneAdd}/>
        <div className="viewer-core__map-btn__wrapper" style={{"--min-width": "41px", "--max-width": "132px"}}>
        <button
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)} 
            type="button"
            onClick={handleClick}
            className={`viewer-core__map-btn ${isHovered ? 'viewer-core__map-btn--opened' : ''}`}>
            <div className="viewer-core__map-btn__inner__icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 18" width="17" height="18">
                    <path fill="#fff" fillRule="evenodd" d="M.397.446h6.784v1.415H1.812v4.175h3.544v1.415H1.812v8.49l3.877-.002.025-4.247 1.415.008-.025 4.239h2.911v-5.665h1.415v.009l3.9-.004V1.861h-5.315V.446h6.727v.497h.002v15.705h-.019v.703l-16.327.004V7.451H.397V.446Zm14.933 15.49-3.9.002v-4.24l3.9-.004v4.243Z" clipRule="evenodd"></path>
                </svg>
            </div>
            <div className="viewer-core__map-btn__overlay" >
            <span className="">Floor plan</span> 
            {/* <button data-tippy-content="Revert as image" style={{display: 'none'}}>
                <img src="/assets/2.0/app/img/faq/icons/cross.svg"/>
            </button> */}
            </div>
        </button>
        </div>
    </div>
  )
}

export default MapBtn