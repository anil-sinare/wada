// import Image from "next/image";
// import Link from "next/link";
// import { FC } from "react";

// const FooterOne: FC = () => {
//   return (
//     <footer
//       className='footer background-img position-relative z-1 overflow-hidden '
//       data-background-image='assets/images/thumbs/footer-bg.jpg'
//     >
//       <div className='container'>
//         <div className='row justify-content-center'>
//           <div className='col-xl-8'>
//             <div className='cursor-content tp-cursor-point-area_ pt-120 tw-pb-18 tw_fade_anim'>
//               <h2 className='cursor-text text-center tw-text-15 fw-normal text-white'>
//            Experience Living History. Step into the Wada’s Legacy Today.
//               </h2>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className='footer-center-space position-relative z-1'>
//         <div className='container container-two'>
//           <div className='footer-center-border tw-pt-4'>
//             <div className='row gy-5'>
//               <div
//                 className='col-xl-6 col-lg-6 col-md-8 col-sm-12 col-xs-12 aos-init aos-animate'
//                 data-aos='fade-up'
//                 data-aos-duration={1200}
//               >
//                 <div className='footer-col-1 tw_fade_anim' data-delay='.3'>
//                   <h4 className='cursor-big tw-text-9 fw-normal text--white tw-mb-8'>
//                     Get news &amp; update
//                     <br /> today
//                   </h4>
//                   <form
//                     action='#'
//                     className='tw-mt-6 position-relative form-submit d-flex tw-gap-2 align-items-center tw-mb-4 flex-wrap'
//                   >
//                     <input
//                       type='email'
//                       className='form-control tw-w-288-px  bg-white shadow-none border border-neutral-700 text-heading tw-ps-6 tw-pe-13 focus-border-main-600 tw-h-14 tw-placeholder-text-neutral-700 focus-tw-placeholder-text-hidden tw-placeholder-transition-2'
//                       placeholder='Email...'
//                       required
//                     />
//                     <button
//                       type='submit'
//                       className='tw-btn-hover-white bg-main-600 text-heading fw-bold tw-py-4 tw-px-8 tw-rounded-md transition-all d-flex tw-gap-3'
//                     >
//                       Sign Up{" "}
//                       <span>
//                         <i className='ph ph-paper-plane-tilt' />
//                       </span>
//                     </button>
//                   </form>
//                   <p className='font-heading fw-normal text-white'>
//                     By subscribing, you’re accept{" "}
//                     <Link
//                       className='text-main-600 hover-text-white text-decoration-underline'
//                       href='#'
//                     >
//                       Privacy Policy
//                     </Link>
//                   </p>
//                 </div>
//               </div>
//               <div
//                 className='col-xl-2 col-lg-6 col-md-4 col-sm-6 col-xs-6 aos-init aos-animate'
//                 data-aos='fade-up'
//                 data-aos-duration={400}
//               >
//                 <div className='footer-col-2 tw_fade_anim' data-delay='.5'>
//                   <h4 className='cursor-big tw-text-505 fw-normal text--white tw-mb-8'>
//                     Our Devision
//                   </h4>
//                   <ul className='d-flex flex-column tw-gap-4'>
//                     <li>
//                       <Link
//                         href='#'
//                         className='text--white hover-text-main-600 hover-underline'
//                       >
//                         Home
//                       </Link>
//                     </li>
//                     <li>
//                       <Link
//                         href='#'
//                         className='text--white hover-text-main-600 hover-underline'
//                       >
//                         About Us
//                       </Link>
//                     </li>
//                     <li>
//                       <Link
//                         href='#'
//                         className='text--white hover-text-main-600 hover-underline'
//                       >
//                         Gallery
//                       </Link>
//                     </li>
//                     <li>
//                       <Link
//                         href='#'
//                         className='text--white hover-text-main-600 hover-underline'
//                       >
//                         Booking
//                       </Link>
//                     </li>
//                     <li>
//                       <Link
//                         href='#'
//                         className='text--white hover-text-main-600 hover-underline'
//                       >
//                         Contact
//                       </Link>
//                     </li>
                  
