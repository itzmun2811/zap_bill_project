import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import bank1 from "../assets/bank1.jpg"
import bank2 from "../assets/bank2.jpg"
import bank3 from "../assets/bank3.jpg"
import bank4 from "../assets/cash-payment-icon-5.png"

const Carousel = () => {
    return (
        <div>
             <Swiper
      modules={[Navigation, Pagination]}
      spaceBetween={20}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
    >
      <SwiperSlide> 
        
    
      
             
        <img className='w-full h-full object-cover' src={bank1} alt="" />
        
      </SwiperSlide>

      <SwiperSlide><img src={bank2} alt="" /></SwiperSlide>
      <SwiperSlide><img src={bank3} alt="" /></SwiperSlide>
      <SwiperSlide><img src={bank4} alt="" /></SwiperSlide>
    </Swiper>
        </div>
    );
};

export default Carousel;