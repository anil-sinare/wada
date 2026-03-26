// "use client";
// import Image from "next/image";
// import Link from "next/link";
// import { FC, useEffect, useRef } from "react";
// import { Swiper as SwiperType } from "swiper";
// import { Swiper, SwiperSlide } from "swiper/react";

// interface FeatureMultiplier {
//   translate: number;
//   rotate: number;
// }

// const FeatureTwo: FC = () => {
//   const swiperRef = useRef<SwiperType | null>(null);
//   const animationRef = useRef<number | null>(null);

//   const featureMultiplier: FeatureMultiplier = {
//     translate: 0.1,
//     rotate: 0.03,
//   };

//   useEffect(() => {
//     // Initialize Swiper
//     if (swiperRef.current) {
//       // Calculate wheel effect on mount
//       calculateFeatureWheel();
//       // Start animation loop
//       featureRaf();
//     }

//     // Cleanup
//     return () => {
//       if (animationRef.current) {
//         cancelAnimationFrame(animationRef.current);
//       }
//     };
//   }, []);

//   const calculateFeatureWheel = () => {
//     const slides = document.querySelectorAll(
//       ".feature-two-active .swiper-slide",
//     );
//     slides.forEach((slide) => {
//       const rect = slide.getBoundingClientRect();
//       const r = window.innerWidth * 0.5 - (rect.x + rect.width * 0.5);
//       let ty =
//         Math.abs(r) * featureMultiplier.translate -
//         rect.width * featureMultiplier.translate;
//       ty = Math.max(0, ty);
//       const origin = r < 0 ? "left top" : "right top";

//       (slide as HTMLElement).style.transform = `translateY(${ty}px) rotate(${
//         -r * featureMultiplier.rotate
//       }deg)`;
//       (slide as HTMLElement).style.transformOrigin = origin;
//     });
//   };

