import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import bank1 from "../assets/bank1.jpg"
import bank2 from "../assets/bank2.jpg"
import bank3 from "../assets/bank3.jpg"
import bank4 from "../assets/Premier-Bank-Limited.jpg"
import bank5 from "../assets/City-Bank.jpg"


const Carousel = () => {
    return (
        <div className='mb-12'>
             <h1 className='font-title font-semibold
             text-3xl text-center mt-6'>Our Trustworthy Partners</h1>
             <p className='text-center pb-4'>
             Our collaborations reflect our commitment to trust, transparency, and nationwide service coverage.
             </p>
<Swiper
  modules={[Navigation, Pagination, Scrollbar]}
  spaceBetween={50}
  slidesPerView={1}
  navigation
  pagination={{ clickable: true }}
  scrollbar={{ draggable: true }}
  className="w-full h-64"
>
  <SwiperSlide><img src={bank1} alt="" className="w-full h-full object-contain pb-6 mb-14" /></SwiperSlide>
  <SwiperSlide><img src={bank2} alt="" className="w-full h-full object-contain pb-6 mb-14" /></SwiperSlide>
  <SwiperSlide><img src={bank3} alt="" className="w-full h-full object-contain pb-6 mb-14" /></SwiperSlide>
  <SwiperSlide><img src={bank4} alt="" className="w-full h-full object-contain pb-6 mb-14 " /></SwiperSlide>
  <SwiperSlide><img src={bank5} alt="" className="w-full h-full object-contain pb-6 mb-14 " /></SwiperSlide>
</Swiper>
        </div>
    );
};


export default Carousel;









