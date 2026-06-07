import {React,useState} from 'react'
import { useNavigate } from 'react-router-dom';

export default function Signup(props) {
  const navigate = useNavigate();
    const [user, setuser] = useState({name:"", email:"", password:"" })
    const onChange = (e) => {
      setuser({ ...user, [e.target.name]: e.target.value })
    }
    const handlesubmit = async (e) => {
      e.preventDefault()
      const response = await fetch('http://localhost:3001/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name:user.name,
          email:user.email, 
          password:user.password
        })
      })
      let data = await response.json()
      if(data.success){
        localStorage.setItem("token",data.auth_token)
        navigate('/login')
        props.showAlert("Account created successfully","success")
      }
      else{
        props.showAlert("Invalid credential","danger")
      }
  }

  return (
    <div className="container">
      <h1>Create an account to continue iNotebook</h1>
      <form onSubmit={handlesubmit}>
        <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input type="text" className="form-control" id="name" name="name" onChange={onChange} />
        </div>
        <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" className="form-control" id="email" name="email" aria-describedby="emailHelp" onChange={onChange} />
            <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
        </div>
        <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" id="password" name="password" onChange={onChange} />
        </div>
        <button type="submit" className="btn btn-primary" >Submit</button>
      </form>
    </div>
  )
}
