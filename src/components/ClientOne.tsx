// import { FC } from "react";

// const ClientOne: FC = () => {
//   return (
//     <section className='pb-120'>
//       <div className='container'>
//         <div className='border-bottom border-neutral-200 tw-mb-11'>
//           <div className='row align-items-center justify-content-between'>
//             <div className='col-xl-8 col-lg-8'>
//               <div
//                 className='section-wrapper tw-mb-14 tw_fade_anim'
//                 data-delay='.3'
//               >
//                 <h6 className='section-subtitle tw-text-xl fw-medium text-uppercase tw-mb-4 text-main-600'>
//                   Driven by Service, Inspired by You
//                 </h6>
//                 <h2 className='section-title fw-normal tw-mb-7 tw-char-animation'>
//                   We Don’t Just Manage Rooms – We Tell Jokes, Drink Coffee, And
//                   Dance When No One’s Watching!
//                 </h2>
//               </div>
//             </div>
//             <div className='col-xl-3 col-lg-3'>
//               <div
//                 className='counter-right bg-main-600 rounded-circle lh-1 d-inline-flex align-items-center justify-content-center flex-column tw_fade_anim'
//                 data-delay='.5'
//               >
//                 <h6 className='tw-text-7 fw-normal tw-mb-2'>Sophie Graham</h6>
//                 <p>Chief Sustainability Officer</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className='container'>
//         <div className='row'>
//           <div className='col-xl-4 col-lg-6 col-md-6 col-sm-6'>
//             <div className='counter-wrap tw-mb-8 tw_fade_anim' data-delay='.3'>
//               <div className='counter-content'>
//                 <span className='tw-text-xl fw-medium text-heading font-heading tw-mb-10'>
//                   Clients
//                 </span>
//                 <h2 className='counter-title fw-semibold font-heading text-main-600 tw-text-23 fw-normal tw-mb-6'>
//                   <span
//                     className='purecounter'
//                     data-purecounter-duration={1}
//                     data-purecounter-end={1}
//                   />
//                   .5k
//                 </h2>
//                 <p className='counter-paragraph tw-text-lg fw-medium'>
//                   satisfied Client’s have trusted us
//                   <br /> with their cyber security need
//                 </p>
//               </div>
//             </div>
//           </div>
//           <div className='col-xl-4 col-lg-6 col-md-6 col-sm-6'>
//             <div className='counter-wrap tw-mb-8 tw_fade_anim' data-delay='.5'>
//               <div className='counter-content'>
//                 <span className='tw-text-xl fw-medium text-heading font-heading tw-mb-10'>
//                   Team Member
//                 </span>
//                 <h2 className='counter-title fw-semibold font-heading text-main-600 tw-text-23 fw-normal tw-mb-6'>
//                   <span
//                     className='purecounter'
//                     data-purecounter-duration={1}
//                     data-purecounter-end={150}
//                   />
//                   +
//                 </h2>
//                 <p className='counter-paragraph tw-text-lg fw-medium'>
//                   satisfied Client’s have trusted us
//                   <br /> with their cyber security need
//                 </p>
//               </div>
//             </div>
//           </div>
//           <div className='col-xl-4 col-lg-6 col-md-6 col-sm-6'>
//             <div className='counter-wrap tw-mb-8 tw_fade_anim' data-delay='.7'>
//               <div className='counter-content'>
//                 <span className='tw-text-xl fw-medium text-heading font-heading tw-mb-10'>
//                   Success
//                 </span>
//                 <h2 className='counter-title fw-semibold font-heading text-main-600 tw-text-23 fw-normal tw-mb-6'>
//                   <span
//                     className='purecounter'
//                     data-purecounter-duration={1}
//                     data-purecounter-end={96}
//                   />
//                   %
//                 </h2>
//                 <p className='counter-paragraph tw-text-lg fw-medium'>
//                   satisfied Client’s have trusted us
//                   <br /> with their cyber security need
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ClientOne;


import { FC } from "react";

