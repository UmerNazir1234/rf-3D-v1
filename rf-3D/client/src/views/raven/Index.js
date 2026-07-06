import React, { useContext, useEffect, useState, useTransition } from 'react'
import { useParams } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import { AppContext } from 'src/context/app/appContext'
import mernDashApi from 'src/helpers/apiUtils'

function Raven() {
  const {id} = useParams()
  const [, startTransition] = useTransition();
  const {setScenes,setId,setNotification,changeTitle,changeIsDirty,state} = useContext(AppContext);
  const {isDirty} = state;

  // const [title,setTitle] = useState('')
  const [panorama,setPanorama] = useState('')

  // const handleSceneAdd = function(){
  //   window.rfa.addScene(title,panorama)
  //   setScenes(window.rfa.getScenes())
  // }

  const handleChangeScene = function(id){
    window.rfa.changeScene(id);
  }

  const handleInfoAdd = function(){
    window.rfa.addInfoHotspot();
  }

  const handleLinkAdd = function(){
    window.rfa.addLinkHotspot();
  }

  useEffect(()=>{
      setId(id) 
  },[id])

  async function loadRaven(id){
    try {
      const { data } = await mernDashApi.get('/api/raven/'+id)
      const { raven } = data;
      // Always set scenes from DB so editor state is accurate even if viewer isn't initialized yet
      const scenesFromDB = raven?.scenes || [];
      setScenes(scenesFromDB);
      changeTitle(raven?.title || '');

      // If viewer exists, load it with the raven data
      if (window.rfa) {
        try {
          window.rfa.loadViewer('panorama', raven, 'editor');
        } catch (err) {
          console.warn('Failed to load viewer immediately:', err);
        }
      }
    } catch (error) {
      console.log("Error",error)
      setNotification(true,error.message)
    }
  }

  useEffect(()=>{
    if(id){
      loadRaven(id)
    }
    // if(window.rfa){
    //   window.rfa.loadViewer('panorama');
    //   setScenes(window.rfa.getScenes());
    // }
  },[id])

  useEffect(()=>{
        const handler = (e) => {
          let value = e.detail.value || false;
          if(!isDirty) changeIsDirty(value)
        }
        window.addEventListener("changeIsDirty", handler);
        return () => window.removeEventListener("changeIsDirty", handler);
  },[])

  return (
    <div className="App d-flex">
        <Dashboard/>
    </div>
  )
}

export default Raven
