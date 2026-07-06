import React from 'react'
import Notification from 'src/components/Notification'
import { AppFooter, AppSidebar} from '../components/index'
import CustomizeContent from 'src/components/CustomizeContent'

const DefaultLayout = () => {
  return (
    <div>
      <Notification />
      <div className="wrapper d-flex flex-column min-vh-100 bg-light">
        <CustomizeContent/>
        <AppFooter />
      </div>
    </div>
  )
}

export default DefaultLayout
