import React, { useState } from 'react'
import { CTable,CTableHead,CTableRow,CTableHeaderCell,CTableBody,CTableDataCell, CButton } from '@coreui/react'
import { CModal,CModalHeader,CModalTitle,CModalBody,CModalFooter } from '@coreui/react'

import { useNavigate } from 'react-router-dom'

function Table({items, currentPage}) {
    const navigate = useNavigate();
    const [visible,setVisible] = useState(false)
    const [idToRemove, setIdToRemove] = useState(null);

    function handleView(e,id){
      e.preventDefault()
      navigate('/store/pages/view/'+id)
    }

    function onConfirm(){
      setVisible(false)
    }

    const CustomModal = (
      // <CButton onClick={() => setVisible(!visible)}>Launch demo modal</CButton>
      <CModal visible={visible} onClose={() => setVisible(false)}>
        <CModalHeader onClose={() => setVisible(false)}>
          <CModalTitle>Are you Sure!</CModalTitle>
        </CModalHeader>
        <CModalFooter className='justify-content-center'>
          <CButton color="secondary" onClick={() => setVisible(false)}>
            Close
          </CButton>
          <CButton color="danger" onClick={(e)=>onConfirm()}>Delete</CButton>
        </CModalFooter>
      </CModal>
    )

    return (
      <>
        {CustomModal}
        <CTable hover>
            <CTableHead>
                <CTableRow>
                  <CTableHeaderCell scope="col">#</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Title</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Products</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Status</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Actions</CTableHeaderCell>
                </CTableRow>
            </CTableHead>
            <CTableBody>
              {items?.map((page,i)=>{
                return (
                  <CTableRow className="align-middle" key={page._id} style={{cursor: 'pointer',position:'relative'}} >
                      <CTableHeaderCell scope="row"><a href={'/store/pages/view/'+page._id} onClick={(e)=>handleView(e,page._id)} class="hidden-link">{((currentPage * 40) - 40) + i+1}</a></CTableHeaderCell>
                      <CTableDataCell>{page?.title}</CTableDataCell>
                      <CTableDataCell>{page?.products?.length}</CTableDataCell>
                      <CTableDataCell>{page?.isActive ? 'Active' : 'Draft'}</CTableDataCell>
                      <CTableDataCell>
                        {/* <CButton color="danger" style={{marginRight: '1rem'}} onClick={(e)=>handleRemove(area._id)}>
                          <CIcon icon={cilTrash} />
                        </CButton> */}
                        {/* <CButton color="info" onClick={(e)=>onEdit(page._id)}>
                          <CIcon icon={cilPen} />
                        </CButton> */}
                      </CTableDataCell>
                  </CTableRow>
                )
              })}
            </CTableBody>
        </CTable>
      </>
    )
}

export default Table