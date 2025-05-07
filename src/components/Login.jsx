
import React, { use } from 'react';
import { Link, useLocation, useNavigate, useNavigation } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';

const Login = () => {
    const {logInUser} =use(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
  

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
                      
                       <label className="label">Email</label>
                       <input type="email" name='email' className="input" placeholder="Email" />
                       <br />
                       <label className="label">Password</label>
                       <input type="password" name='password' className="input pb-1" placeholder="Password" />
                       <div><a className="link link-hover">Forgot password?</a></div>
                       <button type='submit' className="btn btn-primary w-full mt-4 mb-4">Login</button>
       
                       <p>New To This Website !! <Link to="/register" className='text-blue-400 font-bold m-1'>Register</Link>Now</p>
                     </form>
                   </div>
                 </div>
               </div>
             </div>
       
       
    );
};

export default Login;