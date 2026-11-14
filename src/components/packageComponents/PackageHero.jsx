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
      return allImages.packagesImages.mobilePackageHeroImage || defaultImage;
    }

    if (window.matchMedia("(max-width: 1023px)").matches) {
      return allImages.packagesImages.tabletPackageHeroImage || defaultImage;
    }

    return allImages.packagesImages.laptopPackageHeroImage || defaultImage;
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
        allImages.packagesImages.mobilePackageHeroImage || defaultImage;
    } else if (tabletQuery.matches) {
      selectedImage =
        allImages.packagesImages.tabletPackageHeroImage || defaultImage;
    } else {
      selectedImage =
        allImages.packagesImages.laptopPackageHeroImage || defaultImage;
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
                      Packages & Pricing
                    </motion.p>
            
                    <motion.h1
                      {...reveal(0.24)}
                      className="mt-5 font-display font-editorial font-medium text-[clamp(3.1rem,8vw,7.1rem)] leading-[0.9] tracking-[-0.045em] text-ivory"
                    >
                      Wedding
                    </motion.h1>
            
                    <motion.div
                      {...reveal(0.34)}
                      className="mt-3 pl-1 sm:mt-5 sm:pl-3"
                    >
                      <span className="font-script text-[clamp(4rem,10vw,8rem)] leading-[0.9] text-gold-300 drop-shadow-lg">
                        Collections
                      </span>
                    </motion.div>
            
                    <motion.p
                      {...reveal(0.5)}
                      className="mt-4 max-w-[555px] text-[12px] leading-[1.9] text-ivory sm:mt-4 sm:text-sm"
                    >
                      Every celebration has a story worth remembering.
                      Discover our thoughtfully designed photography and
                      filmmaking collections, created to preserve your
                      most beautiful memories forever.
                    </motion.p>
                  </div>
              </Container>
          {/* --------------------------------------- */}
      
      
    {/* DESKTOP SCROLL INDICATOR */}
    <motion.a
      href="#package-collections"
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


// import { motion } from 'framer-motion'
// import allImages from '../../data/allImages'

// export default function PackageHero() {
//   return (
//     <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden bg-[#0B0F0E]">

//       {/* Background Image */}
//       <div
//         className="absolute inset-0 bg-cover bg-center opacity-30"
//         style={{
//           backgroundImage: `url(${allImages.defaultImages.packageHeroImage})`,
//         }}
//       />

//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F0E]/70 via-[#0B0F0E]/80 to-[#0B0F0E]" />

//       {/* Decorative Border */}
//       <div className="absolute inset-5 md:inset-8 border border-[#B99256]/30 pointer-events-none" />

//       {/* Hero Content */}
//       <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-32">

//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="text-[#C5A46D] text-[10px] md:text-xs tracking-[0.45em] uppercase mb-6"
//         >
//           THIRD EYE VISION PRESENTS
//         </motion.p>

//         <motion.h1
//           initial={{ opacity: 0, y: 25 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1, delay: 0.2 }}
//           className="font-serif text-5xl sm:text-6xl md:text-8xl text-[#F6EBD2] leading-tight"
//         >
//           Wedding
//           <span className="block italic text-[#C5A46D]">
//             Collections
//           </span>
//         </motion.h1>

//         <motion.div
//           initial={{ width: 0 }}
//           animate={{ width: 100 }}
//           transition={{ duration: 1, delay: 0.7 }}
//           className="h-[1px] bg-[#B99256] mx-auto my-8"
//         />

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 1, delay: 0.8 }}
//           className="max-w-2xl mx-auto text-[#E8DCC5]/80 text-sm md:text-base leading-8"
//         >
//           Every celebration has a story worth remembering.
//           Discover our thoughtfully designed photography and
//           filmmaking collections, created to preserve your
//           most beautiful memories forever.
//         </motion.p>

//         <motion.a
//           href="#package-collections"
//           initial={{ opacity: 0, y: 15 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 1 }}
//           className="inline-block mt-10 px-8 py-4 border border-[#B99256] text-[#F6EBD2] text-[10px] tracking-[0.25em] uppercase hover:bg-[#B99256] hover:text-[#0B0F0E] transition-all duration-500"
//         >
//           Explore Collections
//         </motion.a>

//       </div>
//     </section>
//   )
// }
