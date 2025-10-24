import { useEffect, useState } from "react"
import Desig from "./Desig"
const Home = () => {
    const [mydata,setmydata] = useState("Navsari");
    const [data,setdata] = useState({});
       const Serachclick = async () => {
       let Apidata = `https://api.openweathermap.org/data/2.5/weather?q=${mydata}&units=metric&appid=34c560412703abf5b565a97712bb3e54`;
       let fetchdata =  await fetch(Apidata);
       let realdata = await fetchdata.json();
       console.log(realdata);
       const { temp , pressure ,humidity} = realdata.main
       const { country , sunset} = realdata.sys
       const { speed } = realdata.wind
       const { name } = realdata
       const { main:Mood } = realdata.weather[0];
       const mydetails = {
        temp,
        pressure,
        humidity,
        country,
        sunset,
        speed,
        name,
        Mood,
       }
       setdata(mydetails);
       
    }
    useEffect(() => {
      Serachclick();
    },[])
    return(
     <>
      <div className='border-0 m-2 h-30 flex justify-center items-center'>
         <input type='search' 
         className='border-2 p-3 w-80 border-cyan-400 outline-0 text-blue-400'
         placeholder='Search City or State'
         value={mydata}
         onChange={(e) => setmydata(e.target.value)}
         /><button
         className='border-2 m-2 p-3 bg-cyan-400 text-white rounded-md cursor-pointer'
         onClick={() => Serachclick()}>Search</button>
      </div>
      <Desig data={data}/>
     </>
    )
}

export default Home