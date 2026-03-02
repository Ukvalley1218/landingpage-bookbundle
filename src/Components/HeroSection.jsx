import React from "react";
import { useNavigate } from "react-router-dom";   // ✅ ADDED
import book1 from "../assets/book1.webp";
import book2 from "../assets/book2.webp";
import book3 from "../assets/book3.png";
import book4 from "../assets/book4.webp";
import book5 from "../assets/book5.webp";
import book6 from "../assets/book6.png";
import book7 from "../assets/book7.webp";
import icon1 from "../assets/icon/icon1.png";

const arcPositions = [
  { left: "-134px", top: "-203px", bg: "#222629", img: book1 },
  { left: "54px", top: "-103px", bg: "#553797", img: book7 },
  { left: "240px", top: "-29px", bg: "#2D4D2D", img: book2 },
  { left: "433px", top: "30px", bg: "#294678", img: book3 },
  { left: "628px", top: "-29px", bg: "#5086B3", img: book5 },
  { left: "809px", top: "-97px", bg: "#803F90", img: book4 },
  { left: "988px", top: "-206px", bg: "#609E97", img: book6 },
];

const messages = [
  { text: "Limited Stock", icon: "🛒" },
  { text: "Fast Delivery", icon: "🚚" },
  { text: "Bestseller Book", icon: "⭐" },
  { text: "10,000+ Readers", icon: "📚" },
  { text: "Ships Worldwide", icon: "🌍" },
  { text: "Top Rated", icon: "🔥" },
  { text: "Entrepreneur's Pick", icon: "💼" },
  { text: "Instant eBook Access", icon: "⚡" }
];

const MarqueeContent = () => {
  return (
    <>
      {messages.map((item, index) => (
        <span
          key={index}
          className="inline-flex items-center text-yellow mx-6 font-medium hover:-translate-y-0.5 transition-transform whitespace-nowrap"
        >
          <span className="text-lg">{item.icon}</span>
          <span className="ml-2 font-semibold">{item.text}</span>
        </span>
      ))}
    </>
  );
};

const HeroSection = () => {

  const navigate = useNavigate();   // ✅ ADDED

  return (
    <div
      id="about-book"
      className="
        relative overflow-hidden
        bg-gradient-to-br from-[#F3F3F3] to-[#EAEAEA]
        min-h-[68vh]
        md:min-h-[57vh]
        lg:min-h-screen
      "
    >

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          min-width: 200%;
          animation: marquee 11s linear infinite;
        }
        @media (max-width: 426px) {
          .auto-scroll-books {
            display: flex;
            animation: scroll-horizontal 5s linear infinite;
            width: max-content;
          }
        }
        @keyframes heartbeat {
          0%, 20%, 40%, 60%, 80%, 100% {
            transform: scale(1);
          }
          30%, 70% {
            transform: scale(1.02);
          }
        }
        .heartbeat-text {
          animation: heartbeat 1.0s ease-in-out infinite;
          display: inline-block;
        }
      `}</style>

      <div className="flex items-center gap-2 text-[14px] sm:text-[16px] md:text-[18px] font-medium overflow-hidden py-2 bg-black text-white">
        <div className="animate-marquee inline-flex whitespace-nowrap">
          {[...Array(3)].map((_, i) => (
            <MarqueeContent key={i} />
          ))}
        </div>

        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-33.333%); }
          }
          .animate-marquee {
            animation: marquee 25s linear infinite;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}</style>
      </div>

      <div
        className="absolute top-[40px] left-0 w-screen flex flex-col items-center pb-[30px]
        max-[768px]:top-[38px] max-[768px]:pb-[28px]
        max-[600px]:top-[34px] max-[600px]:pb-[25px]
        max-[375px]:top-[30px] max-[375px]:pb-[15px] max-[375px]:px-0 max-[375px]:items-start
        min-[981px]:top-[40px] min-[981px]:pb-[30px]"
      >
        <div
          className="w-[1506px] min-w-[900px] flex flex-col items-center mx-auto
          max-[980px]:w-screen max-[980px]:min-w-full max-[980px]:px-[5vw] max-[980px]:box-border
          max-[768px]:px-[4.5vw]
          max-[600px]:px-[4vw]
          max-[375px]:w-[100vw] max-[375px]:px-0 max-[375px]:items-start
          min-[981px]:w-[1506px] min-[981px]:min-w-[900px]"
        >

          <h1
            className="w-[1117px] h-[168px] mt-[45px] font-[Maglisto,serif] font-bold text-[70px] leading-[104%] text-center text-[#1C1C1C] tracking-[0px]"
          >
            Master The Real Estate Game
            <br />
            The UHNI Way
          </h1>

          <div
            className="lg:-mt-5 w-[775px] h-12 ml-0 font-['Arial',sans-serif] font-normal text-lg leading-6 tracking-[0px] text-[#364153] text-justify lg:text-center self-center"
          >
            Seven power-packed eBooks by Dr. Mamata Dhiraj Jain reveal the exact
            strategies ultra high net worth investors use to grow wealth, secure
            passive income, and build global property legacies.
          </div>

          {/* ✅ FIXED BUTTON — React Router navigation */}
          <div
            onClick={() =>
              navigate("/books/bookbundle/checkout?type=hardcopy")
            }
            className="animate-ctaBounce mt-[17px] lg:mt-[20px] ml-0 self-center flex justify-center w-full"
          >
            <button
              className="w-[426px] h-12 bg-[#1C1C1C] text-white font-['Arial',sans-serif] font-bold text-xl rounded-lg shadow-lg flex items-center justify-center relative cursor-pointer border-none"
            >
              <span className="w-full text-center font-bold text-[18px] leading-5 tracking-[0px] px-2">
                💎 Get Your Book Bundle →
              </span>
            </button>
          </div>

          <div
            className="w-[720px] h-6 mt-[17px] ml-0 font-['Arial',sans-serif] font-normal text-[15px] text-[#364153] text-center self-center rounded pt-0 mb-0 flex items-center justify-center"
          >
            • Select any 3-5 books • 40% Discount • Instant Digital Access
          </div>

          <div
            className="relative w-[1050px] h-[300px] mt-[50px] mx-auto pointer-events-none scrollbar-none"
          >
            <div className="auto-scroll-books max-[980px]:flex max-[980px]:gap-4 max-[980px]:pr-[10vw]">
              {arcPositions.map((b, idx) => (
                <div
                  key={idx}
                  className="absolute w-[139px] h-[190px] rounded-2xl flex items-center justify-center shadow-xl"
                  style={{
                    left: b.left,
                    top: b.top,
                    background: b.bg,
                  }}
                >
                  <img
                    src={b.img}
                    alt={`Book ${idx + 1}`}
                    className="w-[86%] h-[90%] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HeroSection;
