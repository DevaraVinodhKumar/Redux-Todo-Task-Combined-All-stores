import React from 'react'
import { Login } from './Login';
import { useSelector } from 'react-redux';

//if we don't pass  children here, the children component will not support in MainRoutes
export const PrivateRoute = ({children}) => {
  const auth = useSelector((store) => store.AuthReducer.isAuth);
  return auth ? children : <Login/>
}