//   const featureRaf = () => {
//     calculateFeatureWheel();
//     animationRef.current = requestAnimationFrame(featureRaf);
//   };
//   return (
//     <section className='feature-two-area bg-main-600 position-relative z-1'>
//       <div className='container-fluid '>
//         <div className='row'>
//           <div className='col-xl-12'>
//             <div className='swiper feature-two-active tw-pb-20 overflow-hidden position-relative z-1 tw_fade_anim'>
//               <div className='swiper-wrapper d-flex'>
//                 <Swiper
//                   className='feature-two-active'
//                   //   modules={[Autoplay]}
//                   slidesPerView='auto'
//                   spaceBetween={100}
//                   loop={true}
//                   autoplay={{
//                     delay: 3000,
//                     disableOnInteraction: false,
//                   }}
//                   grabCursor={true}
//                   breakpoints={{
//                     320: {
//                       slidesPerView: 1,
//                       spaceBetween: 20,
//                     },
//                     576: {
//                       slidesPerView: 1,
//                       spaceBetween: 20,
//                     },
//                     768: {
//                       slidesPerView: 2,
//                       spaceBetween: 30,
//                     },
//                     992: {
//                       slidesPerView: 2,
//                       spaceBetween: 100,
//                     },
//                     1200: {
//                       slidesPerView: 5,
//                       spaceBetween: 100,
//                     },
//                     1400: {
//                       slidesPerView: 5,
//                       spaceBetween: 80,
//                     },
//                   }}
//                   onSwiper={(swiper) => {
//                     swiperRef.current = swiper;
//                   }}
//                   onSlideChange={() => {
//                     calculateFeatureWheel();
//                   }}
//                   onResize={() => {
//                     calculateFeatureWheel();
//                   }}
//                 >
//                   <SwiperSlide>
//                     {/* item 1 */}
//                     <div className='swiper-slide'>
//                       <div className='feature-two-wrapper tw-rounded-lg border border-main-600 tw-pt-11 tw-ps-8 tw-pe-8 tw-pb-9'>
//                         <div className='tw-mb-8'>
//                           <span className='tw-w-26 tw-h-26 lh-1 d-inline-flex align-items-center justify-content-center bg-white rounded-circle'>
//                             <Image
//                               width={59}
//                               height={63}
//                               src='/assets/images/icons/feature-two-icon1.svg'
//                               alt='icon'
//                             />
//                           </span>
//                         </div>
//                         <div>
//                           <h4 className='tw-text-7 fw-normal tw-mb-4'>
//                             <Link href='/destination-details'>
//                               24/7 Concierge &amp; Butler Service
//                             </Link>
//                           </h4>
//                           <p className='tw-text-lg tw-mb-4'>
//                             We offer dental services at highly innovative level,
//                             with innovative
//                           </p>
//                           <div>
//                             <Link
//                               className='tw-w-12 tw-h-12 lh-1 d-inline-flex align-items-center justify-content-center border border-neutral rounded-circle text-heading hover-bg-main-600 hover-border-main-600 hover-text-heading'
//                               href='/destination-details'
//                             >
//                               <i className='ph ph-arrow-up-right' />
//                             </Link>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </SwiperSlide>
//                   <SwiperSlide>
//                     {/* item 2 */}
//                     <div className='swiper-slide'>
//                       <div className='feature-two-wrapper tw-rounded-lg border border-main-600 tw-pt-11 tw-ps-8 tw-pe-8 tw-pb-9'>
//                         <div className='tw-mb-8'>
//                           <span className='tw-w-26 tw-h-26 lh-1 d-inline-flex align-items-center justify-content-center bg-white rounded-circle'>
//                             <Image
//                               width={65}
//                               height={65}
//                               src='/assets/images/icons/feature-two-icon2.svg'
//                               alt='icon'
//                             />
//                           </span>
//                         </div>
//                         <div>
//                           <h4 className='tw-text-7 fw-normal tw-mb-4'>
//                             <Link href='/destination-details'>
//                               Smart Room <br /> Control
//                             </Link>
//                           </h4>
//                           <p className='tw-text-lg tw-mb-4'>
//                             We offer dental services at highly innovative level,
//                             with innovative
//                           </p>
//                           <div>
//                             <Link
//                               className='tw-w-12 tw-h-12 lh-1 d-inline-flex align-items-center justify-content-center border border-neutral rounded-circle text-heading hover-bg-main-600 hover-border-main-600 hover-text-heading'
//                               href='/destination-details'
//                             >
//                               <i className='ph ph-arrow-up-right' />
//                             </Link>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </SwiperSlide>
//                   <SwiperSlide>
//                     {" "}
//                     {/* item 3 */}
//                     <div className='swiper-slide'>
//                       <div className='feature-two-wrapper tw-rounded-lg border border-main-600 tw-pt-11 tw-ps-8 tw-pe-8 tw-pb-9'>
//                         <div className='tw-mb-8'>
//                           <span className='tw-w-26 tw-h-26 lh-1 d-inline-flex align-items-center justify-content-center bg-white rounded-circle'>
//                             <Image
//                               width={60}
//                               height={62}
//                               src='/assets/images/icons/feature-two-icon3.svg'
//                               alt='icon'
//                             />
//                           </span>
//                         </div>
//                         <div>
//                           <h4 className='tw-text-7 fw-normal tw-mb-4'>
//                             <Link href='/destination-details'>
//                               Luxury Airport Transfer
//                             </Link>
//                           </h4>
//                           <p className='tw-text-lg tw-mb-4'>
//                             We offer dental services at highly innovative level,
//                             with innovative
//                           </p>
//                           <div>
//                             <Link
//                               className='tw-w-12 tw-h-12 lh-1 d-inline-flex align-items-center justify-content-center border border-neutral rounded-circle text-heading hover-bg-main-600 hover-border-main-600 hover-text-heading'
//                               href='/destination-details'
//                             >
//                               <i className='ph ph-arrow-up-right' />
//                             </Link>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </SwiperSlide>
//                   <SwiperSlide>
//                     {/* item 4 */}
//                     <div className='swiper-slide'>
//                       <div className='feature-two-wrapper tw-rounded-lg border border-main-600 tw-pt-11 tw-ps-8 tw-pe-8 tw-pb-9'>
//                         <div className='tw-mb-8'>
//                           <span className='tw-w-26 tw-h-26 lh-1 d-inline-flex align-items-center justify-content-center bg-white rounded-circle'>
//                             <Image
//                               width={64}
//                               height={68}
//                               src='/assets/images/icons/feature-two-icon4.svg'
//                               alt='icon'
//                             />
//                           </span>
//                         </div>
//                         <div>
//                           <h4 className='tw-text-7 fw-normal tw-mb-4'>
//                             <Link href='/destination-details'>
//                               Smart Room <br /> Control
//                             </Link>
//                           </h4>
//                           <p className='tw-text-lg tw-mb-4'>
//                             We offer dental services at highly innovative level,
//                             with innovative
//                           </p>
//                           <div>
//                             <Link
//                               className='tw-w-12 tw-h-12 lh-1 d-inline-flex align-items-center justify-content-center border border-neutral rounded-circle text-heading hover-bg-main-600 hover-border-main-600 hover-text-heading'
//                               href='/destination-details'
//                             >
//                               <i className='ph ph-arrow-up-right' />
//                             </Link>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </SwiperSlide>
//                   <SwiperSlide>
//                     {/* item 5 */}
//                     <div className='swiper-slide'>
//                       <div className='feature-two-wrapper tw-rounded-lg border border-main-600 tw-pt-11 tw-ps-8 tw-pe-8 tw-pb-9'>
//                         <div className='tw-mb-8'>
//                           <span className='tw-w-26 tw-h-26 lh-1 d-inline-flex align-items-center justify-content-center bg-white rounded-circle'>
//                             <Image
//                               width={60}
//                               height={62}
//                               src='/assets/images/icons/feature-two-icon5.svg'
//                               alt='icon'
//                             />
//                           </span>
//                         </div>
//                         <div>
//                           <h4 className='tw-text-7 fw-normal tw-mb-4'>
//                             <Link href='/destination-details'>
//                               Luxury Airport Transfer
//                             </Link>
//                           </h4>
//                           <p className='tw-text-lg tw-mb-4'>
//                             We offer dental services at highly innovative level,
//                             with innovative
//                           </p>
//                           <div>
//                             <Link
//                               className='tw-w-12 tw-h-12 lh-1 d-inline-flex align-items-center justify-content-center border border-neutral rounded-circle text-heading hover-bg-main-600 hover-border-main-600 hover-text-heading'
//                               href='/destination-details'
//                             >
//                               <i className='ph ph-arrow-up-right' />
//                             </Link>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </SwiperSlide>
//                   <SwiperSlide>
//                     {/* item 1 */}
//                     <div className='swiper-slide'>
//                       <div className='feature-two-wrapper tw-rounded-lg border border-main-600 tw-pt-11 tw-ps-8 tw-pe-8 tw-pb-9'>
//                         <div className='tw-mb-8'>
//                           <span className='tw-w-26 tw-h-26 lh-1 d-inline-flex align-items-center justify-content-center bg-white rounded-circle'>
//                             <Image
//                               width={59}
//                               height={63}
//                               src='/assets/images/icons/feature-two-icon1.svg'
//                               alt='icon'
//                             />
//                           </span>
//                         </div>
//                         <div>
//                           <h4 className='tw-text-7 fw-normal tw-mb-4'>
//                             <Link href='/destination-details'>
//                               24/7 Concierge &amp; Butler Service
//                             </Link>
//                           </h4>
//                           <p className='tw-text-lg tw-mb-4'>
//                             We offer dental services at highly innovative level,
//                             with innovative
//                           </p>
//                           <div>
//                             <Link
//                               className='tw-w-12 tw-h-12 lh-1 d-inline-flex align-items-center justify-content-center border border-neutral rounded-circle text-heading hover-bg-main-600 hover-border-main-600 hover-text-heading'
//                               href='/destination-details'
//                             >
//                               <i className='ph ph-arrow-up-right' />
//                             </Link>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </SwiperSlide>
//                   <SwiperSlide>
//                     {/* item 2 */}
//                     <div className='swiper-slide'>
//                       <div className='feature-two-wrapper tw-rounded-lg border border-main-600 tw-pt-11 tw-ps-8 tw-pe-8 tw-pb-9'>
//                         <div className='tw-mb-8'>
//                           <span className='tw-w-26 tw-h-26 lh-1 d-inline-flex align-items-center justify-content-center bg-white rounded-circle'>
//                             <Image
//                               width={65}
//                               height={65}
//                               src='/assets/images/icons/feature-two-icon2.svg'
//                               alt='icon'
//                             />
//                           </span>
//                         </div>
//                         <div>
//                           <h4 className='tw-text-7 fw-normal tw-mb-4'>
//                             <Link href='/destination-details'>
//                               Smart Room <br /> Control
//                             </Link>
//                           </h4>
//                           <p className='tw-text-lg tw-mb-4'>
//                             We offer dental services at highly innovative level,
//                             with innovative
//                           </p>
//                           <div>
//                             <Link
//                               className='tw-w-12 tw-h-12 lh-1 d-inline-flex align-items-center justify-content-center border border-neutral rounded-circle text-heading hover-bg-main-600 hover-border-main-600 hover-text-heading'
//                               href='/destination-details'
//                             >
//                               <i className='ph ph-arrow-up-right' />
//                             </Link>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </SwiperSlide>
//                 </Swiper>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className='row justify-content-center'>
//           <div className='col-xl-7'>
//             <div className='feature-two-title-wrap tw_fade_anim'>
//               <div className='cursor-content tp-cursor-point-area pt-120 tw-pb-18'>
//                 <h2 className='cursor-text text-center tw-text-17 fw-normal'>
//                   Our hotel offers a range of premium amenities designed to
//                   elevate your stay. Enjoy our state of-the-art fitness center..
//                 </h2>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeatureTwo;







