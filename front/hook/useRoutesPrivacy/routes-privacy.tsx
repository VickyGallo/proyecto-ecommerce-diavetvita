'use client'

import React, { ReactNode } from 'react'
import useRoutesPrivacy from './useRoutesPrivacy'
import { Loader } from 'lucide-react';

const RoutesPrivacy = ({children}:
    { children : ReactNode } 
) => {
 const { loading } = useRoutesPrivacy();

 if(loading === null) {
    return (<div className='w-screen h-screen justify-center flex items-center'>
        <Loader />
    </div>)
 }
 
    return <>{children}</>
  
}

export default RoutesPrivacy