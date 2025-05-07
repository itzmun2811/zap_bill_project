import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';

const AuthProvider = ({children}) => {
   const [user,setUser] =useState(null);
   const [loading,setLoading] = useState(true);
   const [balance,setBalance] = useState(10000);

    const createUser =(email,password)=>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,password);

    
    }
    const logInUser =(email,password)=>{
        setLoading(true);
        return signInWithEmailAndPassword (auth,email,password)
    }
    const signOutUser=()=>{
       return signOut(auth);
    }
    
  useEffect(()=>{
    const unSubscribe= onAuthStateChanged(auth,(currentUser)=>{
        if(currentUser){
        console.log("user is here",currentUser);
        setUser(currentUser);
        setLoading(false);
        }
        else{
      console.log("no user found");
        }
        return ()=>{
            unSubscribe();
        }
    })
    
  },[]) 
    const userInfo ={
     user,
     loading,
     balance,
     setBalance,
     setUser,
     createUser,
     logInUser,
     signOutUser

    }
    return (
        <AuthContext value={userInfo}>
        {children}
        </AuthContext>
    );
};

export default AuthProvider;