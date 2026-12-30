import React, { useEffect } from 'react'

export default function UseEffect() {
    const[conut, setCount] = useState(0)
    // useEffect(()=>{
    //     console.log("use effect")
    // },[count])

    useEffect(()=>{
        const interval = setInterval(()=>{
            console.log("count"+ count)
            setCount(prev => prev+1)
        },1000)
        return () => clearInterval(interval)
    },[]
        
    })
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>setCount(count+1)}>increase</button>
    </div>
  )
}
