import React from 'react'
import Notification from 'src/components/Notification'
import { AppContent, AppSidebar, AppFooter, AppHeader } from '../components/index'
import Navbar from 'src/components/Navbar'

const DefaultLayout = () => {
  return (
    <div>
      <Notification />
      <div className="wrapper d-flex flex-column min-vh-100 bg-white">
        <AppHeader />
        <div className="body flex-grow-1 px-3">
          <AppContent />
        </div>
        <AppFooter />
      </div>
    </div>
  )
}

export default DefaultLayout
