import React, {useState} from 'react';
import './Login.css'

const Login = () => {
    const [data, setData] = useState({email: "", password: ""});
     return(
        <div className='auth'>
            <h2>Login</h2>
            <input type="email" placeholder='Email' onChange={(e) => setData({...data, email: e.target.value})} /> 
            <input type='password' placeholder='Password' onChange={(e) => setData({...data, password: e.target.value})} /> 
            <button>Login</button>
        </div>
     );
};

export default Login;