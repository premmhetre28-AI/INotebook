import {React,useState} from 'react'
import { useNavigate } from 'react-router-dom';

function Login(props) {
    const navigate = useNavigate();
    const [user, setuser] = useState({ email:"", password:"" })
    const onChange = (e) => {
        setuser({ ...user, [e.target.name]: e.target.value })
    }
    const handlesubmit = async (e) => {
        e.preventDefault()
        const response = await fetch('http://localhost:3001/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email:user.email, 
                password:user.password
            })
        })
        let data = await response.json()
        if(data.success){
            localStorage.setItem("token",data.auth_token)
            navigate('/')
            props.showAlert("Login successfully","success")
        }
        else{
            props.showAlert("Invalid credential","danger")
        }
    }
    return (
        <div className="container">
            <h1>Login to continue iNotebook</h1>
            <form onSubmit={handlesubmit}>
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

export default Login
