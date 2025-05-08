
import React, { use, useRef } from 'react';
import { Link, useLocation, useNavigate, useNavigation } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';

const Login = () => {
    const {logInUser,googleSignIn,error,setError} =use(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const emailRef =useRef();
  

        const handleLogIn = (e)=>{
            e.preventDefault();
            const email = e.target.email.value;
            const password = e.target.password.value;
            logInUser(email,password)
            .then(result=>{
                console.log(result.user);
                 Swal.fire({
            title: " Welcome! You've logged in successfully.",
            icon: "success",
            draggable: true});
                navigate(location?.state || "/")
         
             })
             .catch(error=>{
                console.log(error)
                const errorMessage = error.message;
        setError(errorMessage);
             })

           }

           const handleGoogleSignIn =()=>{
          googleSignIn()
          .then(result=>{
            console.log(result.user)
            navigate(location?.state || "/");
          })
          .catch(error=>{
            console.log(error)

          })
           }
           const handleForgetPassword=()=>{
           const email =emailRef.current.value;
           sendPasswordResetEmail(auth,email)
           .then(result=>{
            console.log(result);
            alert("password reset email sent!!")
          })
          .catch(error=>{
            console.log(error)
          })
           }
           return (
               <div className="w-11/12 mx-auto bg-base-200 ">
               <div className=" flex flex-col items-center justify-center p-9 ">
                 <div className=" bg-base-100  shadow-2xl ">
                   <div className="card-body p-9 flex flex-col">
                   <h1 className='font-title font-semibold
             text-3xl text-center mt-2 pt-2'>Please Log IN</h1>

                     <form onSubmit={handleLogIn}>
                      
                       <label  className="label">Email</label>
                       <input type="email" ref={emailRef} name='email' className="input" placeholder="Email" />
                       <br />
                       <label className="label">Password</label>
                       <input type="password" name='password' className="input pb-1" placeholder="Password" />
                       <div onClick={handleForgetPassword}><a className="link link-hover">Forgot password?</a></div>
                       <button type='submit' className="btn btn-primary w-full mt-4 mb-4">Login</button>
       
                       <p className=' text-center my-1'>Or</p>
                <div className='flex items-center justify-center'>
                <button onClick={handleGoogleSignIn} className="btn  bg-white text-black border-[#e5e5e5]">
                <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                                 Login with Google
</button>
                </div>


                       <p className='border-t mt-2 pt-2'>New To This Website !! <Link to="/register" className='text-blue-400 font-bold m-1 border-b'>Register</Link>Now</p>
                       
              
                     
                     </form>
                    <Link to="/" className='mx-auto mt-3'>
                    <button className='btn btn-primary '>
                        Go Back To Home
                     </button>
                    </Link>

                    {error && <p className=' w-[250px] text-red-500'>
                    {error}
                 </p>
              }
                   </div>
                 </div>
               </div>
             </div>
       
       
    );
};

export default Login;