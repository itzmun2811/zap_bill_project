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
        <div>
            <form onSubmit={handleUpdateInformation}>
                <label className="label">Name</label>
                <input type="text" name='name' className="input" placeholder="Name" />
                <br />
                <label className="label">Photo</label>
                <input type="text" name="photo" className="input" placeholder="PhotoURL" />
                <br />
                <button type='submit' className="btn btn-primary w-full mt-4 mb-4">Update</button>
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