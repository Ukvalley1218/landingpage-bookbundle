import React from "react";
import img2 from "../assets/group1786/2.jpg";
import img3 from "../assets/group1786/3.png";
import img4 from "../assets/group1786/4.jpg";
import img5 from "../assets/group1786/5.jpg";
import img6 from "../assets/group1786/6.jpg";
import img7 from "../assets/group1786/7.jpg";
import img8 from "../assets/group1786/8.jpg";
import imgA from "../assets/group1787/a.jpg";
import imgD from "../assets/group1787/c.jpg";
import imgF from "../assets/group1787/e.jpg";
import imgH from "../assets/group1787/g.jpg";

// ---- COLOR PALETTE USED IN SECTION ----
const COLORS = {
  gold: "rgba(85, 134, 176, 1)",
  goldDark: "rgba(70, 110, 150, 1)",
  white: "#fff",
  blue: "#3B7CC9",
  borderBlue: "#406890",
  background: "transparent",
};
// ---- END COLOR PALETTE ----

const row1 = [img2, img3, img4, img5, img7, img8, img6];
const row2 = [imgA, imgH, imgD, imgF];

const styles = `
.five-section {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 50px;
}
.five-row {
  width: 1440px;
  height: 215px;
  overflow: hidden;
  position: relative;
  margin-bottom: 32px;
  border-radius: 8px;
}
.five-scroller {
  display: flex;
  gap: 18px;
  align-items: center;
  height: 215px;
  animation-duration: 7s;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform;
}
.five-row.row1 .five-scroller {animation-name: scroll-ltr;}
.five-row.row2 .five-scroller {animation-name: scroll-rtl;}
@keyframes scroll-ltr {0% { transform: translateX(0);}100% { transform: translateX(-50%);}}
@keyframes scroll-rtl {0% { transform: translateX(-50%);}100% { transform: translateX(0);}}
.five-img {
  width: 322px;
  height: 215px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}


/* Button wrapper */
.button-wrapper {
  width: 100vw;
  background: white;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding-bottom: 48px;
  padding-top: 36px;
}

/* Button container */
.button-container {
  width: 841px;
  height: 63px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 27px;
}

/* Button styles */
.cta-button {
  width: 409px;
  height: 60px;
  border-radius: 8px;
  font-family: 'Poppins', Arial, sans-serif;
  font-weight: 600;
  font-size: 22px;
  line-height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  outline: none;
  cursor: pointer;
  letter-spacing: 0px;
  box-shadow: 0px 4px 6px -4px rgba(0,0,0,0.10), 0px 10px 15px -3px rgba(0,0,0,0.10);
  transition: all 0.2s;
}

.cta-button-hard {
  border: none;
  background: black;
  color: white;
}

.cta-button-hard:hover {
  background: #1a1a1a;
}

.cta-button-ebook {
  border: 1px solid #1C1C1C;
  background: white;
  color: #1C1C1C;
}

.cta-button-ebook:hover {
  background: #f9f9f9;
}

.cta-button svg {
  width: 25px;
  height: 25px;
  display: inline;
  vertical-align: -4px;
  margin-left: 16px;
}


/* Mobile Responsive Styles */
@media (max-width: 900px) {
  .button-container {
    width: 100vw;
    flex-direction: column;
    gap: 12px;
  }
  .cta-button {
    width: 343px;
    max-width: 90vw;
    height: 48px;
    font-size: 16px;
    line-height: 48px;
  }
  .cta-button svg {
    width: 18px;
    height: 18px;
    margin-left: 10px;
  }
}

@media (max-width: 768px) {
  .five-section {padding-top: 30px !important;}
  .five-row {width: 100vw !important;height: 120px !important;margin-bottom: 20px !important;border-radius: 6px !important;}
  .five-scroller {height: 120px !important;gap: 12px !important;animation-duration: 5s !important;}
  .five-img {width: 180px !important;height: 120px !important;border-radius: 6px !important;}
  
  .button-wrapper {
    padding-bottom: 30px;
    padding-top: 22px;
  }
  
  .button-container {
    gap: 12px;
    margin-top:4px;
    margin-bottom:4px;
  }
  
  .cta-button {
    width: 343px;
    max-width: 90vw;
    height: 48px;
    font-size: 16px;
    line-height: 48px;
  }
  
  .cta-button svg {
    width: 18px;
    height: 18px;
    margin-left: 10px;
  }
}

@media (max-width: 480px) {
  .cta-button {
    width: 320px;
    max-width: 88vw;
    height: 46px;
    font-size: 17px;
    line-height: 46px;
  }
  .cta-button svg {
    width: 16px;
    height: 16px;
    margin-left: 8px;
  }
}

/* Extra small devices */
@media (max-width: 375px) {
  .five-row {height: 100px !important;margin-bottom: 15px !important;}
  .five-scroller {height: 100px !important;gap: 10px !important;}
  .five-img {width: 150px !important;height: 100px !important;}
  
  .button-container {
    width: 100%;
    gap: 10px;
    padding: 0 16px;
  }
  
  .cta-button {
    width: 100%;
    max-width: 343px;
    height: 44px;
    font-size: 14px;
    line-height: 44px;
    padding: 0 16px;
  }
  
  .cta-button svg {
    width: 14px;
    height: 14px;
    margin-left: 6px;
  }
  
  .button-wrapper {
    padding-bottom: 24px;
    padding-top: 18px;
  }
}


/* Desktop styles remain unchanged */
@media (min-width: 901px) {
  .five-section {padding-top: 50px !important;}
  .five-row {width: 1440px !important;height: 215px !important;margin-bottom: 32px !important;border-radius: 8px !important;}
  .five-scroller {height: 215px !important;gap: 18px !important;animation-duration: 7s !important;}
  .five-img {width: 322px !important;height: 215px !important;border-radius: 8px !important;}
  
  .button-wrapper {
    padding-bottom: 48px;
    padding-top: 36px;
  }
  
  .button-container {
    width: 841px;
    height: 63px;
    flex-direction: row;
    gap: 27px;
  }
  
  .cta-button {
    width: 409px;
    height: 60px;
    font-size: 22px;
    line-height: 60px;
  }
  
  .cta-button svg {
    width: 25px;
    height: 25px;
    margin-left: 16px;
  }
}
`;

