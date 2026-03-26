import { FC } from "react";

const MapSection: FC = () => {
  return (
    <section
      style={{
        padding: "50px 0",
        position: "relative",
        backgroundColor: "#f7f7ee",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 15px",
        }}
      >
        <div
          style={{
            width: "100%",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
          }}
        >
          <iframe
            title="Gaikwad Sardar Wada Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241884.0733575789!2d73.69163888537443!3d18.689169847749476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2cb2aedcd0917%3A0xa2c9d70f5bd738c9!2sWafgaon%20Rd%2C%20Rajgurunagar%2C%20Maharashtra%20410505!5e0!3m2!1sen!2sin!4v1774121016740!5m2!1sen!2sin"
            style={{
              width: "100%",
              height: "450px",
              border: 0,
              display: "block",
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <h3
          style={{
            color: "#5d5d5b",
            textAlign: "center",
            marginTop: "15px",
            fontSize: "22px",
          }}
        >
          Gulani, Wafgaon Road, Rajgurunagar, Pune, Maharashtra
        </h3>
      </div>
    </section>
  );
};

export default MapSection;