import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';

const AuthProvider = ({children}) => {
   const [user,setUser] =useState(null);
   const [loading,setLoading] = useState(true);
   const [balance,setBalance] = useState(10000);
   const [error,setError] = useState('');
   const [updatedName,setUpdatedName]=useState(null);
   const [updatedPhoto,setUpdatedPhoto]=useState(null);
   const googleProvider = new GoogleAuthProvider();

    const createUser =(email,password)=>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,password);
    }
    const logInUser =(email,password)=>{
        setLoading(true);
        return signInWithEmailAndPassword (auth,email,password)
    }
    const signOutUser=()=>{
        setLoading(true);
       return signOut(auth);
    }
    const googleSignIn =()=>{
        setLoading(true);
       return signInWithPopup(auth,googleProvider);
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
     signOutUser,
     googleSignIn,
    error,
    setError,
    updatedName,setUpdatedName,
    updatedPhoto,setUpdatedPhoto
    }
    return (
        <AuthContext value={userInfo}>
        {children}
        </AuthContext>
    );
};

export default AuthProvider;