import React from 'react'
import Workspaceprovider from './provider'

function layout({children}) {
  return (

    <div>
      <Workspaceprovider>
        {children}
      </Workspaceprovider>
      </div>
  )
}

export default layout