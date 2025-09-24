import React, { useEffect, useState }  from 'react'

const Clock = () => {


    const [time, setTime] = useState({
        hrs : "00",
        min : "00",
        sec : "00",
        period : "AM"
    })

    useEffect(()=>{
        const updateTime = () =>{
            const currentTime = new Date();
            let hr = currentTime.getHours();
            let min = currentTime.getMinutes();
            let sec = currentTime.getSeconds();
            let period = hr >= 12 ? "PM" : "AM";

            hr = hr % 12 || 12

            setTime({
                hrs:hr < 10 ? "0"+ hr : hr.toString(),
                min:min < 10 ? "0"+ min : min.toString(),
                sec:sec < 10 ? "0"+ sec : sec.toString(),
                period:period
            })
        }

        updateTime()
        const timer = setInterval(updateTime,1000);
        return () => clearInterval(timer)

    },[])

  return (
    <div className='col'>
      {/* <h1>Clock</h1> */}

       <span>{time.hrs}</span>
      <span>:</span>
      <span>{time.min}</span>
      <span>:</span>
      <span>{time.sec}</span>
      <span>  </span>
      <span>{time.period}</span>
    </div>
  )
}

export default Clock
