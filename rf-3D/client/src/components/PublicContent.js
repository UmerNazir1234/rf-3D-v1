import React, { Suspense, useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { CContainer, CSpinner } from '@coreui/react'

// routes config
import {ravenPublicRoutes} from '../routes'

const AppContent = () => {

  return (
    <div>
      <Suspense fallback={<CSpinner color="primary" />}>
        <Routes>
          {ravenPublicRoutes.map((route, idx) => {
            return (
              route.element && (
                <Route
                  key={idx}
                  path={route.path}
                  exact={route.exact}
                  name={route.name}
                  element={<route.element />}
                />
              )
            )
          })}
        </Routes>
      </Suspense>
    </div>
  )
}

export default React.memo(AppContent)