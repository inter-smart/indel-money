"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import HomeBannerEnquiryForm from "../../common/HomeBannerEnquiryForm";
import api from "@/lib/api/axios";
import toast from "react-hot-toast";

// variant: "hero" sits on the full-width home banner; "contained" slides over a boxed
// image (stacked below it on mobile); "inline" is a plain block with no image to sit on
export default function HeroBannerEnquiry({ defaultOpen = false, variant = "hero" }) {
  const [open, setOpen] = useState(defaultOpen);
  const [states, setStates] = useState([]);

  const postEnquiryData = async (enquiryData) => {
    try {
      const { data } = await api.post("/web/home-banner-enquiry", {
        name: enquiryData.name,
        phone: enquiryData.phone,
        state_id: enquiryData.stateId,
        pincode: enquiryData.pincode,
      });

      if (data?.success) {
        toast.success("Enquiry submitted successfully!");
        return true;
      }
      toast.error("Failed to submit enquiry.");
    } catch (error) {
      console.error("Enquiry Error:", error);
      toast.error(error.response?.data?.error?.message || "Something went wrong.");
    }
    return false;
  };

  useEffect(() => {
    const fetchStates = async () => {
      try {
        const { data } = await api.get("/web/home-banner-states");
        setStates(data?.data || []);
      } catch (error) {
        toast.error("Failed to load states!");
      }
    };
    fetchStates();
  }, []);

  const wrapperClass = {
    hero: `${
      open
        ? "right-[calc(((100vw-var(--container-x))/2)+var(--container-padding))]"
        : "right-0 translate-x-full"
    } w-full max-w-[calc(var(--container-x)-2rem)] sm:max-w-[276px] lg:max-w-[320px] 2xl:max-w-[420px] 3xl:max-w-[476px] h-auto absolute z-1 top-0 bottom-[calc(150px+var(--marquee-y))] sm:bottom-[var(--marquee-y)] my-auto flex items-center transition-transform duration-300`,
    contained: `${
      open ? "" : "sm:translate-x-full"
    } w-full mt-[15px] sm:mt-0 sm:right-0 sm:max-w-[276px] lg:max-w-[320px] 2xl:max-w-[420px] 3xl:max-w-[476px] sm:absolute sm:z-1 sm:top-0 sm:bottom-0 sm:flex sm:items-center transition-transform duration-300`,
    inline: "w-full max-w-[476px] mb-[20px]",
  }[variant];
  const isHero = variant === "hero";

  return (
    <motion.div
      initial={false}
      animate={{
        x: "[calc(((100vw-var(--container-x))/2)+var(--container-padding))]",
        opacity: 1,
      }}
      className={wrapperClass}
    >
      <div
        className={`${
          open ? "max-sm:rounded-tl-[10px]" : "rounded-tl-0"
        } ${variant === "inline" ? "!rounded-tl-[10px]" : ""} ${variant === "contained" ? "max-sm:!rounded-tl-[10px]" : ""} w-full h-auto relative bg-[#c0dbff] rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px] rounded-tl-0 p-[30px_20px_20px] 4xs:p-[40px_30px_30px] sm:p-[10px_15px] lg:p-[20px_20px] 3xl:p-[20px_35px]`}
      >
        <h2 className="text-[20px] sm:text-[14px] lg:text-[16px] xl:text-[18px] 2xl:text-[20px] 3xl:text-[24px] leading-[1.2] font-medium text-black mb-[15px] 4xs:mb-[30px] sm:mb-2 xl:mb-3 3xl:mb-4">
          Please fill on your details below:
        </h2>

        <div
          className={`${
            open ? "max-sm:opacity-0" : "max-sm:opacity-100"
          } ${variant === "contained" ? "max-sm:hidden" : ""} ${variant === "inline" ? "hidden!" : ""} text-sm1 leading-none [writing-mode:vertical-lr] rotate-[180deg] w-[30px] 3xl:w-[36px] py-1 px-2 xl:px-4 bg-[#c0dbff] cursor-pointer absolute top-0 right-full flex justify-center items-center rounded-br-[10px] rounded-tr-[10px] transition-opacity duration-300 hover:opacity-95`}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Contact Us"}
          <Image
            src={"/images/enquiry-delmt.svg"}
            alt="enquiry"
            width={40}
            height={38}
            className="absolute -z-1 left-0 top-[-12px] rotate-180"
          />
        </div>

        <div
          hidden={!isHero}
          className="sm:hidden w-[12px] h-auto aspect-square cursor-pointer absolute top-[16px] right-[16px] transition-opacity duration-300 hover:opacity-95"
          onClick={() => setOpen(!open)}
        >
          <Image
            src={"/images/icon-close.svg"}
            alt="close"
            width={12}
            height={12}
            className="aspect-square"
          />
        </div>
        <HomeBannerEnquiryForm handleSubmit={postEnquiryData} states={states} />
      </div>
    </motion.div>
  );
}
