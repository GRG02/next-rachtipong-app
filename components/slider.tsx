"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function ImageSlider() {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{
          clickable: true,
          el: ".custom-pagination",
          renderBullet: (index, className) =>
            `<span class="${className} custom-bullet"></span>`,
        }}
        className="rounded-2xl"
      >
        <SwiperSlide>
          <img
            src="/slide.png"
            alt="1"
            className="w-full object-cover rounded-2xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/slide.png"
            alt="2"
            className="w-full object-cover rounded-2xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/slide.png"
            alt="3"
            className="w-full object-cover rounded-2xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/slide.png"
            alt="4"
            className="w-full object-cover rounded-2xl"
          />
        </SwiperSlide>
      </Swiper>

      <div className="custom-pagination flex justify-center gap-2 mt-10"></div>

      <style jsx global>{`
        .custom-bullet {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: white;
          opacity: 0.6;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .custom-bullet.swiper-pagination-bullet-active {
          width: 28px;
          height: 6px;
          border-radius: 9999px;
          background-color: #f97316;
          opacity: 1;
        }
      `}</style>
    </div>
  );
}
