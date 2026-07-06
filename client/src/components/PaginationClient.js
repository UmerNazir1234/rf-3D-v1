import React, { useEffect, useState } from 'react'
import { usePagination, DOTS } from '../helpers/usePagination';
import { CPagination, CPaginationItem, CFormSelect, CRow, CCol, CFormInput } from '@coreui/react';

function Pagination({
  currentPage,
  totalCount,
  changePage,
  pageSize = 40,
  itemsCount = 20,
  changePageSize, // new prop
}) {

  const [to,setTo] = useState(0)
  const [from,setFrom] = useState(0)
  const [inputPage, setInputPage] = useState(1);

  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount: 2,
    pageSize
  });



  const lastPage = paginationRange[paginationRange.length - 1];
  const PAGE_SKIP = 3; // Number of pages to jump

  const handlePageChange = () => {
    const page = Math.min(Math.max(1, Number(inputPage)), lastPage);
    if (!isNaN(page)) {
      changePage(page);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handlePageChange();
    }
  };

  useEffect(()=>{
    const from = (currentPage - 1) * pageSize + 1;
    const to = Math.min(from + itemsCount - 1, totalCount);
    setFrom(from)
    setTo(to)
  },[currentPage,pageSize,totalCount,itemsCount])

  useEffect(()=>{
    setInputPage(currentPage)
  },[currentPage])

  const pageSizeOptions = [10, 20, 40, 60, 100];

  if (currentPage === 0) {
    return '';
  }

  return (
    <CRow className="justify-content-between">
      {/* Page size selector */}
      <CCol xs="auto" className='d-flex align-items-center p-2'>
        <CFormSelect
          value={pageSize}
          onChange={(e) => changePageSize(Number(e.target.value))}
          style={{ width: 'auto' }}
        >
          {pageSizeOptions.map(size => (
            <option key={size} value={size}>
              {size} / page
            </option>
          ))}
        </CFormSelect>
        <div style={{marginLeft:'1rem'}}>
          <small className="text-muted">
            {`${from} – ${to} of ${totalCount} items`}
          </small>
        </div>
      </CCol>
      {paginationRange?.length >= 2 && <CCol xs="auto p-2">
        <CPagination aria-label="Page navigation" align='center'>
          {/* Fast Backward */}
          <CPaginationItem
            aria-label="First"
            onClick={() => changePage(Math.max(currentPage - PAGE_SKIP, 1))}
            disabled={currentPage <= 1}
          >
            <span aria-hidden="true">&laquo;&laquo;</span>
          </CPaginationItem>

          {/* Previous */}
          <CPaginationItem
            aria-label="Previous"
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <span aria-hidden="true">&laquo;</span>
          </CPaginationItem>

          <CPaginationItem style={{padding:0,display:'flex',alignItems:'center', border:0,margin:'0 1.5rem',background:'none'}}>
            <CFormInput
              style={{padding:'0.375rem 0.75rem',fontSize: '1rem', border: '1px solid #d8dbe0',width: '4rem',textAlign:'center'}}
              type="number"
              value={inputPage}
              onChange={(e) => setInputPage(e.target.value)}
              onKeyDown={handleKeyDown}
              min={1}
              max={lastPage}
              size='sm'
            />
            <small className="text-muted" style={{marginLeft:'0.75rem',fontSize:'1rem'}}>
              {`of ${lastPage}`}
            </small>
          </CPaginationItem>

          {/* Next */}
          <CPaginationItem
            aria-label="Next"
            onClick={() => changePage(currentPage + 1)}
            disabled={currentPage === lastPage}
          >
            <span aria-hidden="true">&raquo;</span>
          </CPaginationItem>

          {/* Fast Forward */}
          <CPaginationItem
            aria-label="Last"
            onClick={() => changePage(Math.min(currentPage + PAGE_SKIP, lastPage))}
            disabled={currentPage + PAGE_SKIP > lastPage}
          >
            <span aria-hidden="true">&raquo;&raquo;</span>
          </CPaginationItem>
        </CPagination>
      </CCol>}

    </CRow>
  );
}

export default Pagination;
