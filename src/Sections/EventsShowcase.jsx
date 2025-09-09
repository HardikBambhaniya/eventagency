import { useEffect, useRef, useState } from "react";
import img1 from "../assets/imges/event1.jpg";
import img2 from "../assets/imges/event2.jpg";
import img3 from "../assets/imges/event3.jpg";
import eventBg from "../assets/imges/event-bg.jpg";
import { motion, useScroll, useTransform } from "motion/react";
import LightRays from "../Components/LightRays";
import CardSwiper from "../Components/CardSwipe";

export const EventsShowcase = () => {
  const [rayLength, setRayLength] = useState(10);

  useEffect(() => {
    const updateRayLength = () => {
      if (window.innerWidth < 640) {
        setRayLength(20);
      } else {
        setRayLength(10);
      }
    };

    updateRayLength();
    window.addEventListener("resize", updateRayLength);
    return () => window.removeEventListener("resize", updateRayLength);
  }, []);

  //swiper-cards data

  const events = [
    { title: "Product Launch", img: img1 },
    { title: "Luxury Wedding", img: img2 },
    { title: "Corporate Gala", img: img3 },
  ];

  return (
    <>
      <section className="bg-black min-h-screen w-screen relative z-20  flex flex-col justify-evenly text-white md:min-h-screen md:w-screen md:flex-row ">
        {/* LightRays */}

        <div className="absolute inset-0 w-screen min-h-[100vh] -z-10 pointer-events-none">
          <LightRays
            raysOrigin="top-left"
            raysColor="#00ffff"
            raysSpeed={1.5}
            lightSpread={1}
            rayLength={rayLength}
            followMouse={true}
            mouseInfluence={0.1}
            noiseAmount={0.1}
            distortion={0.06}
            className=""
          />
        </div>

        {/* left-side-container */}
        <motion.div className="h-full w-full flex flex-col justify-center gap-10 items-center p-5 text-center md:min-h-screen md:justify-center md:gap-10 md:items-start md:text-left md:p-10 pt-20 md:pt-20">
          <motion.h2 className="text-4xl md:text-5xl font-bold  capitalize xs:text-[32px]  sm:text-[38px] md:text-[40px] lg:text-[45px] md:text-left md:w-[400px] lg:w-full sm:font-bold lg:font-bold lg:text-left">
            Experience <span className="text-cyan-400">the Magic</span>
          </motion.h2>

          <p className=" text-[16px]  text-gray-200 font-light capitalize w-70 xs:text-[20px] xs:w-75 sm:text-[22px] sm:w-80 md:text-left md:w-80 lg:w-90">
            From corporate summits to luxury weddings — we bring visions to
            life.
          </p>

          <div className="flex justify-evenly text-left font-[poppins] font-semibold text-lg gap-2">
            <div className="bg-amber-50/10 p-4 rounded-xl shadow-lg">
              <span className="text-4xl font-bold  text-cyan-400">20+</span>
              <br />
              <span className="text-sm text-gray-300">Events Organized</span>
            </div>
            <div className="bg-amber-50/10 p-4 rounded-xl shadow-lg">
              <span className="text-4xl font-bold text-cyan-400">15k+</span>
              <br />
              <span className="text-sm text-gray-300">Guests Entertained</span>
            </div>
          </div>
        </motion.div>

        {/* right-side-container for smaller screen */}
         
        <div
          className="font-[playfair] h-full w-full flex-col justify-center items-center p-5 xs:flex-col xs:justify-center xs:items-center md:hidden
        "
        >
          <CardSwiper items={events} slidesPerView={1} delay={2500} />
        </div>

        {/* 2nd-right-container for large screen only*/}
        <div className="hidden md:block md:min-h-screen md:w-[100%] relative ">
          {/* dark-overlay */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            <div className="w-full h-full bg-gradient-to-l from-transparent via-black/45 to-black/90"></div>
          </div>
          <img
            src={eventBg}
            alt="bg-img"
            className="h-[100dvh] w-[100%] object-cover relative -z-20"
          />
        </div>
      </section>
    </>
  );
};
