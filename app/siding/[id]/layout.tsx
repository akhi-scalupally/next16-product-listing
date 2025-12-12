import React from 'react'

const Layout = ({children}: {children: React.ReactNode}) => {
  return (
    <div className='min-h-screen mx-auto'>{children}</div>
  )
}

export default Layout