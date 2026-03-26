"use client";

import { FC, useState } from "react";

interface GalleryItem {
  imgSrc: string;
  alt: string;
}

const galleryData: GalleryItem[] = [
  { imgSrc: "assets/images/as/img15-optimized.webp", alt: "Gallery Image 1" },
  { imgSrc: "assets/images/as/img13-optimized.webp", alt: "Gallery Image 2" },
  { imgSrc: "assets/images/as/img6-optimized.webp", alt: "Gallery Image 3" },
  { imgSrc: "assets/images/as/img-optimized.webp", alt: "Gallery Image 4" },
  { imgSrc: "assets/images/as/images (1)-optimized.webp", alt: "Gallery Image 5" },
  { imgSrc: "assets/images/as/Dhepewada_decorsutra-optimized (1).webp", alt: "Gallery Image 6" },
  { imgSrc: "assets/images/as/ci-optimized (1).webp", alt: "Gallery Image 7" },
  { imgSrc: "assets/images/as/img1-optimized.webp", alt: "Gallery Image 8" },


    { imgSrc: "assets/images/as/img10-optimized.webp", alt: "Gallery Image 9" },
  { imgSrc: "assets/images/as/img9-optimized.webp", alt: "Gallery Image 10" },
  { imgSrc: "assets/images/as/img8-optimized.webp", alt: "Gallery Image 11" },
  { imgSrc: "assets/images/as/img11-optimized.webp", alt: "Gallery Image 12" },
  { imgSrc: "assets/images/as/17-optimized (1).webp", alt: "Gallery Image 13" },
  { imgSrc: "assets/images/as/img12-optimized.webp", alt: "Gallery Image 14" },
  { imgSrc: "assets/images/as/5 (1)-optimized (1).webp", alt: "Gallery Image 15" },
  { imgSrc: "assets/images/as/-optimized.webp", alt: "Gallery Image 16" },



    { imgSrc: "assets/images/as/img4-optimized.webp", alt: "Gallery Image 17" },
  { imgSrc: "assets/images/as/img2-optimized.webp", alt: "Gallery Image 18" },
    { imgSrc: "assets/images/as/img5-optimized.webp", alt: "Gallery Image 16" },
  { imgSrc: "assets/images/as/l3.webp", alt: "Gallery Image 19" },

];

const GalleryInner: FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const cardStyle: React.CSSProperties = {
    position: "relative",
    borderRadius: "12px",
    overflow: "hidden",
    marginBottom: "20px",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
    transition: "transform 0.3s",
  };

  const hoverOverlayStyle: React.CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: "2rem",
    opacity: 0,
    transition: "opacity 0.3s",
  };

  return (
    <section
      style={{
        backgroundColor: "#1a1a1a",
        padding: "50px 15px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "15px",
            justifyContent: "space-between",
          }}
        >
          {galleryData.map((item, index) => (
            <div
              key={index}
              style={{
                flex: "1 1 calc(25% - 15px)",
                minWidth: "200px",
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                style={{
                  ...cardStyle,
                  transform: hoveredIndex === index ? "scale(1.05)" : "scale(1)",
                }}
              >
                <img
                  src={item.imgSrc}
                  alt={item.alt}
                  style={{ width: "100%", display: "block", borderRadius: "12px" }}
                />
                <div
                  style={{
                    ...hoverOverlayStyle,
                    opacity: hoveredIndex === index ? 1 : 0,
                  }}
                >
                  🔍
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryInner;