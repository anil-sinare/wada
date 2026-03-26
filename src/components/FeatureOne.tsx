  // import Image from "next/image";
  // import { FC } from "react";

  // const FeatureOne: FC = () => {
  //   return (
  //     <section className='feature-area pt-120 bg-main-300'>
  //       <div className='container tw-container-1630-px'>
  //         <div className='row justify-content-center'>
  //           <div className='col-xl-8 col-lg-9 col-md-9'>
  //             <div className='section-wrapper text-center tw-mb-14 tw_fade_anim'>
  //               <h6 className='section-subtitle tw-text-xl fw-medium text-uppercase tw-mb-4 text-main-600'>
  //                 Dedicated to Your Comfort
  //               </h6>
  //               <h2 className='section-title fw-normal tw-mb-7 tw-char-animation'>
  //                 World-class Amenities To Elevate Your Stayed Experience
  //               </h2>
  //             </div>
  //           </div>
  //         </div>
  //         <div className='row'>
  //           <div className='col-xl-12'>
  //             <div className='feature-wrapper d-flex align-items-center tw-gap-7 tw_fade_anim'>
  //               {/* Item 1 */}
  //               <div className='feature-item bg-white tw-rounded-xl tw-p-8 tw-pt-14 tw-pe-20 border border-neutral'>
  //                 <div className='feature-icon tw-mb-15'>
  //                   <span className='tw-h-26'>
  //                     <Image
  //                       width={71}
  //                       height={75}
  //                       className='tw-transition'
  //                       src='/assets/images/icons/feature-icon1.svg'
  //                       alt='icon'
  //                     />
  //                   </span>
  //                 </div>
  //                 <div>
  //                   <h4 className='tw-text-2xl fw-normal'>
  //                     Rooftop Lounge facilities
  //                   </h4>
  //                 </div>
  //               </div>
  //               {/* Item 2 */}
  //               <div className='feature-item bg-white tw-rounded-xl tw-p-8 tw-pt-14 tw-pe-20 border border-neutral'>
  //                 <div className='feature-icon tw-mb-15'>
  //                   <span className='tw-h-26'>
  //                     <Image
  //                       width={59}
  //                       height={83}
  //                       className='tw-transition'
  //                       src='/assets/images/icons/feature-icon2.svg'
  //                       alt='icon'
  //                     />
  //                   </span>
  //                 </div>
  //                 <div>
  //                   <h4 className='tw-text-2xl fw-normal'>
  //                     Picnic Area with BBQ Facilities
  //                   </h4>
  //                 </div>
  //               </div>
  //               {/* Item 3 */}
  //               <div className='feature-item active bg-white tw-rounded-xl tw-p-8 tw-pt-14 tw-pe-20 border border-neutral'>
  //                 <div className='feature-icon tw-mb-15'>
  //                   <span className='tw-h-26'>
  //                     <Image
  //                       width={104}
  //                       height={101}
  //                       className='tw-transition'
  //                       src='/assets/images/icons/feature-icon3.svg'
  //                       alt='icon'
  //                     />
  //                   </span>
  //                 </div>
  //                 <div>
  //                   <h4 className='tw-text-2xl fw-normal'>Outdoor Badminton</h4>
  //                 </div>
  //               </div>
  //               {/* Item 4 */}
  //               <div className='feature-item bg-white tw-rounded-xl tw-p-8 tw-pt-14 tw-pe-20 border border-neutral'>
  //                 <div className='feature-icon tw-mb-15'>
  //                   <span className='tw-h-26'>
  //                     <Image
  //                       width={89}
  //                       height={91}
  //                       className='tw-transition'
  //                       src='/assets/images/icons/feature-icon4.svg'
  //                       alt='icon'
  //                     />
  //                   </span>
  //                 </div>
  //                 <div>
  //                   <h4 className='tw-text-2xl fw-normal'>
  //                     Children’s Playground
  //                   </h4>
  //                 </div>
  //               </div>
  //               {/* Item 5 */}
  //               <div className='feature-item bg-white tw-rounded-xl tw-p-8 tw-pt-14 tw-pe-20 border border-neutral'>
  //                 <div className='feature-icon tw-mb-15'>
  //                   <span className='tw-h-26'>
  //                     <Image
  //                       width={74}
  //                       height={78}
  //                       className='tw-transition'
  //                       src='/assets/images/icons/feature-icon5.svg'
  //                       alt='icon'
  //                     />
  //                   </span>
  //                 </div>
  //                 <div>
  //                   <h4 className='tw-text-2xl fw-normal'>
  //                     Live Music or Cultural Dance
  //                   </h4>
  //                 </div>
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </section>
  //   );
  // };

  // export default FeatureOne;


  import { FC } from "react";
