import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';

const UpdateProfile = () => {
    const {updatedName,setUpdatedName,setUpdatedPhoto ,updatedPhoto}=use(AuthContext);

    const handleUpdateInformation=(e)=>{
        e.preventDefault();
        const name = e.target.name.value;
        const photo = e.target.photo.value;
        setUpdatedName(name);
        setUpdatedPhoto(photo);}

    return (
        <div className='mx-auto w-11/12 mt-8 mb-8'>
            <h1 className="font-title font-semibold text-xl md:text-3xl text-center mt-2 pt-2">
          Update Profile
        </h1>
            <form onSubmit={handleUpdateInformation}>
                <label className="label">Name</label>
                <input type="text" name='name' className="input" placeholder="Name" />
                <br />
                <label className="label">Photo</label>
                <input type="text" name="photo" className="input" placeholder="PhotoURL" />
                <br />
                <button type='submit' className="btn btn-primary  mt-4 mb-4">Update</button>
                </form>
               
        </div>
    );
};

export default UpdateProfile;


 //  const profile = {
    //     displayName:name,
    //     photoURL :photo
    //  }
        // updateProfile(user,profile)
        //             .then(result=>{
        //                 console.log(result)
        //                 setUpdatedName(result.user.displayName)
        //                 alert("Your Profile has been updated")
        //             })
        //             .then(error=>{
                        
        //              console.log(error);
        //             })