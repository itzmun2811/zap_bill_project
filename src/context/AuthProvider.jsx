import React, { useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';

const AuthProvider = ({children}) => {
   const [user,setUser] =useState(null);

    const createUser =(email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password);
    
    }
    const logInUser =(email,password)=>{
        return signInWithEmailAndPassword (auth,email,password)
    }
    onAuthStateChanged(auth,(currentUser)=>{
        if(currentUser){
        console.log("user is here",currentUser);
        setUser(currentUser);
        }
        else{
      console.log("no user found")
        }
    })
    
    const userInfo ={
     user,
     createUser,
     logInUser,

    }
    return (
        <AuthContext value={userInfo}>
        {children}
        </AuthContext>
    );
};

export default AuthProvider;