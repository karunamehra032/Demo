import { useState } from "react";

export default function Text(){
   const [text,setText]=useState("");
   const handleclick=()=>{
      alert("you click button");
   }
   const handlechange=(e)=>{
  setText(e.target.value);
   }
   return(

    <>
    <p>using onclick event</p>
    <button onClick={handleclick}>Click me!</button>

     <p>using onchange event</p>
    <p>  Typing:{text}</p>
    <input type="text" onChange={handlechange} />
    </>
   )

}