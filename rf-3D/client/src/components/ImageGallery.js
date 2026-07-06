import { CButton, COffcanvas, COffcanvasBody, COffcanvasHeader, COffcanvasTitle } from '@coreui/react'
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { AppContext } from 'src/context/app/appContext';
import mernDashApi from 'src/helpers/apiUtils';

const pageSize = 20;

function ImageGallery({visible,setVisible,selectedField=null, updateImageSelection}) {

    const observerTarget = useRef(null)

    const [files,setFiles] = useState([])
    const {setNotification} = useContext(AppContext)
    const [selectedFile,setSelectedFile] = useState(null)
    const [count,setCount] = useState(0)
    const [currentPage,setCurrentPage] = useState(1)
    const [hasMore,setHasMore] = useState(true)
    const [isLoading,setIsLoading] = useState(true)

    const handleSelectFile = (id)=>{
        setSelectedFile(id)
    }

    const handleClearSelection = ()=>{
        if(selectedField){
            updateImageSelection(selectedField.fieldId, '')
        }else{
            updateImageSelection(null)
        }
        setVisible(false)
    }

    const handleFileSelection = () => {
        const selected = files.find((file)=>file._id === selectedFile)
        const {__v,...rest} = selected
        if(selectedField){
            updateImageSelection(selectedField.fieldId, rest)
        }else{
            updateImageSelection(rest)
        }
        setVisible(false)
    }

    const uploadMedia =async (files) => {
        try{
            let formData = new FormData()
            files.forEach((file)=>{
                formData.append('files',file)
            })
            const {data,status} = await mernDashApi.put('/api/imageAssets/upload',formData,{
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            })
            if(status === 200){
                const {assets,pagination} = data;
                setFiles(assets)
                setCurrentPage(2)
                setCount(pagination.count);
                const totalPages = Math.ceil(pagination.count / pageSize);
                (2 < totalPages) ? setHasMore(true) : setHasMore(false);
                setNotification(false, 'Added Successfully!')
            }else{
                setNotification(true, 'Something went wrong!')
            }
        }catch(err){
            setNotification(true, err.message)
            console.log("Errr",err)
        }
    };

    const filesSelectedHandler =(e) => {
        const files = Array.from(e.target.files);
        uploadMedia(files);
  
    };

    const getFiles = async ()=>{
        setIsLoading(true)
        try{
            const {data,status} = await mernDashApi.get('/api/imageAssets?page='+currentPage)
            const {assets,pagination} = data;
            setFiles(prevFiles=>[...prevFiles,...assets])
            setCurrentPage(prevPage=>prevPage+1);
            setCount(pagination.count);
            const totalPages = Math.ceil(pagination.count / pageSize);
            (currentPage < totalPages) ? setHasMore(true) : setHasMore(false)        
        }catch(err){
            setNotification(true, err.message)
            console.log("Errr",err)
        }finally{
            setIsLoading(false)
        }
    }

    const handleObserver = (entries)=>{
        if (entries[0].isIntersecting) {
            console.log("HasMore",hasMore)
            if(hasMore) getFiles();
        }
    }

    useEffect(() => {
        const observer = new IntersectionObserver(handleObserver,
          { threshold: 1 }
        );
      
        if (observerTarget.current) {
          observer.observe(observerTarget.current);
        }
      
        return () => {
          if (observerTarget.current) {
            observer.unobserve(observerTarget.current);
          }
        };
    }, [observerTarget,currentPage,hasMore]);


    useEffect(()=>{
        getFiles()
    },[])

    useEffect(()=>{
        setSelectedFile(null)
    },[visible])

    return (
      <>
        <COffcanvas placement="end" visible={visible} onHide={() => setVisible(false)}>
          <COffcanvasHeader>
            <COffcanvasTitle>Gallery</COffcanvasTitle>
            <CButton className="text-reset btn-close" onClick={() => setVisible(false)}/>
          </COffcanvasHeader>
          <div className={isLoading ? 'RF-dropzone-loading show' : 'RF-dropzone-loading'}><span>Loading...</span></div>
          <COffcanvasBody>
          <div className="Rf-dropzone">
                <div className="Rf-dropzone--contianer">
                    <div className="Rf-dropzone--inner">
                        <div className="Rf-dropzone--gallery" style={{gridTemplateColumns:'repeat(3, 1fr)'}}>
                        <div class="nGcDV v9JCO">
                                <div class="MsoaY">
                                    <span>Add Image</span>
                                    <input
                                        type="file"
                                        name="file"
                                        onChange={filesSelectedHandler}
                                        accept="image/*"
                                    />
                                </div>
                            </div>
                            {files.map((file)=>{
                                return <div className="Rf-dropzone--gallery-item" key={file._id}>
                                <div className="mxLa4" >
                                    <div class="DGLQS">
                                    </div>
                                    {/* <div style={{position:'absolute',top:'0',zIndex:'99'}}>{element.position}</div> */}
                                    <div className="ZTs54">
                                        <img
                                        src={file.src}
                                        alt={file.alt}
                                            className="EYJnU"
                                        />
                                    </div>
                                    <div class="fRx9t" style={{color:'white',opacity:'1'}}>
                                        <input type='checkbox' checked={file._id === selectedFile ? true : false} onClick={(e)=>handleSelectFile(file._id)}/>
                                        {/* <CIcon icon={cilTrash} onClick={(e)=>this.deleteImage(e,element._id)}/> */}
                                    </div>
                                </div>
                            </div>
                            })}
                        </div>
                        <div ref={observerTarget} className='RF-dropzone-road-end mt-3'>
                            {hasMore ? 'Loading...' : 'End of the road!'}
                        </div>
                    </div>
                </div>
            </div>
          </COffcanvasBody>
          {selectedFile ? <div className='p-3 d-flex justify-content-between' style={{background:'lightgrey'}}>
            <CButton color='light' onClick={()=> setVisible(false)}>Cancel</CButton>
            <CButton color='primary' onClick={(e)=> handleFileSelection()}>Done</CButton>
          </div> : <div className='p-3 d-flex justify-content-between' style={{background:'lightgrey'}}>
            <CButton color='danger' onClick={()=>handleClearSelection()}>Clear Selection</CButton>
          </div>}
        </COffcanvas>
      </>
    )
}

export default ImageGallery