// "use client";
// import { FC } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";

// const TestimonialOne: FC = () => {
//   return (
//     <section className='testimonial-area testimonial-panel-area py-120 position-relative z-1'>
//       <div className='container'>
//         <div className='row justify-content-center'>
//           <div className='col-xl-7'>
//             <div
//               className='section-wrapper text-center tw-mb-14 tw_fade_anim'
//               data-delay='.3'
//             >
//               <h6 className='section-subtitle tw-text-xl fw-medium text-uppercase tw-mb-4 text-main-600'>
//                 Voices of Satisfaction
//               </h6>
//               <h2 className='section-title fw-normal tw-mb-7 tw-char-animation'>
//      Gaikwad Sardar Wada
//               </h2>
//             </div>
//           </div>
//         </div>
//         <div className='row tw-mb-6'>
//           <div className='col-xl-12'>
//             <Swiper
//               className='service-active'
//               modules={[Autoplay]}
//               slidesPerView={1}
//               spaceBetween={20}
//               loop={true}
//               speed={5000}
//               autoplay={{ delay: 0, disableOnInteraction: false }}
//             >
//               <SwiperSlide>
//                 {/* item one */}
//                 <div className='row testimonial-panel position-relative z-2 tw-mb-8'>
//                   <div className='col-xl-12'>
//                     <div className='bg-white tw-rounded-2xl tw-p-2'>
//                       <div className='testimonial-wrapper bg-neutral-400 d-flex align-items-center tw-gap-16 tw-p-10'>
//                         {/* <div className='testimonial-thumb position-relative z-1'>
//                           <Image
//                             width={253}
//                             height={314}
//                             className='tw-rounded-lg'
//                             src='/assets/images/thumbs/testimonial-img1.jpg'
//                             alt='Image'
//                           />
//                           <div className='position-absolute start-0 top-0 tw-mt-3 tw-ms-3'>
//                             <span className='tw-w-16 tw-h-16 lh-1 d-inline-flex justify-content-center align-items-center bg-white rounded-circle tw-text-9 text-main-600'>
//                               <i className='ph ph-quotes' />
//                             </span>
//                           </div>
//                         </div> */}
//                         <div>
//                        <p className='testimonial-paragraph tw-mb-8'>
//   "A 350-year-old masterpiece. The teak pillars and open courtyard offer a 
//   peace that modern luxury can't match the perfect heritage backdrop."
// </p>
//                           <div className='d-flex justify-content-between flex-wrap row-gap-2'>
//                             <div>
//                               <h4 className='tw-text-3xl fw-normal'>
//                        Amit Shinde
//                               </h4>
//                               <p className='font-heading fw-normal'>
//                                 Creative Director
//                               </p>
//                             </div>
//                             <div className='testimonial-review d-flex align-items-center tw-gap-2 bg-white tw-rounded-3xl tw-px-8'>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </SwiperSlide>
//               <SwiperSlide>
//                 {/* item two */}
//                 <div className='row testimonial-panel position-relative z-2 tw-mb-8'>
//                   <div className='col-xl-12'>
//                     <div className='bg-white tw-rounded-2xl tw-p-2'>
//                       <div className='testimonial-wrapper bg-neutral-400 d-flex align-items-center tw-gap-16 tw-p-10'>
//                         {/* <div className='testimonial-thumb position-relative z-1'>
//                           <Image
//                             width={253}
//                             height={314}
//                             className='tw-rounded-lg'
//                             src='/assets/images/thumbs/testimonial-img2.jpg'
//                             alt='Image'
//                           />
//                           <div className='position-absolute start-0 top-0 tw-mt-3 tw-ms-3'>
//                             <span className='tw-w-16 tw-h-16 lh-1 d-inline-flex justify-content-center align-items-center bg-white rounded-circle tw-text-9 text-main-600'>
//                               <i className='ph ph-quotes' />
//                             </span>
//                           </div>
//                         </div> */}
//                         <div>
//                        <p className='testimonial-paragraph tw-mb-8'>
//   "Choosing the Wada for our engagement was the best decision. 
//   Saanreya preserves the 350 year old soul while perfectly 
//   hosting modern events. Timeless and proud."
// </p>
//                           <div className='d-flex justify-content-between flex-wrap row-gap-2'>
//                             <div>
//                               <h4 className='tw-text-3xl fw-normal'>
//                                 Piter Bowman
//                               </h4>
//                               <p className='font-heading fw-normal'>
//                                 Creative Director
//                               </p>
//                             </div>
//                             <div className='testimonial-review d-flex align-items-center tw-gap-2 bg-white tw-rounded-3xl tw-px-8'>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </SwiperSlide>
//               <SwiperSlide>
//                 {/* item three */}
//                 <div className='row testimonial-panel position-relative z-2 tw-mb-8'>
//                   <div className='col-xl-12'>
//                     <div className='bg-white tw-rounded-2xl tw-p-2'>
//                       <div className='testimonial-wrapper bg-neutral-400 d-flex align-items-center tw-gap-16 tw-p-10'>
//                         {/* <div className='testimonial-thumb position-relative z-1'>
//                           <Image
//                             width={253}
//                             height={314}
//                             className='tw-rounded-lg'
//                             src='/assets/images/thumbs/testimonial-img3.jpg'
//                             alt='Image'
//                           />
//                           <div className='position-absolute start-0 top-0 tw-mt-3 tw-ms-3'>
//                             <span className='tw-w-16 tw-h-16 lh-1 d-inline-flex justify-content-center align-items-center bg-white rounded-circle tw-text-9 text-main-600'>
//                               <i className='ph ph-quotes' />
//                             </span>
//                           </div>
//                         </div> */}
//                         <div>
//                        <p className='testimonial-paragraph tw-mb-8'>
//   "A dream for photographers. The light on the carved balconies is 
//   incredible it feels like a living piece of history, not a museum."
// </p>
//                           <div className='d-flex justify-content-between flex-wrap row-gap-2'>
//                             <div>
//                               <h4 className='tw-text-3xl fw-normal'>
//                                 Anjali Kulkarni
//                               </h4>
//                               <p className='font-heading fw-normal'>
//                                 Creative Director
//                               </p>
//                             </div>
//                             <div className='testimonial-review d-flex align-items-center tw-gap-2 bg-white tw-rounded-3xl tw-px-8'>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                               <span className='tw-text-xl text-main-600 d-inline-block lh-1'>
//                                 <i className='ph ph-star' />
//                               </span>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </SwiperSlide>
//             </Swiper>
//           </div>
//         </div>
//         <div className='row'>
//           <div className='col-xl-12'>
//             <div className='text-center'>
//               <Link
//                 className='tw-btn-hover-black bg-main-600 tw-py-5 tw-px-12 text-capitalize text-heading font-heading d-inline-flex align-items-center tw-gap-2 tw-rounded-lg'
//                 href='/contact'
//               >
//                 Booking today{" "}
//                 <span className='d-inline-block lh-1 tw-text-lg'>
//                   <i className='ph ph-arrow-up-right' />
//                 </span>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className=''>
//         <Image
//           width={1920}
//           height={338}
//           className='testimonial-bg-shape position-absolute z-n1'
//           src='/assets/images/shapes/testimonial-bg-shape.png'
//           alt='shape'
//         />
//       </div>
//     </section>
//   );
// };

