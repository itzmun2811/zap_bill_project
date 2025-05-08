import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { IoStar } from "react-icons/io5";

import img1 from "../assets/review1.jpg"
import img2 from "../assets/review2.jpeg"
import img3 from "../assets/review3.jpeg"
import img4 from "../assets/review4.jpg"
import img5 from "../assets/review5.jpg"
import img6 from "../assets/img7.avif"

const Reviews = () => {
 
    return (
        <div>
             <div className='shadow w-11/12 mx-auto text-center p-3 bg-base-300'>
             <h1 className='border-b text-orange-600 p-1 shadow mt-2'>--What Our Client Says--</h1>
             <h1 className='text-2xl font-bold border-b mb-8 p-2'>Testimonials</h1>
             </div>
           
            <div>



            <Swiper
  modules={[Navigation,Pagination]}
  spaceBetween={30}
  slidesPerView={1}
  navigation
  pagination={{clickable: true}}

  className=" w-3/4 md:w-2/5 mx-auto mt-10 pt-8 mb-14 pb-16 "
> 

 
    


    <SwiperSlide>
        
                <div className='rounded-xl shadow p-8 pb-12 bg-gradient-to-tl from-gray-500 to-white mx-auto flex flex-col justify-center items-center'>
             <div>
             <div className="avatar">
  <div className="w-24 rounded-full mb-4">
    <img src={img1}/>
  </div>
</div>
             </div>

               <div className='text-center '>
               <h1 className='text-purple-800  font-bold'>Sarah Malik</h1>
              <p className='text-teal-800 font-bold text-center '>
              "This app completely changed the way I
               handle monthly bills. I never miss a due date anymore!
               Highly recommended for anyone who struggles to stay organized.",

              </p>
                <div className='flex gap-2 justify-center items-center'>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                </div>
               </div>
                </div>
    
            
       
</SwiperSlide>
    <SwiperSlide>
        
                <div className='rounded-xl shadow p-8 pb-12 bg-gradient-to-tl from-gray-500 to-white mx-auto flex flex-col justify-center items-center'>
             <div>
             <div className="avatar">
  <div className="w-24 rounded-full mb-4">
    <img src={img4}/>
  </div>
</div>
             </div>

               <div className='text-center '>
               <h1 className='text-purple-800  font-bold'>David Kim</h1>
              <p className='text-teal-800 font-bold text-center '>
              "Simple, effective, and efficient. It does exactly what it promises. I've tried many billing apps before, but none felt as reliable or easy to use as this one.
               It's a solid solution for busy users."

              </p>
                <div className='flex gap-2 justify-center items-center'>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
              
                </div>
               </div>
                </div>
    
            
       
</SwiperSlide>
    <SwiperSlide>
        
                <div className='rounded-xl shadow p-8 pb-12 bg-gradient-to-tl from-gray-500 to-white mx-auto flex flex-col justify-center items-center'>
             <div>
             <div className="avatar">
  <div className="w-24 rounded-full mb-4">
    <img src={img2}/>
  </div>
</div>
             </div>

               <div className='text-center '>
               <h1 className='text-purple-800  font-bold'>Amina Rahman

               </h1>
              <p className='text-teal-800 font-bold text-center '>
              "Being able to manage rent, utilities, and subscriptions from one 
              dashboard is a lifesaver. It's intuitive and quick, and 
              I love the ability to view past payments in one place.
               It has brought me so much peace of mind.",

              </p>
                <div className='flex gap-2 justify-center items-center'>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
             
              
                </div>
               </div>
                </div>
    
            
       
</SwiperSlide>
    <SwiperSlide>
        
                <div className='rounded-xl shadow p-8 pb-12 bg-gradient-to-tl from-gray-500 to-white mx-auto flex flex-col justify-center items-center'>
             <div>
             <div className="avatar">
  <div className="w-24 rounded-full mb-4">
    <img src={img5}/>
  </div>
</div>
             </div>

               <div className='text-center '>
               <h1 className='text-purple-800  font-bold'>Michael Zhang

               </h1>
              <p className='text-teal-800 font-bold text-center '>
              "Clean interface, smooth performance, and really helpful reminders.
               Highly recommended. I especially appreciate how everything is laid
               out clearly and the support team is always quick to respond to queries."
              

              </p>
                <div className='flex gap-2 justify-center items-center'>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
              
                </div>
               </div>
                </div>
    
            
       
</SwiperSlide>
    <SwiperSlide>
        
                <div className='rounded-xl shadow p-8 pb-12 bg-gradient-to-tl from-gray-500 to-white mx-auto flex flex-col justify-center items-center'>
             <div>
             <div className="avatar">
  <div className="w-24 rounded-full mb-4">
    <img src={img3}/>
  </div>
</div>
             </div>

               <div className='text-center '>
               <h1 className='text-purple-800  font-bold'>Laila Sen

               </h1>
              <p className='text-teal-800 font-bold text-center '>
              "Great app for busy professionals. My bills are now one
               less thing to worry about.I especially appreciate 
               how it handles auto-debits and sends receipts instantly.
             Super impressed with the quality."

              </p>
                <div className='flex gap-2 justify-center items-center'>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
               
              
                </div>
               </div>
                </div>
    
            
       
</SwiperSlide>
    <SwiperSlide>
        
                <div className='rounded-xl shadow p-8 pb-12 bg-gradient-to-tl from-gray-500 to-white mx-auto flex flex-col justify-center items-center'>
             <div>
             <div className="avatar">
  <div className="w-24 rounded-full mb-4">
    <img src={img6}/>
  </div>
</div>
             </div>

               <div className='text-center '>
               <h1 className='text-purple-800  font-bold'>Ali Hussain

               </h1>
              <p className='text-teal-800 font-bold text-center '>
              "Easy to set up, and customer support is super responsive. 
              Great job! With so many features and still so easy to use —
               this app is gold.",

              </p>
                <div className='flex gap-2 justify-center items-center'>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>
                <IoStar className='text-center'  fill='orange' size={30}/>

               
              
                </div>
               </div>
                </div>
    
            
       
</SwiperSlide>
  
    
  




</Swiper>

            </div>
        </div>
    );
};

export default Reviews;