import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Avatar, AvatarGroup, AvatarGroupCounter } from "flowbite-react";
import {  useState } from "react";
import { FaCheck, FaEllipsisV, FaFilePdf } from "react-icons/fa";
import {  CalendarCheck, CalendarClock,  MapIcon, Star } from "lucide-react";
import { MdClose,  MdOutlineGolfCourse } from "react-icons/md";
import { FaShare, FaTag } from "react-icons/fa6";
import { UserGroupIcon } from "@heroicons/react/24/outline";

import { useClickOutside } from "../../../hooks/useClickOutside";


import { differenceInCalendarDays } from 'date-fns';

function isSameDay(a:Date, b:Date) {
  return differenceInCalendarDays(a, b) === 0;
}


interface GolfEvent {
  id: string;
  title: string;
  host: string;
  placeholder: string;
  dateTime: string;
  course: string;
  spotsLeft: number;
  totalSpots: number
}

const GOLF_EVENTS: GolfEvent[] = [
  {
    id: "1",
    title: "Phuket TakeOver 2026",
    host: "Phuket, Thailand",
    placeholder: "PT",
    dateTime: "21st October - 28th October 2026",
    course: "Laguna Golf Phuket",
    spotsLeft: 0,
    totalSpots:100,
  },
  {
    id: "2",
    title: "Mediterranean Swing",
    host: "",
    placeholder: "MS",
    dateTime: "17th September - 26th September 2027",
    course: "Coming Soon",
    spotsLeft: 45,
    totalSpots: 200,
  },

   {
    id: "3",
    title: "Turkey Golf Escape 22-29 April",
    host: "",
    placeholder: "TGE",
    dateTime: "22nd April - 29th April 2027",
    course: "Coming Soon",
    spotsLeft: 2,
    totalSpots: 10,
  },
];


