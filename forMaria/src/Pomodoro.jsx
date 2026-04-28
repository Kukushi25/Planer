import { useState, useEffect } from "react";

export default function Pomodoro(){
    const[ time, setTime ] = useState(0)
    const [ start, setStart ] =   useState(false)

    let seconds = ("0" + (Math.floor((time / 1000) % 60) % 60)).slice(-2);  
    let minutes = ("0" + Math.floor((time / 60000) % 60)).slice(-2);

    useEffect(() => {
        let interval = null;
        if (start && time > 0) {
            interval = setInterval(() => {
                setTime(prevTime => {
                    const newTime = Math.max(0, prevTime - 10);
                    if (newTime === 0) {
                        setStart(false);
                    }
                    return newTime;
                });
            }, 10);
        } else {
            clearInterval(interval);
        }
        return () => {
            clearInterval(interval);
        }
    }, [start, time]);

    return(
        <div className="Timer">
            
            <div className="PM">
                    <button onClick={()=> setTime(prevTime=> prevTime +  60000)} >Min+</button>
                    <button onClick={()=> setTime(prevTime => prevTime + 1000)}>Sec+</button>
                    <button onClick={()=>setTime(prevTime=> prevTime -  60000)} >Min-</button>
                    <button onClick={()=>setTime(prevTime => prevTime - 1000)} >Sec-</button>  
            </div>

            <div className="Time"  translate="no">{minutes}:{seconds}</div>

            <div className="Buttons">
               <button onClick={()=> setStart(true)}>Start</button>
                <button onClick={()=> setStart(false)}>Stop</button>
                <button onClick={() => {setStart(false); setTime(0)}}>Reset</button> 
            </div>
            

        </div>
    )
}