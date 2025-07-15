'use client'
import { routes } from '@/routes';
import React from 'react';
import Button from '@/components/ui/button';
import Link from 'next/link';
import { IoCartOutline, IoLogOutOutline } from 'react-icons/io5';
import { PiUserCircleDuotone } from 'react-icons/pi';
import { useAuthContext } from '@/context/authContext';
import { usePathname } from 'next/navigation';
import Loader from '@/components/ui/loader/loader';

export const AuthNavbar = () => {
    const { isAuth, resetUserData } = useAuthContext(); 

    const pathname = usePathname();
    
    const user = {
        id: 1,
        name: "Maria Lopez",
        email: "MLopez@test.com",
        address: "Calle Aca 1234",
        phone: "+123456789",
        role: "user",
    };

    const logout = () => {
        resetUserData();

        if (pathname === routes.home) {
            location.href = routes.login;
            return;
        }
        location.href = routes.home;

        // console.log("Logout function not implemented yet");
    };

    if(isAuth === null) {
        return<Loader />
    }

    if (!isAuth) {
        return (
            <div>
                <Link href={routes.login}>
                    <Button 
                    label="Iniciar Sesión" 
                    className="bg-primary-500 text-white hover:bg-primary-700"/>
                </Link>
                <Link href={routes.register}>
                    <Button label="Registrarse" variant="outline" />
                </Link>
            </div>
        );
    }

    return (
        <div className='flex items-center space-x-4 rtl:space-x-reverse'>
            <Link href={routes.cart}>
                <IoCartOutline className='h-6 w-6 text-primary-500' />
            </Link>
            <Link href={routes.profile} className='flex items-center space-x-2 rtl:space-x-reverse'>
                <PiUserCircleDuotone className='h-8 w-8 text-primary-500' />
            <span className='cursor-pointer font-medium'>{user.name}</span>
            </Link>
            <div onClick={logout} className='cursor-pointer'>
                <IoLogOutOutline className='h-6 w-6 text-primary-500' />
            </div>
        </div>
    );
};
