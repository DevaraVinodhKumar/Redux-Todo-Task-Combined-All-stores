import axios from 'axios';
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { loginFailureAction } from '../redux/authentication/action';
import { loginSuccessAction } from '../redux/authentication/action';
import { loginRequestingAction } from '../redux/authentication/action';


export const Login = () => {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const dispatch = useDispatch();

  //Login in function
  const handleLogin = () => {
    const userData = {
        email,
        password,
    }
    //dispatch for loading
    dispatch(loginRequestingAction())
    //Email : eve.holt@reqres.in
    //Password : Eny thing eg: (123456)
    axios.post("https://reqres.in/api/login",userData)
    .then((response) => {
        //store to data
        dispatch(loginSuccessAction(response.data.token))
        console.log(response.data);
    }).catch((error) => {
        //store to data
        dispatch(loginFailureAction())
        console.log(error)
    });

    //Second Option
    //Directly storing into redux store
  }

  return (
    <div>
        <h1>Login</h1>
        <label htmlFor="">Email : </label>
        <input type="email" placeholder='email' value={email} onChange={(event) => setEmail(event.target.value)}/> <br />
        <label htmlFor="">Password :</label>
        <input type="password" placeholder='password' value={password} onChange={(event) => setPassword(event.target.value)}/> <br />
        <button onClick={handleLogin}>Login</button>
    </div>
  )
}
