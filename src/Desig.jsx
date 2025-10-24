import React, { useEffect, useState } from 'react'

const Desig = ({data}) => {
   const [icon,seticon] = useState("");
   const { temp , pressure, humidity, country, speed , name , Mood , sunset} = data;
   let suntime = sunset;
       let fulltile = new Date(suntime * 1000);
       let myreal = ` ${fulltile.getHours()} : ${fulltile.getMinutes()}`;

       useEffect(() => {
          if(Mood){
            switch (Mood) {
               case "Clouds": seticon("fa-solid fa-cloud text-9xl text-white"); 
                  break;
                case "Haze": seticon("fa-solid fa-smog text-9xl text-white"); 
                  break;
                  case "Clear": seticon("fa-solid fa-cloud-sun text-9xl text-white"); 
                  break;
                  case "Rain": seticon("fa-solid fa-cloud-rain text-9xl text-white"); 
                  break;
               default:
                  break;
            }
          }
       },[Mood])
  return (
   <>
      {/* Card */}
      <div className='border-0 h-140  bg-blue-300 shadow-2xl'>
            <div className='border-0 h-70 flex justify-center items-center'>
               <i className={icon}></i>
            </div>
            {/* Details */}
            <div className='border-0 h-35 flex justify-evenly items-center-safe bg-black flex-wrap'>
                  <div className='border-0 w-50 h-30 bg-black flex justify-center items-center text-5xl rounded-2xl'>
                      <span className='text-white'>{temp} &deg;</span>
                  </div>
                  <div className='border-0 w-80 h-30 bg-black flex justify-center items-center rounded-2xl flex-wrap'>
                       <span className='text-5xl text-white'>{Mood}</span>
                       <span className='p-2 text-white'>{name},{country}</span>
                  </div>
                  <div className='border-0 w-50 h-30 bg-black flex justify-center items-center text-3xl p-4 rounded-2xl'>
                     <span className='text-white'>{new Date().toDateString()}</span>
                  </div>
            </div>
            <div className='border-0 h-35 flex justify-evenly items-center text-white bg-cyan-400'>
                     <div className='border-0 w-60 h-30 flex justify-center items-center text-2xl'>
                          <i className="fa-solid fa-sun"></i><span>Sunset</span><br />
                          <span>,{myreal}</span>

                     </div>
                     <div className='border-0 w-60 h-30 flex justify-center items-center text-2xl'>
                           <i className="fa-solid fa-water"></i>
                           <span>{humidity},</span>
                            <span>humidity</span>
                     </div>
                     <div className='border-0 w-60 h-30 flex justify-center items-center text-2xl'>
                            <i className="fa-solid fa-cloud-showers-water"></i>
                            <span>Pressure</span><br />
                            <span>,{pressure}MM</span>
                     </div>
                     <div className='border-0 w-60 h-30 flex justify-center items-center text-2xl'>
                            <i className="fa-solid fa-wind"></i>
                            <span>Wind</span>
                            <span>,{speed}</span>
                     </div>
            </div>
      </div>
   </>
  )
}

export default Desig
