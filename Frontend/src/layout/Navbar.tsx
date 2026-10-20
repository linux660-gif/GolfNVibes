// import { lazy, Suspense, useEffect, useState } from "react";


import {  AnimatePresence, motion } from 'motion/react'
import { useNavigate } from "react-router-dom";
import { AiOutlineClose, AiOutlineMenu, AiOutlineRight } from "react-icons/ai";
import { useState } from 'react';
import { useClickOutside } from '../hooks/useClickOutside';

const navbarItems = [
  { id: '1', item: "Home", link: "/" },
  { id: '2', item: "About Us", link: "/About" },
  { id: '3', item: "Plan My Trip", link: "/GolfHolidays/PlanMyTrip" },
  { id: '4', item: "Events & Tournaments", link: "/Tournaments" },
  { id: '5', item: "The Club", link: "/Club" },
  { id: '6', item: "Gallery", link: "/Gallery" },
  { id: '7', item: "Partners", link: "/Partners" },
  { id: '8', item: "Contacts", link: "/ContactUs" },
];

const modalVariants = {
  hidden: {
    y: '-1px'
  },
  visible: {
    y: 0,
    transition: {
      type: 'tween',
      duration: 0.3
    },
  },
  exit: {
    y: '-1px',
    transition: {
      type: 'tween',
      duration: 0.2,
      delay: 0.1
    }
  }
};

const navLinkVariants ={
  hidden: {
    opacity: 0,
    y: '50%',
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }

  },

  exit: {
    opacity: 0,
    y: '50%',

    transition: {
      duration: 0.2,
      ease: 'easeOut'

    }
  }
};


export default function Navbar(){

  
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const ref = useClickOutside(() => setIsOpen(false))


  const handleScroll = () => {
    setIsScrolled(true)
  }
  window.addEventListener('scroll', handleScroll)
  return(
    <nav className={`fixed md:bg-[#025938]  md:dark:bg-[#1A2E26] md:mt-2 p-2 md:rounded-full flex  justify-between content-baseline gap-8 items-center z-50 top-0 md:w-auto w-full ${isScrolled || isOpen ? "dark:bg-[#1A2E26] bg-[#025938]":""} `}>
      <div>
        <a href='/'>
        <img
        src="https://golfnvibes.com/uploads/media/images/logo.png"
        className="h-10 w-auto rounded-full "
        alt="GNV Logo"
        loading="eager"
        decoding="async"
        width={40}
        height={40}
        />
        </a>
        
      </div>

      <div className="hidden md:flex gap-6 justify-between items-center perspective-distant">
        {navbarItems.map((navItem) =>{
          const isSelected = location.pathname === navItem.link;

         return (
          <a href={navItem.link}>
          <button  key={navItem.id} onClick={() => navigate(navItem.link)}  className={`relative hover:cursor-pointer font-medium transition focus:outline-none  text-sm  p-1 tracking-wide ${isSelected ? 'text-[#1A2E26] items-center p-2' : 'text-[#FFFFFF]'}`}>
             {isSelected &&(
                <motion.div
                className="absolute justify-center inset-0 bg-white rounded-4xl -z-10"
                  layoutId="active-tab"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
            )}
            {navItem.item}
          </button>
          </a>
         
        )})}

      </div>

      <button className="z-10 hidden md:block items-center p-2 bg-[#1f2937] dark:bg-[#C5A038] rounded-full text-[#F9FBF8]">
        <a className="text-xs">Book a trip</a>
      </button>

      <div onClick={() => setIsOpen(!isOpen)} className='relative md:hidden justify-between'>
        {isOpen ? (
          <AiOutlineClose className='text-white h-10 w-7' />
        ) : (
          <AiOutlineMenu className='text-white h-10 w-7' />
        )
          }     
      </div>

     <AnimatePresence>
      {isOpen && (
        <motion.div ref={ref } variants={modalVariants} initial='hidden' animate='visible' exit='exit' className='absolute p-4 grid gap-2 md:hidden bg-[#025938] dark:bg-[#1A2E26] top-13 w-full left-0 right-0'> 
          <div className='grid gap-4 items-center p-2'>
          {navbarItems.map((navItem) => {
            return(
              
              <motion.nav variants={navLinkVariants}  initial='hidden' animate='visible' exit='exit' className='text-left text-white grid gap-2'>
                <a href={navItem.link}>
                <div  className='flex justify-between'>
                  <p>{navItem.item}</p>
                  <AiOutlineRight />
                </div>
                </a> 
                <hr className='text-gray-400 font-light' />
              </motion.nav>
            )
          })}
          </div>

        </motion.div>
      )

      }
      </AnimatePresence>

    


    </nav>
  )
}
