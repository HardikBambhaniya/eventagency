import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function CardSwiper({ items, slidesPerView = 3, delay = 1000 }) {
  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={20}
      slidesPerView={slidesPerView}
      loop={true}
      autoplay={{ delay, disableOnInteraction: false }}
      breakpoints={{
        260: { slidesPerView: 1 },
        640: { slidesPerView: 1 },
        1024: { slidesPerView: 1 },
      }}
      
    >
      {items.map((item, i) => (
        <SwiperSlide key={i} className="w-full h-full flex justify-center items-center md:min-h-screen">
          <div className="rounded-2xl p-6 shadow-lg text-white xs:px-20 sm:px-40 md:p-20">
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <img 
            src={item.img}
            className="w-full h-48 object-cover md:w-full"/>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