//                   </ul>
//                 </div>
//               </div>
//               <div
//                 className='col-xl-2 col-lg-6 col-md-8 col-sm-6 col-xs-6 aos-init aos-animate'
//                 data-aos='fade-up'
//                 data-aos-duration={600}
//               >
//                 <div className='footer-col-3 tw_fade_anim' data-delay='.7'>
                
//                   <ul className='d-flex flex-column tw-gap-4'>
//                     <li>
//                       <Link
//                         href='/contact'
//                         className='text--white hover-text-main-600 hover-underline'
//                       >
//                         Gulani, Vafgaon Road, Rajgurunagar, Pune, Maharashtra
//                       </Link>
//                     </li>
//                     <li>
//                       <Link
//                         href='/faq'
//                         className='text--white hover-text-main-600 hover-underline'
//                       >
//                         shreyas@saanreya.com
//                       </Link>
//                     </li>
//                     <li>
//                       <Link
//                         href='#'
//                         className='text--white hover-text-main-600 hover-underline'
//                       >
//                         + 91 7972194411
//                       </Link>
//                     </li>
                  
//                   </ul>
//                 </div>
//               </div>
    
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className='container'>
//         {/* bottom Footer */}
//         <div className='footer-bottom tw-py-3'>
//           <div className='container container-two'>
//             <div className='footer-bottom-wrap d-flex align-items-center justify-content-between tw-gap-4 flex-wrap'>
//               <div className='mb-0 aos-init tw_fade_anim' data-delay='.3'>
//                 <Link href='/' className=''>
//                   <Image
//                     width={202}
//                     height={65}
//                     src='/assets/images/as/wlogo.webp'
//                     alt='Logo'
//                   />
//                 </Link>
//               </div>
//               <ul
//                 className='footer-bottom-social d-flex align-items-center tw-gap-6 aos-init tw_fade_anim'
//                 data-delay='.5'
//               >
//                 <li>
//                   <Link
//                     href='https://www.facebook.com'
//                     className='text--white tw-text-lg hover-text-main-600'
//                   >
//                     <i className='ph-bold ph-facebook-logo' />
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     href='https://www.twitter.com'
//                     className='text--white tw-text-lg hover-text-main-600'
//                   >
//                     <i className='ph-bold ph-twitter-logo' />
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     href='https://www.linkedin.com'
//                     className='text--white tw-text-lg hover-text-main-600'
//                   >
//                     <i className='ph-bold ph-instagram-logo' />
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     href='https://www.pinterest.com'
//                     className='text--white tw-text-lg hover-text-main-600'
//                   >
//                     <i className='ph-bold ph-dribbble-logo' />
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     href='https://www.pinterest.com'
//                     className='text--white tw-text-lg hover-text-main-600'
//                   >
//                     <i className='ph-bold ph-youtube-logo' />
//                   </Link>
//                 </li>
//               </ul>
//               <p
//                 className='text--white text-line-1 fw-medium tw-text-lg aos-init tw_fade_anim'
//                 data-delay='.7'
//               >
//                 Made with ❤️ by{" "}
//                 <Link
//                   href='/'
//                   className='fw-semibold text-main-600 hover-underline hover-text-white'
//                 >
//                 Gaikwad Sardar Wada
//                 </Link>
              
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default FooterOne;




import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

