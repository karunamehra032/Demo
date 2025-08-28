import { useState } from "react"



export default function RegisterPage() {
  const [name,setname]=useState("");
  const handlesubmit=(e)=>{
   e.preventDefault();
   alert("form submitted with" + name);

  }
  return (
    <div>
         hello 
        <form onSubmit={handlesubmit}>
          <input type="text"  value={name} onChange={e.target.value}  />
          <button type="submit"> Submit</button>
        </form>
    </div>
  )
}