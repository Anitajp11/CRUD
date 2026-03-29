import React,{useState,useEffect} from "react";
function App(){
  const[count,setCount]=useState(0);
  useEffect(()=>{
    console.log("useeffect");
  },[count]);
  return(
    <div>
      <h1>
        count:"{count}"
      </h1>
      <button onClick ={() => setCount(count+1)}> Increment</button>
    </div>
  );
}export default App;