const FooterOne: FC = () => {
  return (
    <footer
      className='footer background-img position-relative z-1 overflow-hidden'
      style={{ backgroundImage: "url('/assets/images/as/5 (1)-optimized (1).webp')", backgroundSize: 'cover' }}
    >
      <div className='container'>
        <div className='row justify-content-center'>
          <div className='col-xl-10'>
            {/* Reduced padding for a tighter look */}
            <div className='pt-16 pb-2 tw_fade_anim text-center' data-delay='.3'>
              <h2 className='tw-text-4xl md:tw-text-6xl lg:tw-text-7xl mt-3 fw-normal text-white tw-leading-tight'>
                Experience Living History. <br className="d-none d-md-block" /> 
                Step into the Wada’s Legacy.
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className='footer-center-space position-relative z-1'>
        <div className='container'>
          <div className='footer-center-border tw-pt-8 tw-border-t tw-border-white/10'>
            <div className='row gy-5'>
              {/* Newsletter - Compact version */}
              <div className='col-lg-5 col-md-12'>
                <div className='footer-col-1 tw_fade_anim' data-delay='.3'>
                  <h4 className='tw-text-2xl fw-normal text-white tw-mb-6'>
                    Get heritage updates
                  </h4>
                  <form action='#' className='d-flex tw-gap-2 align-items-center  flex-wrap'>
                    <input
                      type='email'
                      className='form-control tw-w-full md:tw-w-72 bg-white/10 border-white/20 text-white tw-h-12 tw-ps-4 focus-border-main-600'
                      placeholder='Email address...'
                      required
                    />
                    <button
                      type='submit'
                      className='bg-main-600 text-white fw-bold tw-py-3 tw-px-6 tw-rounded-md hover:bg-white hover:text-black transition-all d-flex align-items-center tw-gap-2'
                    >
                      Join <i className='ph ph-paper-plane-tilt' />
                    </button>
                  </form>
                </div>
              </div>

              {/* Navigation Links */}
              <div className='col-lg-3 col-6'>
                <div className='footer-col-2 tw_fade_anim' data-delay='.5'>
                  <h4 className='tw-text-lg fw-bold text-white tw-mb-6 text-uppercase tracking-widest'>Navigation</h4>
                  <ul className='d-flex flex-column tw-gap-3'>
                    {['Home', 'About Us', 'Gallery', 'Booking', 'Contact'].map((link) => (
                      <li key={link}>
                        <Link href='#' className='text-white/70 hover-text-main-600 transition-all'>
                          {link}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Contact Info */}
              <div className='col-lg-4 col-6'>
                <div className='footer-col-3 tw_fade_anim' data-delay='.7'>
                  <h4 className='tw-text-lg fw-bold text-white tw-mb-6 text-uppercase tracking-widest'>Visit Us</h4>
                  <ul className='d-flex flex-column tw-gap-4'>
                    <li className='text-white/70 tw-text-sm'>
                      Gulani, Wafgaon Road, Rajgurunagar,<br /> Pune, Maharashtra
                    </li>
                    <li>
                      <Link href='mailto:shreyas@saanreya.com' className='text-white/70 hover-text-main-600'>
                        shreyas@saanreya.com
                      </Link>
                    </li>
                    <li>
                      <Link href='tel:+917972194411' className='text-white/70 hover-text-main-600 fw-bold'>
                        +91 7972194411
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className='footer-bottom  tw-py-6 tw-border-t tw-border-white/10'>
        <div className='container'>
          <div className='d-flex flex-column flex-md-row align-items-center justify-content-between tw-gap-6'>
            <Link href='/' className='tw_fade_anim' data-delay='.3'>
              <Image width={120} height={50} src='/assets/images/as/wlogo.webp' alt='Gaikwad Wada Logo' />
            </Link>

            <ul className='d-flex align-items-center tw-gap-6 tw_fade_anim' data-delay='.5'>
              {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => (
                <li key={social}>
                  <Link href='#' className='text-white/50 tw-text-xl hover-text-main-600 transition-all'>
                    <i className={`ph-bold ph-${social}-logo`} />
                  </Link>
                </li>
              ))}
            </ul>

            <p className='text-white/50 tw-text-sm tw_fade_anim' data-delay='.7'>
              © 2026 Gaikwad Sardar Wada. Built by <span className="text-main-600">Saanreya</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterOne;