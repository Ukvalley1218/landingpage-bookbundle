import React, { useState, useEffect } from "react";
import icon21 from "../assets/icon/icon21.png";
import icon22 from "../assets/icon/icon22.png";
import icon20 from "../assets/icon/icon20.png";

const WhoWillBenefitSection = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % 4);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + 4) % 4);

  const cards = [
    {
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21.3281 9.33203H29.3263V17.3302"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M29.3265 9.33203L17.9958 20.6627L11.3307 13.9976L2.66602 22.6623"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      ),
      title: "High-Net-Worth Individuals",
      content:
        "UHNIs seeking to diversify their portfolios with strategic real estate investments that generate tax-efficient passive income and long-term wealth preservation.",
    },
    {
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.99805 29.3265V5.33206C7.99805 4.62498 8.27893 3.94686 8.77891 3.44688C9.2789 2.9469 9.95701 2.66602 10.6641 2.66602H21.3283C22.0354 2.66602 22.7135 2.9469 23.2135 3.44688C23.7134 3.94686 23.9943 4.62498 23.9943 5.33206V29.3265H7.99805Z"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M7.99811 15.9963H5.33206C4.62498 15.9963 3.94686 16.2772 3.44688 16.7772C2.9469 17.2772 2.66602 17.9553 2.66602 18.6624V26.6605C2.66602 27.3676 2.9469 28.0457 3.44688 28.5457C3.94686 29.0457 4.62498 29.3266 5.33206 29.3266H7.99811"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M23.9941 11.998H26.6602C27.3673 11.998 28.0454 12.2789 28.5454 12.7789C29.0453 13.2789 29.3262 13.957 29.3262 14.6641V26.6613C29.3262 27.3684 29.0453 28.0465 28.5454 28.5465C28.0454 29.0465 27.3673 29.3274 26.6602 29.3274H23.9941"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M13.3301 7.99817H18.6622"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M13.3301 13.3302H18.6622"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M13.3301 18.6624H18.6622"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M13.3301 23.9941H18.6622"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      ),
      title: "Real Estate Investors",
      content:
        "Active investors looking to scale their portfolios to 8-figures and beyond using proven strategies, smart leasing models, and advanced cash flow optimisation techniques.",
    },
    {
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21.3284 27.9942V25.3282C21.3284 23.914 20.7666 22.5578 19.7666 21.5578C18.7667 20.5579 17.4104 19.9961 15.9963 19.9961H7.99811C6.58395 19.9961 5.22771 20.5579 4.22775 21.5578C3.22779 22.5578 2.66602 23.914 2.66602 25.3282V27.9942"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M21.3281 4.16992C22.4715 4.46635 23.4841 5.13405 24.207 6.06823C24.9299 7.00241 25.3221 8.15018 25.3221 9.33139C25.3221 10.5126 24.9299 11.6604 24.207 12.5946C23.4841 13.5287 22.4715 14.1964 21.3281 14.4929"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M29.3272 27.9928V25.3268C29.3263 24.1453 28.9331 22.9977 28.2093 22.0639C27.4855 21.1302 26.472 20.4633 25.3281 20.168"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M11.9981 14.6642C14.9429 14.6642 17.3302 12.2769 17.3302 9.3321C17.3302 6.38726 14.9429 4 11.9981 4C9.05328 4 6.66602 6.38726 6.66602 9.3321C6.66602 12.2769 9.05328 14.6642 11.9981 14.6642Z"
            stroke="#1C1C1C"
            stroke-width="2.66605"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      ),
      title: "Developers & Professionals",
      content:
        "Real estate developers, agents, and family office managers who want to master market trends, legal frameworks, and multi-generational wealth planning strategies.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 14 14"
        >
          <g
            fill="none"
            stroke="#1C1C1C"
            stroke-linecap="round"
            stroke-width="1"
          >
            <path
              stroke-linejoin="round"
              d="M6.338 3.7a1 1 0 0 0-.943-.668H4.62a.893.893 0 0 0-.19 1.765l1.178.258a1 1 0 0 1-.214 1.977h-.667a1 1 0 0 1-.943-.666m1.278-3.334v-1m0 6v-1m1.907 6.467v-5.25a1.25 1.25 0 0 1 1.25-1.25v0a1.25 1.25 0 0 1 1.25 1.25v2.75h2a2 2 0 0 1 2 2v.5"
            />
            <path d="M5.063 9.564a4.531 4.531 0 1 1 4.489-3.911" />
          </g>
        </svg>
      ),
      title: "Aspiring Global Investors & Entrepreneurs",
      content:
        "Enter Dubai's property market confidently with low risk, build passive income through proven frameworks, and gain global credibility with expert insights.",
    },
  ];

  // MOBILE VIEW
  if (isMobile) {
    return (
      <section className="w-full bg-white flex flex-col items-center px-5 py-2 pb-6 box-border">
        <div
          className="w-full  max-w-[340px] text-[30px] leading-[38px] tracking-[0px] text-[#1C1C1C] text-center mx-auto mb-3"
          style={{ fontFamily: "Georgia", fontWeight: 500 }}
        >
          Who Will Benefit Most?
        </div>

        <div
          className="w-full max-w-[320px] font-normal text-[15px] leading-[22px] tracking-[0px] text-[#6A7282] text-center mx-auto mb-7"
          style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
        >
          This comprehensive bundle is designed for ambitious individuals and
          organizations
        </div>

        {/* Mobile Swiper Container */}
        <div className="w-full max-w-[320px] relative mb-0">
          {/* Cards Container */}
          <div className="flex overflow-hidden rounded-2xl">
            {cards.map((card, index) => (
              <div
                key={index}
                className="bg-[#F7F7F7] min-w-full h-[280px] rounded-2xl border-[1.5px] border-[#F7F7F7] flex flex-col items-start p-6 px-5 box-border transition-transform duration-300 ease-in-out"
                style={{
                  transform: `translateX(-${currentSlide * 100}%)`,
                }}
              >
                <div className="flex flex-col items-center justify-center w-full mb-4">
                  <div
                    className="w-12 h-12 md:w-16 md:h-16 rounded-[24px] bg-white flex items-center justify-center mb-3"
                    style={{ boxShadow: "0px 4px 12px rgba(0,0,0,0.12)" }}
                  >
                    {/* <img
                      src={card.icon}
                      alt=""
                      className="w-6 h-6 md:w-8 md:h-8"
                    /> */}
                    {card.icon}
                  </div>

                  <div
                    className="font-bold text-[17px] md:text-[19px] text-[#1C1C1C] leading-[22px] md:leading-6 tracking-[0px] text-center"
                    style={{ fontFamily: "Arial, sans-serif", fontWeight: 700 }}
                  >
                    {card.title}
                  </div>
                </div>

                <div
                  className="font-normal text-[15px] text-[#364153] leading-[22px] tracking-[0px] w-full text-justify"
                  style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
                >
                  {card.content}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute -left-7 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center cursor-pointer"
            style={{ boxShadow: "0px 2px 10px rgba(0,0,0,0.12)" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18L9 12L15 6"
                stroke="#1C1C1C"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute -right-7 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center cursor-pointer"
            style={{ boxShadow: "0px 2px 10px rgba(0,0,0,0.12)" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 18L15 12L9 6"
                stroke="#1C1C1C"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-5 mb-0">
            {[0, 1, 2, 3].map((dot) => (
              <button
                key={dot}
                onClick={() => setCurrentSlide(dot)}
                className="w-2.5 h-2.5 rounded-full border-0 cursor-pointer transition-all duration-300 ease-in-out"
                style={{
                  background: dot === currentSlide ? "#1C1C1C" : "#D1D5DB",
                }}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // TABLET VIEW
  if (isTablet) {
    return (
      <section className="w-screen min-h-0 bg-white flex flex-col items-center pb-0 px-6 py-6 box-border">
        <div
          className="w-full max-w-[500px] text-4xl leading-[48px] tracking-[0px] text-[#1C1C1C] text-center mx-auto"
          style={{ fontFamily: "Georgia", fontWeight: 500 }}
        >
          Who Will Benefit Most?
        </div>
        <div
          className="w-full max-w-[600px] font-normal text-lg leading-[26px] tracking-[0px] text-[#6A7282] text-center mx-auto my-4 mb-[34px]"
          style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
        >
          This comprehensive bundle is designed for ambitious individuals and
          organizations
        </div>
        <div className="w-full max-w-[950px] grid grid-cols-2 gap-6 justify-center">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#F7F7F7] w-full h-80 rounded-[10px] border-[1.98px] border-[#F7F7F7] flex flex-col items-start p-6 px-6 box-border"
              style={{ boxShadow: "0px 4px 15px rgba(0,0,0,0.15)" }}
            >
              <div className="flex flex-col items-center justify-center w-full mb-4">
                <div
                  className="w-12 h-12 md:w-16 md:h-16 rounded-[24px] bg-white flex items-center justify-center mb-3"
                  style={{ boxShadow: "0px 4px 12px rgba(0,0,0,0.12)" }}
                >
                  {/* <img
                    src={card.icon}
                    alt=""
                    className="w-6 h-6 md:w-8 md:h-8"
                  /> */}
                  {card.icon}
                </div>

                <div
                  className="font-bold text-[17px] md:text-[19px] text-[#1C1C1C] leading-[22px] md:leading-6 tracking-[0px] text-center"
                  style={{ fontFamily: "Arial, sans-serif", fontWeight: 700 }}
                >
                  {card.title}
                </div>
              </div>

              <div
                className="font-normal text-base text-[#364153] leading-[22px] tracking-[0px] w-full text-justify"
                style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
              >
                {card.content}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // DESKTOP VIEW
  return (
    <section className="w-screen min-h-screen bg-white flex flex-col items-center pb-16">
      <div
        className="w-[562px] h-[60px] text-[45px] leading-[60px] tracking-[0px] text-[#1C1C1C] text-center mx-auto mt-[50px]"
        style={{ fontFamily: "Georgia", fontWeight: 600 }}
      >
        Who Will Benefit Most?
      </div>
      <div
        className="w-[745px] h-7 font-normal text-xl leading-7 tracking-[0px] text-[#6A7282] text-center mx-auto my-6 mb-[58px]"
        style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
      >
        This comprehensive bundle is designed for ambitious individuals and
        organisations.
      </div>
      <div className="w-[1280px] flex justify-between gap-9">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-[#F7F7F7] w-[350px] h-[421px] rounded-[10px] border-[1.98px] border-[#F7F7F7] flex flex-col items-start pt-8 pb-7 pl-[30px] pr-6"
            style={{ boxShadow: "0px 4px 15px rgba(0,0,0,0.15)" }}
          >
            <div className="flex flex-col items-center justify-center w-full mb-4">
              <div
                className="w-12 h-12 md:w-16 md:h-16 rounded-[24px] bg-white flex items-center justify-center mb-3"
                style={{ boxShadow: "0px 4px 12px rgba(0,0,0,0.12)" }}
              >
                {/* <img src={card.icon} alt="" className="w-6 h-6 md:w-8 md:h-8" /> */}
                {card.icon}
              </div>

              <div
                className="font-bold text-[17px] md:text-[19px] text-[#1C1C1C] leading-[22px] md:leading-6 tracking-[0px] text-center"
                style={{ fontFamily: "Arial, sans-serif", fontWeight: 700 }}
              >
                {card.title}
              </div>
            </div>

            {index === 1 && <br />}
            <div
              className="font-normal text-xl text-[#364153] leading-[26px] tracking-[0px] w-full text-justify"
              style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
            >
              {card.content}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhoWillBenefitSection;