const ClientOne: FC = () => {
  return (
    <section className='pb-120'>
      <div className='container'>
        <div className='border-bottom border-neutral-200 tw-mb-11'>
          <div className='row align-items-center justify-content-between'>
            
            {/* LEFT CONTENT */}
            <div className='col-xl-8 col-lg-8'>
              <div
                className='section-wrapper tw-mb-14 tw_fade_anim'
                data-delay='.3'
              >
                <h6 className='section-subtitle tw-text-xl fw-medium text-uppercase tw-mb-4 text-main-600'>
                  Saanreya
                </h6>

                <h2 className='section-title fw-normal tw-mb-7 tw-char-animation'>
                  We don’t change spaces  we understand them and help them grow.
                </h2>

                <p className='tw-text-lg text-gray-600'>
                  Every property has its own identity. We refine it with intention,
                  enhance its experience, and build sustainable revenue 
                  without losing its originality.
                </p>
              </div>
            </div>

            {/* RIGHT CIRCLE */}
            <div className='col-xl-3 col-lg-3'>
              <div
                className='counter-right bg-main-600 rounded-circle lh-1 d-inline-flex align-items-center justify-content-center flex-column tw_fade_anim text-center'
                data-delay='.5'
              >
                <h6 className='tw-text-7 fw-normal tw-mb-2'>350+</h6>
                <p className='text-white mb-0'>
                  Years of Heritage Value
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* COUNTERS */}
      <div className='container'>
        <div className='row'>

          {/* PROPERTIES */}
          <div className='col-xl-4 col-lg-6 col-md-6 col-sm-6'>
            <div className='counter-wrap tw-mb-8 tw_fade_anim' data-delay='.3'>
              <div className='counter-content'>
                <span className='tw-text-xl fw-medium text-heading font-heading tw-mb-10'>
                  Properties
                </span>
                <h2 className='counter-title fw-semibold font-heading text-main-600 tw-text-23 fw-normal tw-mb-6'>
                  <span
                    className='purecounter'
                    data-purecounter-duration={1}
                    data-purecounter-end={25}
                  />
                  +
                </h2>
                <p className='counter-paragraph tw-text-lg fw-medium'>
                  spaces transformed through identity-based strategy
                  <br /> and thoughtful design
                </p>
              </div>
            </div>
          </div>

          {/* EXPERIENCES */}
          <div className='col-xl-4 col-lg-6 col-md-6 col-sm-6'>
            <div className='counter-wrap tw-mb-8 tw_fade_anim' data-delay='.5'>
              <div className='counter-content'>
                <span className='tw-text-xl fw-medium text-heading font-heading tw-mb-10'>
                  Experiences
                </span>
                <h2 className='counter-title fw-semibold font-heading text-main-600 tw-text-23 fw-normal tw-mb-6'>
                  <span
                    className='purecounter'
                    data-purecounter-duration={1}
                    data-purecounter-end={120}
                  />
                  +
                </h2>
                <p className='counter-paragraph tw-text-lg fw-medium'>
                  curated stays, shoots, and events
                  <br /> designed with authenticity and culture
                </p>
              </div>
            </div>
          </div>

          {/* ADVANTAGE / SUCCESS */}
          <div className='col-xl-4 col-lg-6 col-md-6 col-sm-6'>
            <div className='counter-wrap tw-mb-8 tw_fade_anim' data-delay='.7'>
              <div className='counter-content'>
                <span className='tw-text-xl fw-medium text-heading font-heading tw-mb-10'>
                  Growth
                </span>
                <h2 className='counter-title fw-semibold font-heading text-main-600 tw-text-23 fw-normal tw-mb-6'>
                  <span
                    className='purecounter'
                    data-purecounter-duration={1}
                    data-purecounter-end={96}
                  />
                  %
                </h2>
                <p className='counter-paragraph tw-text-lg fw-medium'>
                  higher engagement and revenue
                  <br /> through personalized property positioning
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ClientOne;