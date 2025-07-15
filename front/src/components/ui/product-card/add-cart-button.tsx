'use client';

import React from 'react'
import Button from '../button'
import Link from 'next/link';
import { routes } from '@/routes';


const AddCartButton = () => {
    const isAuthenticated = true;

    if(!isAuthenticated) {
        return (
            <div>
                <p>Por favor, <Link href={routes.login} className='text-primary-500 underline hover:font-medium'>
                inicia sesion</Link> para agregar productos al carrito.</p>
            </div>
        )
    }

    return <Button className="bg-primary-500 hover:bg-primary-700 text-white font-bold py-3 px-2 rounded-full transition duration-300 ease-in-out transform hover:scale-105">
            Agregar al carrito
          </Button>
}

export default AddCartButton;