// "use client";
// import Image from "next/image";
// import Link from "next/link";
// import { FC, useEffect, useRef } from "react";
// import { Swiper as SwiperType } from "swiper";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";

// interface FeatureMultiplier {
//   translate: number;
//   rotate: number;
// }

// interface HighlightPoint {
//   id: number;
//   title: string;
//   description: string;
//   icon: string;
// }

// const highlightData: HighlightPoint[] = [
//   { id: 1, title: "24/7 Concierge & Butler", description: "Personalized assistance around the clock for every need.", icon: "/assets/images/icons/feature-two-icon1.svg" },
//   { id: 2, title: "Smart Room Control", description: "Manage lighting, climate, and media via integrated tablets.", icon: "/assets/images/icons/feature-two-icon2.svg" },
//   { id: 3, title: "Luxury Airport Transfer", description: "Premium chauffeur service in high-end executive vehicles.", icon: "/assets/images/icons/feature-two-icon3.svg" },
//   { id: 4, title: "Infinity Rooftop Pool", description: "Breath-taking views with temperature-controlled waters.", icon: "/assets/images/icons/feature-two-icon4.svg" },
//   { id: 5, title: "Michelin Star Dining", description: "Exquisite culinary journeys prepared by world-class chefs.", icon: "/assets/images/icons/feature-two-icon5.svg" },
//   { id: 6, title: "Holistic Spa & Wellness", description: "Rejuvenating treatments inspired by ancient traditions.", icon: "/assets/images/icons/feature-two-icon1.svg" },
//   { id: 7, title: "Private Cinema Room", description: "Exclusive screenings in an intimate, plush environment.", icon: "/assets/images/icons/feature-two-icon2.svg" },
//   { id: 8, title: "Wine Cellar Tours", description: "Guided tastings of rare vintages and local selections.", icon: "/assets/images/icons/feature-two-icon3.svg" },
//   { id: 9, title: "Valet Parking", description: "Secure, prompt, and professional vehicle handling.", icon: "/assets/images/icons/feature-two-icon4.svg" },
//   { id: 10, title: "Business Executive Lounge", description: "Quiet, high-tech space for seamless productivity.", icon: "/assets/images/icons/feature-two-icon5.svg" },
// ];

