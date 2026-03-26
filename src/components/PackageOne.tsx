import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

const PackageOne: FC = () => {
  return (
    <section className="package-area py-120">
      <div className="container-fluid">

        {/* Heading */}
        <div className="row justify-content-center">
          <div className="col-xl-7">
            <div className="text-center mb-5">
              <h6 className="text-uppercase text-main-600 mb-2">
                Where Luxury Meets Warmth
              </h6>
              <h2>
                Discover Exclusive Wada Packages For Every Taste & Occasion
              </h2>
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className="row justify-content-center">
          <div className="col-xl-12">
            <div className="d-flex gap-4 flex-wrap justify-content-center">

              {/* BIG IMAGE */}
              <div className="position-relative rounded overflow-hidden" style={{ width: "420px", height: "550px" }}>
                <Link href="/destination-details">
                  <Image
                    src="/assets/images/as/img15-optimized.webp"
                    alt="thumb"
                    fill
                    className="object-fit-cover"
                  />
                </Link>
              </div>

              {/* RIGHT SIDE GRID */}
              <div className="d-flex flex-column gap-4">

                {/* Row 1 */}
                <div className="d-flex gap-4">
                  <div className="position-relative rounded overflow-hidden" style={{ width: "250px", height: "260px" }}>
                    <Link href="/destination-details">
                      <Image
                        src="/assets/images/as/img11-optimized.webp"
                        alt="thumb"
                        fill
                        className="object-fit-cover"
                      />
                    </Link>
                  </div>

                  <div className="position-relative rounded overflow-hidden" style={{ width: "250px", height: "260px" }}>
                    <Link href="/destination-details">
                      <Image
                        src="/assets/images/as/17-optimized (1).webp"
                        alt="thumb"
                        fill
                        className="object-fit-cover"
                      />
                    </Link>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="d-flex gap-4">
                  <div className="position-relative rounded overflow-hidden" style={{ width: "250px", height: "260px" }}>
                    <Link href="/destination-details">
                      <Image
                        src="/assets/images/as/5 (1)-optimized (1).webp"
                        alt="thumb"
                        fill
                        className="object-fit-cover"
                      />
                    </Link>
                  </div>

                  <div className="position-relative rounded overflow-hidden" style={{ width: "250px", height: "260px" }}>
                    <Link href="/destination-details">
                      <Image
                        src="/assets/images/as/img12-optimized.webp"
                        alt="thumb"
                        fill
                        className="object-fit-cover"
                      />
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Button */}
        <div className="text-center mt-5">
          <Link
            href="/about"
            className="bg-main-600 text-white px-5 py-3 rounded text-uppercase"
          >
            EXPLORE MORE →
          </Link>
        </div>

      </div>
    </section>
  );
};

export default PackageOne;