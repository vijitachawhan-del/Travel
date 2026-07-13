import React , {useState} from 'react';
import './Login.css';

const Signup = () => {
    const [data, setData] = useState({name: "", email: "", password: ""});
    return(
        <div className='auth'>
          <h2>Signup</h2>

          <input placeholder='Name' onChange={(e) => setData({...data, name:e.target.value})}/>

          <input placeholder='Email' onChange={(e) => setData({...data, email:e.target.value})} />

          <input type='password' placeholder='password' onChange={(e) => setData({...data, password:e.target.value})} />

          <button>Signup</button>

        </div>
    );
};

export default Signup;