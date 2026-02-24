import {useForm } from 'react-hook-form'
import './App.css'

function App() {
  
  const {
    register,
    handleSubmit,
    watch,
    formState : {errors,isSubmitting}
  } = useForm()

async function onSubmit(data){
  await new Promise((resolve) => 
    setTimeout(resolve, 5000)
  )

  console.log(data)
}


  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="">First Name</label>
          <input type="text" {...register("firstName", {required : true,
            minLength : {
              value : 5,
              message : "Minimum length must be 5"
            }
          })}/>
          <p>{errors.firstName && errors.firstName.message}</p>
          
        </div>
        <div>
          <label htmlFor="">Second Name</label>
          <input type="text" {...register("secondName")}/>
          
        </div>
        <div>
          <label htmlFor="">Last Name</label>
          <input type="text" {...register("lastName")}/>
        
        </div>
        <div>
          <button type="submit" disabled={isSubmitting}>Submit</button>
        </div>
      </form>
    </>
  )
}

export default App
