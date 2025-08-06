import React, { createContext, useReducer,useEffect } from "react";
import Cookie from 'js-cookie'


let initialState = {
  isLoading:true,
  isAuthenticated:false,
};

const AuthUserContext = createContext(initialState);

let reducer = (state, action) => {
  switch (action.type) {
    case "setUserSettings":
      return { ...state,isAuthenticated:true, isLoading: false, userSettings: action.payload };
    case "clearSettings": 
      return initialState;
    case 'stopLoading':
        return {
          ...state,
          isLoading: false,
        };
    default: 
      return initialState;  
  }
};

const AuthUserProvider = ({ children }) => {
  let [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const loadUser=async ()=>{
      const result = Cookie.get()
    
      const isEmpty = Object.keys(result).length === 0;
      if(!isEmpty){
        const userData={
          
          isLoading:false,
          isAuthenticated:true
      }
        dispatch({ type: 'setUserSettings', payload: userData })
      }else{
        dispatch({ type: 'stopLoading'})
      }
    
    }
    loadUser()
    
  }, [])
  

  let value = { state, dispatch ,userName:state.userSettings?.userName,isLoading:state?.isLoading,isAuthenticated:state?.isAuthenticated};

  return <AuthUserContext.Provider value={value}>{children}</AuthUserContext.Provider>;
};

export {AuthUserContext, AuthUserProvider};