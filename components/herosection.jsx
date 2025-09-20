"use client";
import Link from 'next/link';
//This is a client componenent mainly used for front end logic
import React, { useEffect, useRef } from 'react'
import { Button } from './ui/button';
import Image from 'next/image';
import Heroimage from '@/Assets/Heroimage.png';


const herosection = () => {

    const imageRef=useRef();

    useEffect(()=>{
    const imageElement= imageRef.current;
    const handleScroll =()=>{
        const scrollPosition=window.scrollY;
        const scrollThreshold=100;

        if(scrollPosition > scrollThreshold){
            imageElement.classList.add("scrolled");
        }
        else{
            imageElement.classList.remove("scrolled");
        }
    };
    window.addEventListener("scroll", handleScroll);
    return ()=>window.removeEventListener("scroll", handleScroll);
},[]);

    


  return (
    <div className='pb-20 px-4'>
      <div className='container mx-auto text-center'>
        <h1 className='text-5xl md:text-8xl lg:text-[105px] pb-6 gradient-title bg-gradient-to-br from-blue-600 to-black font-extrabold tracking-tighter pr-2 pb-2 text-transparent bg-clip-text
'>
            Your Money in your Pocket.
        </h1>
        <p className='text-xl text-gray-600 mb-8 max-w2xl max-auto'> An AI Based tax saving platform for managing finances, smart advices,<br/> tracking your money and saving money.</p>
      </div>
      <div className='flex justify-center'>
        <Link href="/"  >
            <Button size="lg" className='px-8'>Get Started</Button>
        </Link>
        <Link href="www.youtube.com">
            <Button size="lg" variant="outline"className='px-8'>Book Demo</Button>
        </Link>
      </div>
      <div className='hero-image-wrapper'>
        <div ref={imageRef} className='hero-image'>
            <Image src={Heroimage}width={1000} height={720} alt="Dashboard" className='rounded-lg shadow-2xl border mx-auto mt-4 '/>
        </div>
      </div>

      
    </div>
  )
}

export default herosection
