import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import App from './App.jsx'

function El1(){
  return (
    <>
      <h1>This is Element 1</h1>
      <a href="https://google.com" target="_blank">This is el 1 Link ! </a>
    </>
  )
}


// jaisa humne dekha ki js me behind the scene kaise ye element create hota hai type,props,children element ko use krke jaise :-
const reactElement = {
    type : "a",
    props : {
        href : "https://google.com",
        target : "_blank"
    },
    children : "Click here to visit google ! "
}

// agr hum isko aese pass kre <reactElement /> to ye nahi chalega kyuki ye ek tareeke se function call hua reactElement() ki trah
// jabki ye ek object hai , hum isko direct "reactElement"  ki trah b ni lik skte kyuki hume nahi pata ki behind the scene jis
//object me render convert krega uska actual keys k kya naam hai 

// ***** at the end render function hmare pass kiye hua html ko object me convert krta hai 

let anotherElement = <a href="https://google.com" target="_blank">This is another element</a>
// it can be pass in render by simply writing "anotherElement" it will also be converted in object
// but not object directly can be pass because we dont know the exact keyNames of object in which it converts the passed elements



//Now the object that can be pass in render has special syntax and it has .createElement() func which accpet para which is func of React Library
// to create that object :- React.createElement(type,attributes,text,injected evaluated variables)

let injectedVar = "Injected variable"
 

let finalObject = React.createElement("a",
                                      {href : "https://google.com", target : "_blank"},
                                      "This is final object ",
                                      injectedVar
                                      )

createRoot(document.getElementById('root')).render(
  
  finalObject
)


// acha hume El1 ko El1() ki trah b lik skte hai but sirf render function me kisi aur jaise app.jsx vgerah wali file me nahi 
// although its not a good practice because it can confuse others.