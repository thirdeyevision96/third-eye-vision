
//           {/* Small heading */}
//           <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-400">
//             Third Eye Vision · Delivery & Editing
//           </p>

//           {/* Main heading */}
//           <h1 className="font-display text-5xl leading-[0.92] tracking-[-0.035em] text-ivory sm:text-6xl md:text-7xl lg:text-8xl">
//             Your memories, &amp;{' '} moments. Deliverables with care
//             <br />
//             <span className="text-ivory">
//               
//             </span>
//             <span className="text-ivory">
//               moments.
//             </span>
//             <br />
//             <span className="font-script text-gold-300">
//               Deliverables with care
//             </span>
//             <br />
//           </h1>

//           {/* Gold line */}
//           <div className="mt-7 h-px w-16 bg-gold-500" />

//           {/* Subtitle */}
//           <h2 className="mt-6 font-display text-xl text-ivory sm:text-2xl">
//             Delivery Timeline &amp; Editing Policy
//           </h2>

//           {/* Description */}
//           <p className="mt-5 max-w-2xl text-sm leading-7 text-ivory/65 sm:text-base">
//             We believe your special moments deserve a seamless delivery
//             process and complete transparency. Here&apos;s how and when
//             you&apos;ll receive your beautifully crafted memories.
//           </p>
//         </motion.div>
//       </Container>

//       {/* Side label */}
//       <div className="absolute bottom-8 right-8 hidden rotate-90 text-[9px] uppercase tracking-[0.3em] text-ivory/35 lg:block">
//         Your Story · Our Delivery
//       </div>
//     </section>
//   )
// }


import { useEffect, useState } from "react";
import { motion, useReducedMotion } from 'framer-motion'

import Container from '../commonComponents/Container'
import allImages from '../../data/allImages'

export default function Hero() {
  const reduced = useReducedMotion()

  const reveal = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: {
      delay: reduced ? 0 : delay,
      duration: reduced ? 0 : 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  })

  const defaultImage = allImages.defaultImages.defaultImage;

  const getHeroImage = () => {
    if (typeof window === "undefined") {
      return defaultImage;
    }

    if (window.matchMedia("(max-width: 767px)").matches) {
      return allImages.deliverablesImages.mobileDeliverablesHeroImage || defaultImage;
    }

    if (window.matchMedia("(max-width: 1023px)").matches) {
      return allImages.deliverablesImages.tabletDeliverablesHeroImage || defaultImage;
    }

    return allImages.deliverablesImages.laptopDeliverablesHeroImage || defaultImage;
  };

  const [heroImage, setHeroImage] = useState(getHeroImage);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const tabletQuery = window.matchMedia(
      "(min-width: 768px) and (max-width: 1023px)"
    );

  const updateImage = () => {
    let selectedImage;

    if (mobileQuery.matches) {
      selectedImage =
        allImages.deliverablesImages.mobileDeliverablesHeroImage || defaultImage;
    } else if (tabletQuery.matches) {
      selectedImage =
        allImages.deliverablesImages.tabletDeliverablesHeroImage || defaultImage;
    } else {
      selectedImage =
        allImages.deliverablesImages.laptopDeliverablesHeroImage || defaultImage;
    }

    setHeroImage(selectedImage);
  };

  mobileQuery.addEventListener("change", updateImage);
  tabletQuery.addEventListener("change", updateImage);

  return () => {
    mobileQuery.removeEventListener("change", updateImage);
    tabletQuery.removeEventListener("change", updateImage);
  };
}, [defaultImage]);

const [fallbackUsed, setFallbackUsed] = useState(false);

useEffect(() => {
  setFallbackUsed(false);
}, [heroImage]);

