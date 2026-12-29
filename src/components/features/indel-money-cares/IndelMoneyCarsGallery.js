"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { formatPostDate } from "@/lib/utils";
import { renderHtml } from "@/lib/utils/htmlParser";

// const slides = [
//     {
//         image: "/images/indel-money-cars-1.jpg",
//         caption: "Lorem Ipsum is simply dummy text of the printing and typesetting",
//         date: "24 NOVEMBER 2024",
//     },
//     {
//         image: "/images/indel-money-cars-2.jpg",
//         caption: "Lorem Ipsum is simply dummy text of the printing and typesetting",
//         date: "24 NOVEMBER 2024",
//     },
//     {
//         image: "/images/indel-money-cars-3.jpg",
//         caption: "Lorem Ipsum is simply dummy text of the printing and typesetting",
//         date: "24 NOVEMBER 2024",
//     },
// ];

// Swiper's loop mode needs spare slides on both sides of the centred one.
// With too few, it cannot rearrange them and the slider moves the wrong way.
const MIN_LOOP_SLIDES = 6;

const IndelMoneyCarsGallery = ({ sliderItems }) => {
  const [swiper, setSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const items = sliderItems ?? [];
  const slides =
    items.length > 1
      ? Array.from(
          { length: Math.ceil(MIN_LOOP_SLIDES / items.length) },
          () => items,
        ).flat()
      : items;

  // Dots stand for the original items, so go to the nearest copy of the chosen one.
  const goToItem = (target) => {
    if (!swiper) return;
    let diff = (target - activeIndex + items.length) % items.length;
    if (diff > items.length / 2) diff -= items.length;
    swiper.slideToLoop(
      (swiper.realIndex + diff + slides.length) % slides.length,
    );
  };

  return (
    <div className="relative w-[300px] md:w-[620px] lg:w-[820px] xl:w-[1000px] 2xl:w-[1300px] mx-auto">
      <Swiper
        modules={[EffectCoverflow]}
        onSwiper={setSwiper}
        onSlideChange={(s) => setActiveIndex(s.realIndex % items.length)}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        coverflowEffect={{
          rotate: 0,
          stretch: 270,
          depth: 150,
          modifier: 1,
          slideShadows: false,
        }}
        // touchRatio (slider width / 300px) makes a desktop drag travel as far as a mobile swipe.
        breakpoints={{
          640: {
            coverflowEffect: {
              stretch: 200,
            },
          },
          768: {
            touchRatio: 2.1,
            coverflowEffect: {
              stretch: 560,
            },
          },
          1024: {
            touchRatio: 2.7,
            coverflowEffect: {
              stretch: 730,
            },
          },
          1280: {
            touchRatio: 3.3,
            coverflowEffect: {
              stretch: 890,
            },
          },
          1536: {
            touchRatio: 4.3,
            coverflowEffect: {
              stretch: 1170,
            },
          },
        }}
        loop={slides.length > 1}
        className="w-full rounded-[20px] md:rounded-[35px]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="">
            <div className="relative z-0 w-[90%] h-[260px] md:h-[400px] 2xl:h-[690px] xl:h-[480px] mx-auto overflow-hidden rounded-[20px] md:rounded-[35px]">
              <div className="group w-full h-full overflow-hidden">
                <Image
                  src={
                    slide?.image
                      ? `${process.env.NEXT_PUBLIC_BACKEND_URL}${slide.image}`
                      : "/images/indel-money-cars-1.jpg"
                  }
                  alt={slide?.image_alt ? slide.image_alt : "news-1"}
                  width={1230}
                  height={690}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-[1.05]"
                />
              </div>
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute z-1 bottom-0 left-0 block w-full text-white rounded-[20px] xl:rounded-[35px] 2xl:p-[0_0_55px_65px] xl:p-[0_0_40px_40px] p-[0_0_30px_30px]">
                <h2 className="text-[12px] 2xl:text-[14px] 3xl:text-[18px] leading-[1.3] pr-2 font-bold line-clamp-4 2xl:max-w-[874px] xl:max-w-[720px] md:max-w-[640px] xl:mb-[15px] mb-[10px] text-white [&_*]:!text-white [&_*]:!font-bold [&_*]:![font-size:inherit]">
                  {slide?.description ? renderHtml(slide.description) : ""}
                </h2>
                {slide?.event_date && (
                  <p className="2xl:text-[18px] xl:text-[16px] md:text-[14px] text-[12px] font-normal text-white">
                    {formatPostDate(slide?.event_date)}
                  </p>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {items.length > 1 && (
        <div className="flex flex-wrap items-center justify-center mt-[15px] 2xl:mt-[25px]">
          {items.map((item, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeIndex}
              onClick={() => goToItem(index)}
              className="p-[4px] cursor-pointer"
            >
              <span
                className={`block h-[8px] rounded-full transition-all duration-300 ${
                  index === activeIndex ? "w-[24px] bg-base1" : "w-[8px] bg-[#d9d9d9]"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default IndelMoneyCarsGallery;
