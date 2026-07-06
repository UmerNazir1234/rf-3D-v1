import React, { useRef, useState } from 'react'
import { CButton, CForm, CFormInput, CModal, CModalBody, CModalFooter, CModalHeader, CModalTitle } from '@coreui/react';

function AddSceneModel({visible,setVisible,onChange,progress,isSubmitting,errorMessage}) {
    const [file,setFile] = useState('')
    const fileInputRef = useRef(null)

    const resetFileInput = function(){
        setFile('')
        if(fileInputRef.current){
            fileInputRef.current.value = ''
        }
    }

    const handleCdnChange = function(e){
        const selectedFile = e.currentTarget.files[0];
        if(selectedFile && selectedFile.type.startsWith("image/")){
            setFile(selectedFile)
        }else{
            alert("Please select a valid image file.");
            if(e.currentTarget){
                e.currentTarget.value = ""; // reset file input
            }
            resetFileInput()
        }
    };

    const handleSubmit = function(){
        if(!file){
            alert("No file selected!");
            return;
        }

        onChange(file)
        resetFileInput()
    }
  return (
    <CModal visible={visible} onClose={()=>setVisible(false)}>
        <CModalHeader>
            <CModalTitle>Add Scene</CModalTitle>
        </CModalHeader>
        <CModalBody>
            <CForm>
                <CFormInput
                    type="file"
                    accept='image/*'
                    id="cdn-link"
                    onChange={handleCdnChange}
                    innerRef={fileInputRef}
                    placeholder="File"
                    text="*File should be image. Max file size is 10MB."
                />
                {errorMessage ? <div className="text-danger small mt-2" role="alert">{errorMessage}</div> : null}
            </CForm>
        </CModalBody>
        <CModalFooter>
            <CButton color="secondary" onClick={()=>setVisible(false)}>Close</CButton>
            <CButton color="primary" onClick={handleSubmit} disabled={isSubmitting || (progress > 0 && progress < 100)}>
                {(isSubmitting) ? 'Uploading...' : ((progress > 0 && progress < 100) ? progress + '%' : 'Add')}
            </CButton>
        </CModalFooter>
    </CModal>
  )
}

export default AddSceneModel