// const FeatureTwo: FC = () => {
//   const swiperRef = useRef<SwiperType | null>(null);
//   const animationRef = useRef<number | null>(null);

//   const featureMultiplier: FeatureMultiplier = {
//     translate: 0.1,
//     rotate: 0.03,
//   };

//   useEffect(() => {
//     if (swiperRef.current) {
//       calculateFeatureWheel();
//       featureRaf();
//     }
//     return () => {
//       if (animationRef.current) {
//         cancelAnimationFrame(animationRef.current);
//       }
//     };
//   }, []);

//   const calculateFeatureWheel = () => {
//     const slides = document.querySelectorAll(".feature-two-active .swiper-slide");
//     slides.forEach((slide) => {
//       const rect = slide.getBoundingClientRect();
//       const r = window.innerWidth * 0.5 - (rect.x + rect.width * 0.5);
//       let ty = Math.abs(r) * featureMultiplier.translate - rect.width * featureMultiplier.translate;
//       ty = Math.max(0, ty);
//       const origin = r < 0 ? "left top" : "right top";

//       (slide as HTMLElement).style.transform = `translateY(${ty}px) rotate(${-r * featureMultiplier.rotate}deg)`;
//       (slide as HTMLElement).style.transformOrigin = origin;
//     });
//   };

