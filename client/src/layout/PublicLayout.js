import React from 'react'
import Notification from 'src/components/Notification'
import PublicContent from 'src/components/PublicContent'

const PublicLayout = () => {
  return (
    <div>
      <Notification />
      <div className="wrapper d-flex flex-column min-vh-100 bg-light">
        <PublicContent/>
      </div>
    </div>
  )
}

export default PublicLayout
