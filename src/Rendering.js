import React from 'react'

export default function rendering() {
    const loggedIn = true 
    // function greet(){
    //     if(loggedIn == true){
    //         return "wellcome"
    //     }
    //     else{
    //         return <h1> Please login </h1>
    //     }
    // }
  return (
    <div>
      <h1>{loggedIn?"Wellcome":"Please login"}</h1>
    </div>
  )
}