const handleImageError = () => {
  if (!fallbackUsed && heroImage !== defaultImage) {
    setFallbackUsed(true);
    setHeroImage(defaultImage);
  }
};

  
return (
  <section
    id="home"
    className="
      relative isolate overflow-hidden
      bg-charcoal-950 text-ivory-100
      min-h-[100svh] 
    "
  >

    {/* HERO IMAGE */}
    <motion.div
      aria-hidden="true"
      className="absolute inset-0 -z-20"
      initial={reduced ? false : { scale: 1.08 }}
      animate={{ scale: 1 }}
      transition={{
        duration: reduced ? 0 : 1.8,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <img
        src={heroImage}
        alt="Wedding photography by Third Eye Vision"
        fetchpriority="high"
        onError={handleImageError}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
    </motion.div>


    {/* DESKTOP GRADIENTS */}
    {/* Overall dark overlay */}
    <div className="absolute inset-0 -z-10 bg-black/35" />

    {/* Dark gradient behind the text at the bottom */}
    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal-950 via-charcoal-950/50 to-transparent lg:hidden"/>

    {/* Additional left gradient for desktop */}
    <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-charcoal-950/95 via-charcoal-950/30 to-transparent lg:block"/>
    <div className="absolute inset-0 -z-10 hidden bg-gradient-to-t from-charcoal-950/95 via-charcoal-950/10 to-transparent lg:block"/>


    {/* --------------------------------------- */}
      {/* HERO CONTENT */}
        <Container className="relative z-10 flex min-h-[100svh] items-end pb-[8rem] pt-36 sm:pb-32 lg:items-center">
            <div className="w-full max-w-[720px]">
              <motion.p
                {...reveal(0.15)}
                className="mb-4 text-[9px] font-semibold uppercase tracking-[0.38em] text-gold-300 sm:text-[10px]"
              >
                Delivery & Editing
              </motion.p>
      
              <motion.h1
                {...reveal(0.24)}
                className="mt-5 font-display font-editorial font-medium text-[clamp(3.1rem,8vw,7.1rem)] leading-[0.9] tracking-[-0.045em] text-ivory"
              >
                Memories
              </motion.h1>
      
              <motion.div
                {...reveal(0.34)}
                className="mt-3 pl-1 sm:mt-5 sm:pl-3"
              >
                <span className="font-script text-[clamp(4rem,10vw,8rem)] leading-[0.9] text-gold-300 drop-shadow-lg">
                  Deliverables with care
                </span>
              </motion.div>
      
              <motion.p
                {...reveal(0.5)}
                className="mt-4 max-w-[555px] text-[12px] leading-[1.9] text-ivory sm:mt-4 sm:text-sm"
              >
                We believe your special moments deserve a seamless delivery
                process and complete transparency. Here&apos;s how and when
                you&apos;ll receive your beautifully crafted memories.
              </motion.p>
            </div>
        </Container>
    {/* --------------------------------------- */}

    {/* DESKTOP SCROLL INDICATOR */}
    <motion.a
      href="#deliveryTimeline"
      aria-label="Scroll down to discover our highlights"
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: reduced ? 0 : 1.05,
        duration: reduced ? 0 : 0.8,
      }}
      className="
        absolute bottom-5 left-0 right-0 z-20
        mx-auto w-fit
        flex flex-col items-center justify-center
        gap-3 text-center cursor-pointer
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#D5B56D]
        focus-visible:rounded-md
        lg:bottom-10
      "
    >
      {/* Scroll text */}
      <motion.span
        className="
          whitespace-nowrap
          text-[9px] font-semibold uppercase
          tracking-[0.32em]
          text-[#E5CB8B]
          drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]
        "
        animate={
          reduced ? undefined : { opacity: [0.7, 1, 0.7] }
        }
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        Scroll to Discover
      </motion.span>

      {/* Double-down arrows */}
      <motion.span
        className="flex flex-col items-center -space-y-2"
        animate={
          reduced ? undefined : { y: [0, 5, 0] }
        }
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          width="20"
          height="12"
          viewBox="0 0 20 12"
          fill="none"
          aria-hidden="true"
          className="block text-[#E5CB8B]"
        >
          <path
            d="M3 2L10 8L17 2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <svg
          width="20"
          height="12"
          viewBox="0 0 20 12"
          fill="none"
          aria-hidden="true"
          className="block text-[#E5CB8B]/55"
        >
          <path
            d="M3 2L10 8L17 2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.span>
    </motion.a>
    
  </section>
)
}