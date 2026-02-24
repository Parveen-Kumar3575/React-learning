




function App() {
  
  let injectVar = "By Parveen Kumar"
  /*
  ye hum inject kr skte hai , ye js k ${} jaisa hai but iss hum "evauled Expression" bolte hai kyuki isme expression nahi 
  bas final output(evaluated expression) ata hai isme if else vgerah nahi kr skte but uska output daalte hai 

  logical reason : at the end React.createElement object me hi convert hoga aur wo last para injected variables ka leta hai 
  aur fir object banta hai to last para me hum bas variable send krte hai na ki ifelse vgerah 
  */

  return (
    <>

      <h1>This is variable {injectVar}</h1>
     
      </>
  )
}

export default App