//   const featureRaf = () => {
//     calculateFeatureWheel();
//     animationRef.current = requestAnimationFrame(featureRaf);
//   };

//   return (
//     <section className="feature-two-area bg-main-600 position-relative z-1 overflow-hidden">
//       <div className="container-fluid p-0">
//         <div className="row g-0">
//           <div className="col-xl-12">
//             <div className="swiper-container feature-two-active tw-pb-20 position-relative z-1">
//               <Swiper
//                 modules={[Autoplay]}
//                 slidesPerView="auto"
//                 spaceBetween={30}
//                 loop={true}
//                 autoplay={{ delay: 3000, disableOnInteraction: false }}
//                 grabCursor={true}
//                 breakpoints={{
//                   320: { slidesPerView: 1.2, spaceBetween: 20 },
//                   576: { slidesPerView: 2.2, spaceBetween: 20 },
//                   992: { slidesPerView: 3.5, spaceBetween: 40 },
//                   1200: { slidesPerView: 4.5, spaceBetween: 60 },
//                   1400: { slidesPerView: 5.5, spaceBetween: 80 },
//                 }}
//                 onSwiper={(swiper) => (swiperRef.current = swiper)}
//                 onSlideChange={calculateFeatureWheel}
//                 onResize={calculateFeatureWheel}
//               >
//                 {highlightData.map((item) => (
//                   <SwiperSlide key={item.id}>
//                     <div className="feature-two-wrapper tw-rounded-lg border border-main-600 tw-pt-11 tw-ps-8 tw-pe-8 tw-pb-9 bg-white-05 h-100">
//                       <div className="tw-mb-8">
//                         <span className="tw-w-26 tw-h-26 lh-1 d-inline-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm">
//                           <Image width={60} height={60} src={item.icon} alt={item.title} />
//                         </span>
//                       </div>
//                       <div>
//                         <h4 className="tw-text-7 fw-normal tw-mb-4">
//                           <Link href="/destination-details" className="text-decoration-none text-dark">
//                             {item.title}
//                           </Link>
//                         </h4>
//                         <p className="tw-text-lg tw-mb-4 opacity-75">{item.description}</p>
//                         <div>
//                           <Link
//                             className="tw-w-12 tw-h-12 lh-1 d-inline-flex align-items-center justify-content-center border border-neutral rounded-circle text-heading hover-bg-main-600 hover-border-main-600 transition-all"
//                             href="/destination-details"
//                           >
//                             <i className="ph ph-arrow-up-right" />
//                           </Link>
//                         </div>
//                       </div>
//                     </div>
//                   </SwiperSlide>
//                 ))}
//               </Swiper>
//             </div>
//           </div>
//         </div>

