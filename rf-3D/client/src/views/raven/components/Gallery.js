import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from 'src/context/app/appContext'
import AddSceneModel from './AddSceneModel'
import { uploadFileDirectToR2 } from 'src/helpers/uploadHelper'
import SimpleBar from 'simplebar-react';

function Gallery({ isPublic = false }) {

  const { state, setScenes } = useContext(AppContext)
  const {scenes,selectedScene} = state;
  const [collapsed,setCollapsed] = useState(true)
  const [showModal,setShowModal] = useState(false)
  const [isUploading,setIsUploading] = useState(false)
  const [uploadError,setUploadError] = useState('')

  const handleCollapse = function(e){
    setCollapsed(!collapsed)
  }

  const handleSceneChange = function(id){
    window.rfa.changeScene(id)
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
    console.log("Scenes",scenes,selectedScene)
  },[scenes,selectedScene])

  return (
    <>
      {!isPublic && (
        <AddSceneModel
          visible={showModal}
          setVisible={setShowModal}
          onChange={handleSceneAdd}
          progress={0}
          isSubmitting={isUploading}
          errorMessage={uploadError}
        />
      )}
      <div data-id="gallery" className={"viewer-core__gallery "+ (collapsed ? "viewer-core__gallery--collapsed" : "")} >
        <div className="viewer-core__gallery__body">
          <div className="viewer-core__gallery__knob viewer-core__gallery__knob--desktop" onClick={handleCollapse}>
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.59406 9.25402L15.7537 2.0942C16.0821 1.76597 16.0821 1.23381 15.7537 0.905739C15.4256 0.577645 14.8935 0.577645 14.5654 0.905739L7.99991 7.47138L1.43457 0.905871C1.10635 0.577777 0.574263 0.577777 0.24617 0.905871C-0.0820565 1.23397 -0.0820566 1.7661 0.24617 2.09433L7.4059 9.25415C7.57002 9.4182 7.7849 9.50013 7.99989 9.50013C8.21498 9.50013 8.43002 9.41804 8.59406 9.25402Z" fill="white"></path>
            </svg>
          </div>
          <SimpleBar className='simplebar__viewer-core__gallery'>
            <div className="viewer-core__gallery__body__inner">
              {scenes?.length > 0 && scenes.map((scene)=>{
                return (<div key={scene.id} className={"viewer-core__gallery__item__wrapper scenes-list-item"} data-selected={selectedScene} >
                  <div onClick={()=>handleSceneChange(scene.id)} className={"viewer-core__gallery__item viewer-core__gallery__item--current "+(selectedScene === scene.id ? 'viewer-core__gallery__item--current-in' : '')}>
                    <div className="vue-lazy viewer-core__gallery__item__inner applied" data-ll-status="entered" style={{backgroundImage: `url(${scene.panorama})`}}></div>
                    <div className="viewer-core__gallery__item__title__wrapper" style={{opacity: selectedScene === scene.id ? 1 : 0}}><span className="viewer-core__gallery__item__title">{scene.title}</span></div>
                    <div className="viewer-core__gallery__item__dots" style={{opacity: selectedScene === scene.id ? 1 : 0}}>
                      <div className="viewer-core__gallery__item__dot"></div>
                      <div className="viewer-core__gallery__item__dot"></div>
                      <div className="viewer-core__gallery__item__dot"></div>
                    </div>
                  </div>
                </div>)
              })}
              {!isPublic && (
                <div className="viewer-core__gallery__item__wrapper scenes-list-item viewer-core__gallery__item__wrapper--add">
                  <button type="button" onClick={()=>setShowModal(true)} className="viewer-core__gallery__item viewer-core__gallery__item--add">
                    <div className="viewer-core__gallery__item__inner viewer-core__gallery__item__inner--add">
                      <span className="viewer-core__gallery__item__add-icon">+</span>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </SimpleBar>
        </div>
      </div>
    </>
  )
}

export default Gallery