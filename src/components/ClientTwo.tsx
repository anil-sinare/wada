"use client";

import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { FC } from "react";
import { Pagination, Autoplay } from "swiper/modules";

const ClientTwo: FC = () => {
  const swiperRef = useRef<Swiper | null>(null);

  useEffect(() => {
    Swiper.use([Pagination, Autoplay]);

    swiperRef.current = new Swiper(".testimonial-two-active", {
      slidesPerView: 2,
      spaceBetween: 30,
      loop: true,
      speed: 3000,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      breakpoints: {
        0: { slidesPerView: 1 },
        576: { slidesPerView: 1 },
        768: { slidesPerView: 1 },
        992: { slidesPerView: 2 },
        1200: { slidesPerView: 2 },
      },
      pagination: {
        el: ".testimonial-two-dots",
        clickable: true,
      },
    });

    return () => swiperRef.current?.destroy(true, true);
  }, []);

  return (
    <section className='tw-pt-20 pb-120 client_two'>
      <div className='container'>
        <div className='row justify-content-center'>
          <div className='col-xl-9'>
            <div className='section-two-wrapper text-center tw-mb-14 tw_fade_anim'>
              <h6 className='section-two-subtitle tw-text-xl text-uppercase text-neutral-800 tw-mb-6'>
                Voices of Our Heritage Guests
              </h6>
              <h2 className='section-two-title tw-text-16 fw-normal tw-char-animation'>
                Authentic Experiences and Royal Hospitality at Gaikwad Sardar Wada
              </h2>
            </div>
          </div>
        </div>
        <div className='row'>
          <div className='testimonial-two-slider position-relative z-1 tw_fade_anim'>
            <div className='testimonial-two-active swiper-container'>
              <div className='swiper-wrapper d-flex align-items-center'>
                
                {/* Review 1 */}
                <div className='testimonial-two-wrapper tw-rounded-xl border tw-pt-17 tw-ps-11 tw-pe-13 tw-pb-9 border-main-600 swiper-slide'>
                  <div className='testimonial-two-review tw-mb-6'>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className='text-main-600 tw-text-lg'>
                        <i className='ph ph-star' />
                      </span>
                    ))}
                  </div>
                  <div>
                    <p className='testimonial-two-paragraph font-heading fw-normal text-heading tw-pb-8 tw-mb-8'>
                      “The stay was truly royal. Admiring the historic architecture 
                      while enjoying modern comforts was a unique experience. 
                      The authentic Maharashtrian cuisine served here is simply unmatched!”
                    </p>
                  </div>
                  <div className='d-flex align-items-center tw-gap-6'>
                    <div className='tw-w-16 tw-h-16 tw-rounded-full bg-neutral-100 d-flex align-items-center justify-content-center border'>
                      <i className='ph ph-user-circle tw-text-4xl text-neutral-600' />
                    </div>
                    <div>
                      <h4 className='tw-text-505 fw-normal tw-mb-1'>Rajesh Deshmukh</h4>
                      <p className='mb-0 font-heading fw-normal tw-text-sm'>Heritage Enthusiast</p>
                    </div>
                  </div>
                </div>

                {/* Review 2 */}
                <div className='testimonial-two-wrapper tw-rounded-xl border tw-pt-17 tw-ps-11 tw-pe-13 tw-pb-9 border-main-600 swiper-slide'>
                  <div className='testimonial-two-review tw-mb-6'>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className='text-main-600 tw-text-lg'>
                        <i className='ph ph-star' />
                      </span>
                    ))}
                  </div>
                  <div>
                    <p className='testimonial-two-paragraph font-heading fw-normal text-heading tw-pb-8 tw-mb-8'>
                      “A perfect blend of culture and serenity. The attention to 
                      detail in preserving the Sardar era lifestyle is commendable. 
                      The staff makes you feel like a member of the royal family.”
                    </p>
                  </div>
                  <div className='d-flex align-items-center tw-gap-6'>
                    <div className='tw-w-16 tw-h-16 tw-rounded-full bg-neutral-100 d-flex align-items-center justify-content-center border'>
                      <i className='ph ph-user-circle tw-text-4xl text-neutral-600' />
                    </div>
                    <div>
                      <h4 className='tw-text-505 fw-normal tw-mb-1'>Snehal Patil</h4>
                      <p className='mb-0 font-heading fw-normal tw-text-sm'>Cultural Traveler</p>
                    </div>
                  </div>
                </div>

                {/* Review 3 */}
                <div className='testimonial-two-wrapper tw-rounded-xl border tw-pt-17 tw-ps-11 tw-pe-13 tw-pb-9 border-main-600 swiper-slide'>
                  <div className='testimonial-two-review tw-mb-6'>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className='text-main-600 tw-text-lg'>
                        <i className='ph ph-star' />
                      </span>
                    ))}
                  </div>
                  <div>
                    <p className='testimonial-two-paragraph font-heading fw-normal text-heading tw-pb-8 tw-mb-8'>
                      “Beautifully maintained Wada with a peaceful atmosphere. 
                      The wooden carvings and the courtyard are breathtaking. 
                      An ideal place to escape the city and dive into history.”
                    </p>
                  </div>
                  <div className='d-flex align-items-center tw-gap-6'>
                    <div className='tw-w-16 tw-h-16 tw-rounded-full bg-neutral-100 d-flex align-items-center justify-content-center border'>
                      <i className='ph ph-user-circle tw-text-4xl text-neutral-600' />
                    </div>
                    <div>
                      <h4 className='tw-text-505 fw-normal tw-mb-1'>Vikram Shinde</h4>
                      <p className='mb-0 font-heading fw-normal tw-text-sm'>History Buff</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
            <div className='testimonial-two-dots text-center dots-color tw-mt-10'></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientTwo;