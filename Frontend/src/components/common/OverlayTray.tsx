// interface TrayProps{
//     title: string;
// }


// export default function OverlayTray(){

//     return(
//          <div ref={menuRef as React.RefObject<HTMLDivElement>} className="fixed bg-[#1f2937] bottom-0 left-0 w-full h-1/2 z-30 rounded-lg p-4">
//                 <div className="grid text-white gap-3 items-center pt-4">
//                   <div className="flex justify-between">
//                     <div className="grid">
//                       <h1>{item.title}</h1>
//                       <p className="text-xs">{item.dateTime}</p>
//                     </div>

//                     <div className="flex gap-1 items-center">
//                       <Star />
//                       <p>4.6</p>
//                     </div>
                  
//                   </div>

//                   <div className="flex gap-2">
//                     <button className="rounded-full text-xs">Stableford</button>
//                     <button className="rounded-full text-xs" >All Handicaps</button>
//                     <button className="rounded-full text-xs">4 Rounds</button>
//                   </div>



//                   <div className="grid gap-1 p-2">
//                      <p> Host</p>
//                      <p> {item.host}</p>
//                   </div>

//                   <div className="flex justify-between m-2">
//                      <p>Spots Left:</p>
//                      <p> {item.spotsLeft}</p>
//                   </div>
                 
//                  <div className="flex justify-between m-2">
//                      <p>Book</p>
//                      <p> {item.spotsLeft}</p>
//                   </div>

//                   <div className="flex justify-between m-2">
//                      <p>Set Reminder</p>
//                      <p> {item.spotsLeft}</p>
//                      <span><AlarmCheckIcon /></span>
//                   </div>

//                   <div className="flex justify-between  m-2">
//                      <input type="text" className="bg-green-100" />
//                      <span><AlarmCheckIcon /></span>
//                   </div>
                  
                  
                  
//                 </div>
//               </div>
//     )
// }