//         <div className="row justify-content-center tw-mt-20">
//           <div className="col-xl-8">
//             <div className="feature-two-title-wrap text-center">
//               <h2 className="tw-text-17 fw-normal leading-tight">
//                 Our hotel offers a range of premium amenities designed to elevate your stay. 
//                 Enjoy our state-of-the-art facilities and world-class service.
//               </h2>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeatureTwo;
"use client";
import Link from "next/link";
import { FC, useEffect, useRef } from "react";
import { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { 
  Castle, 
  Utensils, 
  BedDouble, 
  Camera, 
  Music, 
  Waves, 
  ShieldCheck, 
  Trees, 
  Wine, 
  Users 
} from "lucide-react";

interface FeatureMultiplier {
  translate: number;
  rotate: number;
}

const wadaHighlights = [
  { id: 1, title: "350+ Year Old Legacy", icon: Castle, desc: "Teak pillars and clay tiles that breathe history." },
  { id: 2, title: "Authentic Wada Cuisine", icon: Utensils, desc: "Puran Poli and Maaswadi made by our in-house cook." },
  { id: 3, title: "Luxury Royal Suites", icon: BedDouble, desc: "Heritage architecture blended with modern comfort." },
  { id: 4, title: "Cinematic Photo Shoots", icon: Camera, desc: "Timeless backdrops that don't need filters." },
  { id: 5, title: "Folk Music & Culture", icon: Music, desc: "Experience traditions instead of just reading them." },

  { id: 7, title: "24/7 Royal Security", icon: ShieldCheck, desc: "A safe, private sanctuary in Gulani, near Pune." },
  { id: 8, title: "Organic Garden Tours", icon: Trees, desc: "Explore the natural character of our rural landscape." },
   
  { id: 10, title: "Traditional Event Spaces", icon: Users, desc: "Perfect for Kelvan, Tilak, and naming ceremonies." },
];

const FeatureTwo: FC = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const animationRef = useRef<number | null>(null);

  const featureMultiplier: FeatureMultiplier = {
    translate: 0.1,
    rotate: 0.03,
  };

  useEffect(() => {
    if (swiperRef.current) {
      calculateFeatureWheel();
      featureRaf();
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const calculateFeatureWheel = () => {
    const slides = document.querySelectorAll(".feature-two-active .swiper-slide");
    slides.forEach((slide) => {
      const rect = slide.getBoundingClientRect();
      const r = window.innerWidth * 0.5 - (rect.x + rect.width * 0.5);
      let ty = Math.abs(r) * featureMultiplier.translate - rect.width * featureMultiplier.translate;
      ty = Math.max(0, ty);
      const origin = r < 0 ? "left top" : "right top";
      (slide as HTMLElement).style.transform = `translateY(${ty}px) rotate(${-r * featureMultiplier.rotate}deg)`;
      (slide as HTMLElement).style.transformOrigin = origin;
    });
  };

  const featureRaf = () => {
    calculateFeatureWheel();
    animationRef.current = requestAnimationFrame(featureRaf);
  };

  return (
    <section className='feature-two-area bg-main-600 position-relative z-1 overflow-hidden tw-py-24'>
      <div className='container-fluid'>
        <div className='row'>
          <div className='col-xl-12'>
            <div className='swiper feature-two-active tw-pb-20 position-relative z-1'>
              <Swiper
                modules={[Autoplay]}
                slidesPerView='auto'
                spaceBetween={40}
                loop={true}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                grabCursor={true}
                breakpoints={{
                  320: { slidesPerView: 1.2, spaceBetween: 20 },
                  768: { slidesPerView: 2.5, spaceBetween: 30 },
                  1200: { slidesPerView: 4.5, spaceBetween: 50 },
                  1400: { slidesPerView: 5.2, spaceBetween: 60 },
                }}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={calculateFeatureWheel}
              >
                {wadaHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <SwiperSlide key={item.id}>
                      <div className='feature-two-wrapper tw-rounded-2xl border border-main-600 tw-p-10 tw-flex tw-flex-col tw-items-center tw-text-center bg-white shadow-sm h-100'>
                        <div className='tw-mb-8'>
                          <span className='tw-w-24 tw-h-24 d-inline-flex align-items-center justify-content-center bg-main-300 rounded-circle text-main-600'>
                            <Icon size={48} strokeWidth={1.2} />
                          </span>
                        </div>
                        <div className='tw-flex-grow'>
                          <h4 className='tw-text-2xl fw-normal tw-mb-4 text-heading'>
                            <Link href='/contact' className="text-decoration-none">
                              {item.title}
                            </Link>
                          </h4>
                          <p className='tw-text-base tw-opacity-80 tw-mb-6'>
                            {item.desc}
                          </p>
                        </div>
                        <div>
                          <Link
                            className='tw-w-12 tw-h-12 d-inline-flex align-items-center justify-content-center border border-neutral rounded-circle text-heading hover-bg-main-600 hover-text-white transition-all'
                            href='/contact'
                          >
                            <i className='ph ph-arrow-up-right' />
                          </Link>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>
        </div>

        <div className='row justify-content-center tw-mt-12'>
          <div className='col-xl-8'>
            <div className='feature-two-title-wrap text-center'>
              <h2 className='tw-text-15 fw-normal tw-leading-tight'>
            
                Enjoy our stat of the art facilities and world class service. 
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureTwo;