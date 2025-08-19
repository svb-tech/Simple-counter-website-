import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  let [counterVisible,setCounterVisible]=useState(true);
  useEffect(function(){
    setInterval(function(){
      setCounterVisible(c=>!c)
    },5000)
  },[])
  return <div> 
  {counterVisible ? <Counter></Counter>:null}
  </div>
}

function Counter(){ // component

  const [count,setCount]=useState(0);
  // function increaseCount()
  // {
  //   setCount(count+1);
  // }
  // function decreaseCount()
  // {
  //   setCount(count-1);
  // }
  // function resetCount()
  // {
  //   setCount(0);
  // }
 console.log("counter");
  useEffect(function(){
    console.log("on mount");
   let clock= setInterval(function(){
    console.log("from inside interval");
    setCount(count=>count+1);  },1000)

    return function()
    {
      console.log("on unmount");
      clearInterval(clock)
    }
  },[]);


  return <div>
    <h1 id="text">{count}</h1>
    {/* <button onClick={increaseCount}>Increase counter</button>
    <button onClick={decreaseCount}>Decrease counter</button>
    <button onClick={resetCount}>Reset count er</button> */}
    
      </div>
}
export default App
