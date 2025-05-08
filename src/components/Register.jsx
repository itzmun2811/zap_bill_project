import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';
import { CgGoogle } from 'react-icons/cg';
import { GrGoogle } from 'react-icons/gr';
import { updateProfile } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';


const Register = () => {

   const {createUser,user,googleSignIn,error,setError}=use(AuthContext);
   const [success,setSuccess] = useState(false);
   const location = useLocation();
   const navigate = useNavigate();

   console.log(location?.state)


    const handleSignUp = (e)=>{
     e.preventDefault();
     const name = e.target.name.value;
     const photo = e.target.photo.value;
     const email = e.target.email.value;
     const password = e.target.password.value;
     const validPassword = /^(?=.*[a-z])(?=.*[A-Z]).{6,}/;
     setSuccess(false);
     setError("");

      if (!validPassword.test(password)){
       setError("Password must have one Uppercase,one Lowercase and length 6 or more")
       return;
      }
     createUser(email,password)
     .then(result=>{
       console.log(result.user)
       setSuccess("successfully resistererd!!")
       navigate(location?.state || "/");
        // Swal.fire({
        //     title: " Hooray! You've successfully registered. Let's get started!!!",
        //     icon: "success",
        //     draggable: true});

            const profile = {
                displayName : name,
                photoURL : photo
            }
            updateProfile(auth.currentUser,profile)
            .then(result=>{
                console.log(result)
                alert("Your Profile has been updated")
            })
            .then(error=>{
                
             console.log(error);
            })

           
        


     })
   
      
       
       
    
     .catch(error=>{
        const errorMessage = error.message;
        setError(errorMessage);
     })
    }


    const handleGoogleSignUp =()=>{
        googleSignIn()
        .then(result=>{
          console.log(result.user)
          navigate(location?.state || "/");
        })
        .catch(error=>{
          console.log(error)
        })
    }
    return (
        <div className="w-11/12 mx-auto bg-base-200 ">
        <div className=" flex flex-col items-center justify-center p-9 ">
          
          <div className=" bg-base-100  shadow-2xl ">
            <div className="card-body p-4 flex flex-col mb-3">
            <h1 className='font-title font-semibold
             text-3xl text-center mt-2 pt-2'>Register Here</h1>
              <form onSubmit={handleSignUp}>
                <label className="label">Name</label>
                <input type="text" name='name' className="input" placeholder="Name" />
                <br />
                <label className="label">Photo</label>
                <input type="text" name="photo" className="input" placeholder="PhotoURL" />
                <br />
                <label className="label">Email</label>
                <input type="email" name='email' className="input" placeholder="Email" />
                <br />
                <label className="label">Password</label>
                <input type="password" name='password' className="input" placeholder="Password" />
                <button type='submit' className="btn btn-primary w-full mt-4 mb-4">Register</button>

                <p>Already have an account? <Link to="/login" className='text-blue-400 font-bold m-1'>Login</Link>Now</p>
                
                <p className='border-t text-center my-2'>Or</p>
                <div className='flex items-center justify-center'>
                <button onClick={handleGoogleSignUp} className="btn  bg-white text-black border-[#e5e5e5]">
                <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                                 Sign Up with Google
</button>
                </div>
              </form>

              {error && <p className=' w-[250px] text-red-500'>
                    {error}
                 </p>
              }
              {
                success && <p className='w-[80px] text-green-600'>
                {error}
             </p>
              }
            </div>
          </div>
        </div>
      </div>


    );
};

export default Register;