const ImageGallerySection = () => {
  const renderImages = (images) =>
    [...images, ...images, ...images, ...images].map((img, i) => (
      <img src={img} alt="" key={i} className="five-img" draggable={false} />
    ));

  return (
    <div className="five-section">
      <style>{styles}</style>
      <div className="five-row row1">
        <div className="five-scroller">{renderImages(row1)}</div>
      </div>
      <div className="five-row row2">
        <div className="five-scroller">{renderImages(row2)}</div>
      </div>

      {/* White Bar with Buttons */}
      <div className="button-wrapper">
        <div className="button-container">
          {/* Left Button - Hard Book */}
          <button
            className="animate-ctaBounce cta-button cta-button-hard"
            onClick={() =>
              (window.location.href =
                "/books/bookbundle/checkout?type=hardcopy")
            }
          >
            📚 Buy Your Book Bundle
            <svg height="25" width="25" viewBox="0 0 24 24">
              <path
                fill="#fff"
                d="M17.293 11H1v2h16.293l-3.147 3.146 1.414 1.414L22.121 12l-6.561-6.561-1.414 1.414z"
              ></path>
            </svg>
          </button>

          {/* Right Button - E-Book */}
          {/* <button
            className="animate-ctaGentlePulse cta-button cta-button-ebook"
            onClick={() =>
              (window.location.href =
                "/books/bookbundle/checkout?type=ebook")
            }
          >
            📲 Buy Your E-Book Bundle
            <svg height="25" width="25" viewBox="0 0 24 24">
              <path
                fill="black"
                d="M17.293 11H1v2h16.293l-3.147 3.146 1.414 1.414L22.121 12l-6.561-6.561-1.414 1.414z"
              ></path>
            </svg>
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default ImageGallerySection;
