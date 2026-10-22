import { AnimatePresence, motion } from 'motion/react'
import { useNavigate } from "react-router-dom";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import { useState } from 'react';
import { useClickOutside } from '../hooks/useClickOutside';
import { BsArrowUpRightCircleFill } from 'react-icons/bs';


const navbarItems = [
  { id: '1', item: "Home", link: "/" },
  { id: '2', item: "About Us", link: "/About" },
  { id: '3', item: "Plan My Trip", link: "/PlanMyTrip" },
  { id: '4', item: "Events & Tournaments", link: "/Tournaments" },
  { id: '5', item: "The Club", link: "/Club" },
  { id: '6', item: "Gallery", link: "/Gallery" },
  { id: '7', item: "Partners", link: "/Partners" },
  { id: '8', item: "Contacts", link: "/ContactUs" },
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
    <nav className={`fixed lg:place-self-center  lg:mt-2 p-2 lg:rounded-full flex  justify-between content-baseline gap-8 items-center z-50 top-0 lg:w-auto w-full ${isScrolled || isOpen ? "dark:bg-[#1A2E26] bg-[#025938]":""} `}>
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

      <div  className="hidden lg:flex gap-6 justify-between items-center perspective-distant">
        {navbarItems.map((navItem) =>{
          const isSelected = location.pathname === navItem.link;

         return (
      
          <a data-testid="desktopNavs"   key={navItem.id} href={navItem.link}>
          <button  key={navItem.id} onClick={() => navigate(navItem.link)}  className={`relative  hover:cursor-pointer font-medium transition focus:outline-none  text-sm  p-1 tracking-wide ${isSelected ? 'text-[#1A2E26] items-center p-2' : 'text-[#FFFFFF]'}`}>
             {isSelected &&(
                <motion.div
                className="absolute justify-center inset-0 bg-white rounded-4xl -z-10"
                  layoutId="active-tab"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
            )}
        
            <motion.span initial="initial" whileHover="hover" className="relative block overflow-hidden cursor-pointer">
                <motion.span variants={{initial: { y: "0%" },hover: { y: "100%" }}} transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }} className="block">{navItem.item}</motion.span>
                 <motion.span variants={{initial: { y: "-100%" },hover: { y: "0%"}} } transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }} className="absolute inset-0 block">{navItem.item}</motion.span>
            </motion.span>
            
          </button>
          </a>
        )})}

      </div>
     
      <a href='/Tournaments' className="text-xs">
      <button data-testid='rightNavButton' className="z-10 hidden lg:block items-center p-2 bg-[#1f2937] dark:bg-[#C5A038] rounded-full text-[#F9FBF8]">
          Book a trip
      </button>
      </a>

      <div data-testid ="navigateInMoble" onClick={() => setIsOpen(!isOpen)} className='relative lg:hidden justify-between'>
        {isOpen ? (
          <AiOutlineClose className='text-white h-10 w-7' />
        ) : (
          <AiOutlineMenu className='text-white h-10 w-7' />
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
                <a href={navItem.link}>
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
