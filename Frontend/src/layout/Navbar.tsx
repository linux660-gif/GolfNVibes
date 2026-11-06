import { AnimatePresence, motion } from 'motion/react'
import { useNavigate } from "react-router-dom";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import { useState } from 'react';
import { useClickOutside } from '../hooks/useClickOutside';
import { BsArrowUpRightCircleFill } from 'react-icons/bs';


const navbarItems = [
  { id: '1', item: "Home", link: "/", testId:"homeTab" },
  { id: '2', item: "About Us", link: "/About", testId:"aboutTab" },
  { id: '3', item: "Plan My Trip", link: "/PlanMyTrip",testId:"tripTab" },
  { id: '4', item: "Events & Tournaments", link: "/Tournaments",testId:"tournamentTab" },
  { id: '5', item: "The Club", link: "/Club", testId:"clubTab" },
  { id: '6', item: "Gallery", link: "/Gallery",testId:"galleryTab" },
  { id: '7', item: "Partners", link: "/Partners", testId:"partnerTab" },
  { id: '8', item: "Contacts", link: "/ContactUs", testId:"contactTab" },
];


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
}as const ;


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
    <nav data-testid = 'rootNav' className={`fixed lg:place-self-center  lg:mt-2 p-2 lg:rounded-full flex  justify-between content-baseline gap-8 items-center z-50 top-0 lg:w-auto w-full ${isScrolled || isOpen ? "dark:bg-[#1A2E26] bg-[#025938]":""} `}>
      <div>
        <a href='/'>
        <img
        src="https://golfnvibes.com/uploads/media/images/logo.png"
        className="h-12 w-auto rounded-full "
        alt="GNV Logo"
        loading="eager"
        decoding="async"
        width={40}
        height={40}
        />
        </a>
        
      </div>

      <div data-testid= "desktopContainer"  className="hidden lg:flex gap-6 justify-between items-center perspective-distant">
        {navbarItems.map((navItem) =>{
          const isSelected = location.pathname === navItem.link;

         return (
      
          <a data-testid="desktopNavs"   key={navItem.id} href={navItem.link}>
          <button data-testid = {navItem.testId}  key={navItem.id} onClick={() => navigate(navItem.link)}  className={`relative  hover:cursor-pointer font-medium transition focus:outline-none  text-sm  p-1 tracking-wide ${isSelected ? 'text-[#1A2E26] items-center p-2' : 'text-[#FFFFFF]'}`}>
             {isSelected &&(
                <motion.div
                className="absolute justify-center inset-0 bg-white rounded-4xl -z-10"
                  layoutId="active-tab"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
            )}
        
            <motion.span initial="initial" whileHover="hover" whileTap={{scale:0.9}} className="relative block overflow-hidden cursor-pointer">
                <motion.span variants={{initial: { y: "0%" },hover: { y: "100%" }}} transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }} className="block">{navItem.item}</motion.span>
                 <motion.span variants={{initial: { y: "-100%" },hover: { y: "0%"}} } transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }} className="absolute inset-0 block">{navItem.item}</motion.span>
            </motion.span>
            
          </button>
          </a>
        )})}

      </div>
     
      <a href='/Tournaments' className="text-xs">
      <motion.button whileHover={{ scale: 1.05, transition: {duration: 1}}} whileTap={{scale: 0.9}} data-testid='rightNavButton' className="z-10 hidden lg:block items-center p-3 bg-[#1f2937] dark:bg-[#C5A038] rounded-full text-white cursor-pointer">
          Book Event
      </motion.button>
      </a>

      <div data-testid ="navigateInMobile" onClick={() => setIsOpen(!isOpen)} className='relative lg:hidden justify-between'>
        {isOpen ? (
          <AiOutlineClose data-testid = 'closeMobileNav' className='text-white h-10 w-7' />
        ) : (
          <AiOutlineMenu data-testid ='openMobileNav'  className='text-white h-10 w-7' />
        )
          }     
      </div>

     <AnimatePresence>

      {isOpen && (
        <motion.div data-testid= 'mobileNav' ref={ref as React.Ref<HTMLDivElement>}   initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
           className='absolute p-4 grid gap-2 lg:hidden bg-[#025938] dark:bg-[#1A2E26] top-13 w-full left-0 right-0'>

          <div className='grid gap-4 items-center p-2'>
          {navbarItems.map((navItem) => {
            return(

              <motion.nav variants={navLinkVariants}  initial='hidden' animate='visible' exit='exit' className='text-left text-white grid gap-2'>
                <a data-testid = 'mobileNavItems' href={navItem.link}>
                <div  className='flex justify-between'>
                  <p>{navItem.item}</p>
                  <BsArrowUpRightCircleFill />
                </div>
                </a> 
                <hr className='text-gray-400 font-light' />
              </motion.nav>

            )})}
          </div>

        </motion.div>

      )}

      </AnimatePresence>

    </nav>
  )}
