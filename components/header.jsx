import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import React from 'react'
import  Logo from '@/Assets/Logo.png'
import Image from 'next/image'
import { Button } from './ui/button'
import { LayoutDashboard, PenBox } from 'lucide-react'
import {checkUser} from '@/lib/checkUser';

const header = async () => {  //async means this function does something that takes time
  await checkUser();          //await means that wait for this function to execute then proceed
  return (
    <div className='fixed top-0 z-50 w-full bg-white/80 border-b backdrop-blur-md' >
      <nav className='mx-auto px-4 py-4 flex items-center justify-between'>
        <Link href="\">
          <Image src={Logo} alt="Bharat tax" width={200} height={60}/>
        </Link>
      <div className='flex gap-2'>
      <SignedIn>
        <Link href={"/dashboard"} className='text-gray-600 hover:text-blue-600 flex items-center gap-2'>
          <Button variant='outline'>
            <LayoutDashboard size={18}/>
            <span className='hidden md:inline'>Dashboard </span>
          </Button>
        </Link>

        <Link href={"/"}>
          <Button >
            <PenBox size={18}/>
            <span className='hidden md:inline'>Add </span>
          </Button>
        </Link>
      </SignedIn>
      
      <SignedOut>
      <SignInButton forceRedirectUrl={"/"}>
       <Button variant='outline' className='cursor-pointer'>Sign in</Button>
       </SignInButton>
      </SignedOut>

      <SignedIn>
        
        <UserButton appearance={{elements:{userButtonAvatarBox:"w-12 h-12"}}}/>
      </SignedIn>
      </div>

      
      </nav>
    </div>
  )
}

export default header
