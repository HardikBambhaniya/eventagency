import { motion } from "motion/react";
import Herobg from "../assets/imges/hero-bg.jpg";

export const Hero = () => {



  return (
    <>
      <section
        className="relative min-h-screen w-screen flex justify-center overflow-hidden"
        id="home"
      >
        <div className="absolute -z-10 h-screen w-screen bg-black">
          {/* dark-overlay */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            <div className="w-full h-full bg-gradient-to-l from-transparent via-black/70 to-black/70"></div>
          </div>
          <img
            src={Herobg}
            alt="bg-img"
            className="h-[100dvh] w-[100%] object-cover relative -z-20"
          />
        </div>

        {/* dark-layer */}

        <div className="absolute inset-0 bg-gradient-to-l from-black/55 via-black/40 to-transparent z-10"></div>

        {/* left-side-content */}
        <div className="relative z-20 min-h-screen flex flex-col justify-center gap-10 text-center text-white  px-4  xs:h-screen">
          <motion.h2
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-5xl font-bold xs:text-[32px] sm:text-[38px] md:text-[42px] md:font-semibold lg:text-[48px] lg:font-bold "
          >
            We Create <span className="text-cyan-400">Experiences</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-gray-100 capitalize text-[12px] w-full font-semibold xs:text-[16px] xs:w-85 sm:text-[18px] sm:w-100 md:w-105 lg:w-120 lg:font-medium"
          >
            Turning events into unforgettable memories with creativity, design,
            and innovation.
          </motion.p>

          <div className="w-full flex flex-col xs:flex-row gap-2 justify-evenly items-center">
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.4, ease: "easeInOut" }}
              className="font-[poppins] px-5 py-2 h-10 w-[70%] xs:w-[40%] font-[10px]      overflow-hidden text-white    transition   duration-1000 ease-in-out    rounded-xl shadow-lg   group bg-gradient-to-r    from-gray-900 to-cyan-500   hover:from-cyan-500    hover:to-gray-900"
            >
              About Us
            </motion.button>
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.4, ease: "easeInOut" }}
              className="font-[poppins] px-5 py-2 h-10 w-[70%] xs:w-[60%] font-[10px]      overflow-hidden text-black    transition   duration-1000 ease-in-out border border-cyan-700 bg-white rounded-xl shadow-lg"
              
            >
              Collaboration{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4 inline-block ml-2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </motion.button>
          </div>
        </div>
      </section>
    </>
  );
};
