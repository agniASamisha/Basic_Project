import React, { useState } from 'react'
import './Form.css'
const Form_validation = () => {

     const [data, setData] = useState({
        name: "",
        email: "",
        phone: "",
    })

    const [isSubmitting, setIsSubmitting] = useState(false)
    const handleData = (e) => {
        const { name, value } = e.target;
        setData({ ...data, [name]: value })
    }

    const handleForm = async (e) => {
        e.preventDefault();

        if (!data.name.trim()) {
            alert("Enter name")
            return
        }
         if (!data.email.trim()) {
            alert("Enter email")
            return
        }

          const num = /^[0-9]{10}$/
        if(!num.test(data.phone)){
           let len = (data.phone).length
           console.warn(len)
           len > 10 ?  alert("minimum 10 digit only") :  alert("maximum 10 digit only")
            return
        }                   
         setIsSubmitting(true)

        setTimeout(() => {
            alert("form Submitted successfully")
            setIsSubmitting(false)
            setData({
                name: "",
                email: "",
        phone: "",
            })
        }, 1000)
    }
    
  return (
     <div className="col form">
       <form onSubmit={handleForm}>
        <h2 className='heading'>Form Validation</h2>
           
            <input type="text" className="taskInput" name="name" placeholder="Name.." value={data.name} onChange={handleData}/>
            <input type="text" className="taskInput" name="email" placeholder="Email.." value={data.email} onChange={handleData}/>
            <input type="text" className="taskInput" name="phone" placeholder="Phone.." value={data.phone} onChange={handleData}/>
            <div>
              <button type='submit' className="push" disabled={isSubmitting}> {isSubmitting? "submiting....": "submit"}</button>
            </div>
            </form>
    </div>
  )
}

export default Form_validation