function AvailabilityBadge({ spotsLeft, totalSpots }:{spotsLeft:number, totalSpots:number}){

   const item = [1,2,3,4,5,6];

  if(spotsLeft === 0 && totalSpots>0){

      return(
        <div className="grid gap-2">
          <div className="flex justify-between p-1 items-center">

            <div className="flex gap-2 justify-center items-center ">
              <FaTag className="text-[#F3B31A]" />
              <p className="text-[#1f2937]">Spots Left</p>
            </div>

            <button className="bg-[#dd0b1e] border rounded-full items-center justify-center text-xs p-2 gap-1 flex">Full Booked</button>
        </div>

        <div className="flex justify-between items-center">
          <AvatarGroup>
             {item.map(() => (
              <Avatar  rounded stacked/>
            ))}
              <AvatarGroupCounter total={totalSpots} href="#" />
          </AvatarGroup>

          <div className="items-center">
            <p className="text-xs text-[#1f2937]">{totalSpots} of {totalSpots} Players Confirmed</p>
          </div>

        </div>

        </div>
      )
  }

  if(spotsLeft > 3){

    const bookedSpots = totalSpots-spotsLeft

    return(
     <div className="grid gap-2">

          <div className="flex justify-between p-1 items-center">

            <div className="flex gap-2 justify-center items-center ">
              <FaTag className="text-[#F3B31A]" />
              <p className="text-[#1f2937]">Spots Left</p>
            </div>

            <button className="bg-[#008854] border rounded-full items-center justify-center text-xs p-2 gap-1 flex">{spotsLeft}<span>Spots</span></button>
        </div>

        <div className="flex justify-between items-center">
          <AvatarGroup>
              {item.map(() => (
              <Avatar  rounded stacked/>
            ))}
              <AvatarGroupCounter total={bookedSpots-bookedSpots} href="#" />
          </AvatarGroup>

          <div className="items-center">
            <p className="text-xs text-[#1f2937]">{bookedSpots} of {totalSpots} Players Confirmed</p>
          </div>

        </div>

        </div>


    )
  }

  if(spotsLeft <= 3 && totalSpots>0){

    const bookedSpots = totalSpots-spotsLeft; 

    return(
     <div className="grid gap-2">
          <div className="flex justify-between p-1 items-center">

            <div className="flex gap-2 justify-center items-center ">
              <FaTag className="text-[#F3B31A]" />
              <p className="text-[#1f2937]">Spots Left</p>
            </div>

            <button className="bg-[#F3B31A] text-[#1f2937] border rounded-full items-center justify-center text-xs p-2 gap-1 flex">Only {spotsLeft}<span>Spots</span></button>
        </div>

        <div className="flex justify-between items-center">
          <AvatarGroup>
            {item.map(() => (
              <Avatar  rounded stacked/>
            ))}
              <AvatarGroupCounter total={bookedSpots - item.length} href="#" />
          </AvatarGroup>

          <div className="items-center">
            <p className="text-xs text-[#1f2937]">{bookedSpots} of {totalSpots} Players Confirmed</p>
          </div>

        </div>

        </div>


    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#1f2937] px-3 py-1 rounded-full">
      <UserGroupIcon className="w-3.5 h-3.5" />
      Spots are not yet Available  <a href="/ContactUs" className="text-blue-600 underline">Reserve?</a>
    </span>
)
}


function PropertyBadge({title, text, Icon}:{title:string,text:string, Icon:React.ComponentType<{ className?: string }>}){

  return(
    <div className="grid gap-1 p-2 bg-[#FAECCC] rounded-lg ">

      <div className="inline-flex gap-2  text-sm"> 

        <Icon className="text-[#008854] h-5 w-5" />
        <p className="text-[#1f2937] text-sm justify-center items-center"> {title}</p>

      </div>

      <p className="text-[#1f2937] text-xs">{text} </p>

  </div>
  )
}


function IncludeBadge({text}:{text:string}){

  return(

    <div className="bg-white p-2 flex gap-1 text-[#1f2937] text-xs rounded-full items-center justify-center">
      <FaCheck className="text-[#008854] " />
        <p className="text-xs">{text}</p>                    
    </div>

  )
}

function Button({text, Icon,background, color}:{text:string, Icon:React.ComponentType<{ className?: string }>, color: string , background:string}){

  return (
    <button className={`flex gap-3 w-1/2 items-center justify-center rounded-full text-xs bg-${background} text-${color} p-2 items-center`}>
      <Icon className="h-4 w-5" />
      {text}
    </button>
  )
}

const datesToAddContentTo = [new Date(2026, 9, 21), new Date(2027, 8, 17), new Date(2027, 3, 22)];

const events = ["Phuket","Mediterrian","Turkey"]

function CalendarTileContent({date, view}:{date:Date, view:string}){

  if(view === 'month'){

    if(datesToAddContentTo.find(dDate => isSameDay(dDate,date))){
       return (
        <div>
        {events.map(( key) => (
          <span className="text-[#008854] text-sm">{key}</span>
        ))}
        </div>
       )

    }
   
  }

}





export default function CalendarComponent(){

  type ValuePiece = Date | null

  type Value = ValuePiece | [ValuePiece, ValuePiece]

  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const menuRef = useClickOutside(() => setIsMenuOpen(false));

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [value, onChange] = useState<Value>(new Date())

  const handleOnclick = (id: string|null) =>{
      setIsMenuOpen(!isMenuOpen);
      setSelectedId(id);
  }




  return(
    <div className="lg:inline-flex grid bg-gray-100 rounded-lg m-2 items-center justify-center">
      
      <div>
        <div className="grid gap-2">
          {GOLF_EVENTS.map((item)=>(
            <div key={item.id} className=" flex gap-3 justify-between items-center p-1 m-2">

              <div className="flex  gap-4">
                <div className="relative bg-white inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-neutral-tertiary rounded-full">
                  <span className="font-medium text-body text-[#008854]">{item.placeholder}</span>
                </div>

                <div className="grid gap-1 items-center text-[#1f2937] ">
                  <h6 className="text-sm "> Title: {item.title}</h6>
                  <p className="text-xs"> Date: {item.dateTime}</p>
                </div> 

              </div>

              <div ref={menuRef as React.RefObject<HTMLDivElement>}>
                <FaEllipsisV onClick={() => handleOnclick(item.id)}  />
              </div>

              {isMenuOpen && selectedId===item.id && (
                <div ref={menuRef as React.RefObject<HTMLDivElement>} className="fixed bg-[#1f2937] bottom-0 left-0 w-full h-1/2 z-30 rounded-lg p-4 overflow-scroll">
                  <div className="flex gap-4 justify-end">
                    <FaShare className="w-6 h-6 bg-white rounded-full p-1 text-[#1f2937] " />
                    <MdClose onClick={() => handleOnclick(item.id)} className="w-6 h-6 bg-white rounded-full p-1 text-[#1f2937] " />

                  </div>

                  <div className="grid text-white gap-3 items-center pt-4">
                    <div className="flex justify-between">
                      <div className="grid">
                        <h1>{item.title}</h1>
                        <p className="text-xs">{item.dateTime}</p>
                      </div>

                      <div className="inline-flex gap-1 items-center text-[#F3B31A]">
                        <Star  />
                        <p>4.6</p>
                      </div>
                  
                    </div>

                    <div className="flex gap-2">
                      <button className="rounded-full text-xs bg-[#008854] p-2">Stableford</button>
                      <button className="rounded-full text-xs  bg-[#008854]  p-2" >All Handicaps</button>
                      <button className="rounded-full text-xs  bg-[#008854]  p-2">4 Rounds</button>
                    </div>


                    <div className="grid grid-cols-2 gap-4">
            
                      <PropertyBadge title="Host" text={item.host} Icon={MapIcon } />

                      <PropertyBadge title="Course" text={item.course} Icon={MdOutlineGolfCourse } />
                
                      <PropertyBadge title="Deadline" text={item.host} Icon={CalendarClock } />

                      <PropertyBadge title="Per Person" text="$1,500" Icon={MapIcon } />

                    </div>  

                    <div className="grid gap-3 p-2 rounded-lg bg-white">
                        <AvailabilityBadge spotsLeft={item.spotsLeft} totalSpots={item.totalSpots} />
                    </div> 

                    <div className="grid gap-4">

                     <p className="text-sm">Whats included</p>

                      <div className="grid grid-cols-3 gap-3">
                        <IncludeBadge text="Green Fees" />
                        <IncludeBadge text="Green Fees" />
                        <IncludeBadge text="Green Fees" />
                      </div>

                    </div>

                    <div className="flex gap-3 w-full items-center justify-between p-1">
                        <Button background="[#008854]" color="" Icon={CalendarCheck} text="Book" />
                        <Button background="white" color="[#1f2937]" Icon={FaFilePdf} text="Internary" />
                        {/* <Button background="[#F3B31A]" color="[#1f2937]" Icon={MdEmail} text="Inquire" />
                        <Button background="[#FAECCC]" color="[#1f2937]" Icon={Share2} text="Share" /> */}
                    </div>
                  </div>
            </div>
          )}

            </div>
        ))}
        </div>

      </div>

       <div className="p-4 m-2">
        <Calendar
         onChange={onChange}
         value={value}
         minDate={new Date(2026,8,1)} 
         tileContent = {CalendarTileContent}
        
        />
      </div>
    </div>
  )
}