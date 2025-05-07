import React, { use } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';

const Register = () => {

   const {createUser,user}=use(AuthContext);
   const location = useLocation();
   const navigate = useNavigate();


    const handleSignIn = (e)=>{
     e.preventDefault();
     const name = e.target.name.value;
     const photo = e.target.photo.value;
     const email = e.target.email.value;
     const password = e.target.password.value;
     createUser(email,password)
     .then(result=>{
        console.log(result.user);
        Swal.fire({
        title: " Hooray! You've successfully registered. Let's get started!!!",
        icon: "success",
        draggable: true})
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
            <div className="card-body p-4 flex flex-col mb-3">
            <h1 className='font-title font-semibold
             text-3xl text-center mt-2 pt-2'>Register Here</h1>
              <form onSubmit={handleSignIn}>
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
              </form>
            </div>
          </div>
        </div>
      </div>


    );
};

export default Register;