import { Castle, Utensils, BedDouble, Camera, Music } from "lucide-react";

const FeatureOne: FC = () => {
  return (
    <section className='feature-area pt-120 bg-main-300'>
      <div className='container tw-container-1630-px'>
        <div className='row justify-content-center'>
          <div className='col-xl-8 col-lg-9 col-md-9'>
            <div className='section-wrapper text-center tw-mb-14 tw_fade_anim'>
              <h6 className='section-subtitle tw-text-xl fw-medium text-uppercase tw-mb-4 text-main-600'>
                Heritage & Hospitality
              </h6>
              <h2 className='section-title fw-normal tw-mb-7 tw-char-animation'>
                World Class Amenities In A 350 Year Old Legacy
              </h2>
            </div>
          </div>
        </div>
        <div className='row'>
          <div className='col-xl-12'>
            <div className='feature-wrapper d-flex align-items-center tw-gap-7 tw-overflow-x-auto tw-pb-4 tw_fade_anim'>
              
              {/* Item 1: Heritage */}
              <div className='feature-item bg-white tw-rounded-xl tw-p-8 tw-pt-14 border border-neutral tw-min-w-[280px] tw-flex tw-flex-col tw-items-center tw-text-center'>
                <div className='feature-icon tw-mb-8'>
                  <span className='tw-text-main-600 tw-flex tw-justify-center'>
                    <Castle size={60} strokeWidth={1.5} />
                  </span>
                </div>
                <div className='tw-w-full'>
                  <h4 className='tw-text-2xl fw-normal'>
                    350+ Year Old Architecture
                  </h4>
                </div>
              </div>

              {/* Item 2: Food */}
              <div className='feature-item bg-white tw-rounded-xl tw-p-8 tw-pt-14 border border-neutral tw-min-w-[280px] tw-flex tw-flex-col tw-items-center tw-text-center'>
                <div className='feature-icon tw-mb-8'>
                  <span className='tw-text-main-600 tw-flex tw-justify-center'>
                    <Utensils size={60} strokeWidth={1.5} />
                  </span>
                </div>
                <div className='tw-w-full'>
                  <h4 className='tw-text-2xl fw-normal'>
                    Authentic Wada Cuisine
                  </h4>
                </div>
              </div>

              {/* Item 3: Royal Stay (Active) */}
              <div className='feature-item active bg-white tw-rounded-xl tw-p-8 tw-pt-14 border border-neutral tw-min-w-[280px] tw-flex tw-flex-col tw-items-center tw-text-center'>
                <div className='feature-icon tw-mb-8'>
                  <span className='tw-text-white tw-flex tw-justify-center'>
                    <BedDouble size={60} strokeWidth={1.5} />
                  </span>
                </div>
                <div className='tw-w-full'>
                  <h4 className='tw-text-2xl fw-normal'>Luxury Royal Suites</h4>
                </div>
              </div>

              {/* Item 4: Photography */}
              <div className='feature-item bg-white tw-rounded-xl tw-p-8 tw-pt-14 border border-neutral tw-min-w-[280px] tw-flex tw-flex-col tw-items-center tw-text-center'>
                <div className='feature-icon tw-mb-8'>
                  <span className='tw-text-main-600 tw-flex tw-justify-center'>
                    <Camera size={60} strokeWidth={1.5} />
                  </span>
                </div>
                <div className='tw-w-full'>
                  <h4 className='tw-text-2xl fw-normal'>
                    Cinematic Photo Shoots
                  </h4>
                </div>
              </div>

              {/* Item 5: Culture */}
              <div className='feature-item bg-white tw-rounded-xl tw-p-8 tw-pt-14 border border-neutral tw-min-w-[280px] tw-flex tw-flex-col tw-items-center tw-text-center'>
                <div className='feature-icon tw-mb-8'>
                  <span className='tw-text-main-600 tw-flex tw-justify-center'>
                    <Music size={60} strokeWidth={1.5} />
                  </span>
                </div>
                <div className='tw-w-full'>
                  <h4 className='tw-text-2xl fw-normal'>
                    Folk Music & Cultural Programs
                  </h4>
                </div>
              </div>

            </div>
          </div>
        </div> 
      </div>
    </section>
  );
};

export default FeatureOne;