// export default TestimonialOne;






"use client";
import { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

const TestimonialOne: FC = () => {
  return (
    <section className="testimonial-area testimonial-panel-area tw-py-6 md:tw-py-24 position-relative z-1">
      <div className="container">

        {/* Heading */}
        <div className="row justify-content-center">
          <div className="col-xl-7">
            <div className="section-wrapper text-center tw-mb-4 md:tw-mb-14">
              <h6 className="section-subtitle tw-text-sm md:tw-text-xl fw-medium text-uppercase tw-mb-1 md:tw-mb-4 text-main-600">
                Voices of Satisfaction
              </h6>
              <h2 className="section-title fw-normal tw-text-lg md:tw-text-3xl tw-mb-3 md:tw-mb-7">
                Gaikwad Sardar Wada
              </h2>
            </div>
          </div>
        </div>

        {/* Slider */}
        <div className="row tw-mb-3 md:tw-mb-6">
          <div className="col-xl-12">
            <Swiper
              modules={[Autoplay]}
              slidesPerView={1.1}   /* 👈 small peek effect */
              centeredSlides={true}
              spaceBetween={10}
              loop={true}
              speed={3500}
              autoplay={{ delay: 0, disableOnInteraction: false }}
              breakpoints={{
                768: {
                  slidesPerView: 1,
                  centeredSlides: false,
                  spaceBetween: 20,
                },
              }}
            >
              
              {[
                {
                  text: "A 350-year-old masterpiece. The courtyard feels timeless.",
                  name: "Amit Shinde",
                },
                {
                  text: "Perfect place for our engagement. Heritage meets modern comfort.",
                  name: "Piter Bowman",
                },
                {
                  text: "A dream location for photography. Stunning light and structure.",
                  name: "Anjali Kulkarni",
                },
              ].map((item, i) => (
                <SwiperSlide key={i}>
                  
                  <div className="testimonial-panel tw-mb-3 md:tw-mb-8">
                    <div className="bg-white tw-rounded-lg md:tw-rounded-2xl tw-p-1 md:tw-p-2">

                      <div className="testimonial-wrapper bg-neutral-400 d-flex flex-column tw-gap-2 md:tw-gap-16 tw-p-3 md:tw-p-10">
                        
                        {/* TEXT */}
                        <p className="testimonial-paragraph tw-text-xs md:tw-text-base tw-mb-2 md:tw-mb-8 leading-relaxed">
                          {item.text}
                        </p>

                        {/* NAME + STARS */}
                        <div className="d-flex justify-content-between align-items-center flex-wrap tw-gap-2">
                          
                          <div>
                            <h4 className="tw-text-sm md:tw-text-3xl fw-normal">
                              {item.name}
                            </h4>
                            <p className="tw-text-xs md:tw-text-base text-gray-500">
                              Guest
                            </p>
                          </div>

                          {/* Stars */}
                          <div className="testimonial-review d-flex align-items-center tw-gap-1 bg-white tw-rounded-full tw-px-3 md:tw-px-6 tw-py-1">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className="tw-text-xs md:tw-text-lg text-main-600">
                                <i className="ph ph-star" />
                              </span>
                            ))}
                          </div>

                        </div>

                      </div>
                    </div>
                  </div>

                </SwiperSlide>
              ))}

            </Swiper>
          </div>
        </div>

        {/* Button */}
        <div className="row">
          <div className="col-xl-12">
            <div className="text-center">
              <Link
                className="tw-btn-hover-black bg-main-600 tw-py-2 md:tw-py-5 tw-px-6 md:tw-px-12 d-inline-flex align-items-center tw-gap-2 tw-rounded-lg text-sm md:text-base"
                href="/contact"
              >
                Booking today
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* Background */}
      <Image
        width={1920}
        height={338}
        className="testimonial-bg-shape position-absolute z-n1"
        src="/assets/images/shapes/testimonial-bg-shape.png"
        alt="shape"
      />
    </section>
  );
};

export default TestimonialOne;