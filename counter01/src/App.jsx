import {useState} from "react"
// react is called react because it reacts on variable updation , this behaviour is considered very reactive.

// jaise wo counter wala example lete hai :-
// kaam to js se b ho jata , but socho har single line me counter variable ho aur hmesha change ho kisi b button se click krne se
// to aese to hum simple js me refernce krte rete aur bohot complex ho jata 
// hum simple variable agr use kare to wo change to hoga but wo UI me render nahi krega

// but react ne isss jaise kaam ko kaafi simple bana dia , jisse UI bina reference k change hota hai 
// react ne aese kuch methods die jinhe hooks kaha gaya , jisse UI me direct changes ho jayenge 
// UI updation ko react control krta hai 


// USESTATE HOOK 
// syntax : useState(default value)
// jaise hi iska setter function value ko set krta hai react ko pata lagta hai ki ab react krna hai , aur wo value ko UI me update 
// kr deta hai 

// **** isme counter ek variable hai aur setCounter ek function hai jab setCounter call hota hai tab UI re-render hota hai aur values update 
// hoti hai , normal function toh just call hoga value change hogi but UI re-render nahi hoga but setCounter se UI re-render hoga


function App() {
  
  let [counter,setCounter] = useState(10)
  function increase(){
    if(counter < 20){
      setCounter(counter+1)
    }
  }

  function decrease(){
    if(counter >0){
      setCounter(counter -1)
    }
  }

  return (
    <>
      <h1>This is counter : {counter}</h1>
      <button type="button" onClick={increase}>Increment : {counter}</button>
      <button type="button" onClick={decrease}>decrement : {counter}</button>
      <p>Footer : {counter}</p>
    </>
  )
}

export default App
