import { CSpinner } from '@coreui/react'
import React from 'react'

function ButtonLoader() {
  return (
    <div className='d-flex justify-content-center align-items-center h-100 w-100'>
        <CSpinner variant='grow' color='white'/>
    </div>
  )
}

export default ButtonLoader