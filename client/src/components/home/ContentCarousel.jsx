import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const ContentCarousel = () => {

  const promoBanners = [
    "/img/bn/banner1.jpg",
    "/img/bn/banner2.png"
  ];

  const promoImages = [
    "/img/promo/promo1.png",
    "/img/promo/promo2.jpg",
    "/img/promo/promo3.jpg"
  ];

  return (
    <div>
      {/* Bannerใหญ่ */}
      <Swiper
        pagination={true}
        modules={[Pagination, Autoplay]}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        className="mySwiper h-80 rounded-md mb-4"
      >
        {promoBanners.map((url, i) => (
          <SwiperSlide key={i}>
            <img className="absolute inset-0 m-auto min-w-full min-h-full max-w-full max-h-full object-contain" src={url} alt={`banner-${i}`} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Carousel โปรโมชั่นย่อย */}
      <Swiper
        slidesPerView={3}
        spaceBetween={10}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Pagination, Autoplay, Navigation]}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        className="mySwiper rounded-md"
      >
        {promoImages.map((url, i) => (
          <SwiperSlide key={i}>
            <img className="w-full h-80 object-contain rounded-md" src={url} alt={`promo-${i}`} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ContentCarousel;
