import React from "react";
import image9 from "../assets/image9.jpg";
import icon23 from "../assets/icon/icon23.png";
import icon24 from "../assets/icon/icon24.png";
import icon25 from "../assets/icon/icon25.png";

// Replace with your actual image import

const AUTHOR_BIO = `Dr. Mamata Dhiraj Jain is a globally recognised real estate strategist, investor, and thought leader specialising in ultra-high-net-worth individuals (UHNIs) and family office wealth management. With a PhD in Foreign Direct Investment and decades of hands-on experience in Dubai's dynamic property market, she has empowered thousands of investors to build multi-generational wealth through strategic real estate portfolios.`;

const TEDxIcon = (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M20.6311 17.1816L22.6506 28.547C22.6732 28.6808 22.6545 28.8184 22.5968 28.9412C22.5391 29.0641 22.4453 29.1665 22.3279 29.2346C22.2105 29.3027 22.0752 29.3333 21.9399 29.3224C21.8046 29.3115 21.6758 29.2596 21.5709 29.1735L16.7986 25.5917C16.5683 25.4196 16.2884 25.3266 16.0008 25.3266C15.7133 25.3266 15.4334 25.4196 15.203 25.5917L10.4228 29.1722C10.3179 29.2581 10.1893 29.31 10.0542 29.3209C9.91908 29.3318 9.78384 29.3013 9.66652 29.2333C9.5492 29.1654 9.45539 29.0633 9.39759 28.9407C9.3398 28.8181 9.32077 28.6807 9.34305 28.547L11.3612 17.1816"
      stroke="#1C1C1C"
      stroke-width="2.66605"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M15.9962 18.6623C20.4134 18.6623 23.9943 15.0814 23.9943 10.6642C23.9943 6.24691 20.4134 2.66602 15.9962 2.66602C11.5789 2.66602 7.99805 6.24691 7.99805 10.6642C7.99805 15.0814 11.5789 18.6623 15.9962 18.6623Z"
      stroke="#1C1C1C"
      stroke-width="2.66605"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);
const PhDIcon = (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15.9961 9.33203V27.9944"
      stroke="#1C1C1C"
      stroke-width="2.66605"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M3.99904 23.9954C3.6455 23.9954 3.30644 23.8549 3.05645 23.6049C2.80646 23.3549 2.66602 23.0159 2.66602 22.6623V5.33302C2.66602 4.97948 2.80646 4.64042 3.05645 4.39043C3.30644 4.14044 3.6455 4 3.99904 4H10.6642C12.0783 4 13.4346 4.56177 14.4345 5.56173C15.4345 6.5617 15.9963 7.91794 15.9963 9.3321C15.9963 7.91794 16.558 6.5617 17.558 5.56173C18.558 4.56177 19.9142 4 21.3284 4H27.9935C28.347 4 28.6861 4.14044 28.9361 4.39043C29.1861 4.64042 29.3265 4.97948 29.3265 5.33302V22.6623C29.3265 23.0159 29.1861 23.3549 28.9361 23.6049C28.6861 23.8549 28.347 23.9954 27.9935 23.9954H19.9953C18.9347 23.9954 17.9175 24.4167 17.1676 25.1667C16.4176 25.9166 15.9963 26.9338 15.9963 27.9944C15.9963 26.9338 15.5749 25.9166 14.825 25.1667C14.075 24.4167 13.0578 23.9954 11.9972 23.9954H3.99904Z"
      stroke="#1C1C1C"
      stroke-width="2.66605"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);
const MDIcon = (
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
);
const ArrowIcon = (
  <svg
    height="22"
    width="22"
    viewBox="0 0 24 24"
    className="inline align-[-4px] max-[768px]:w-[18px] max-[768px]:h-[18px] max-[480px]:w-4 max-[480px]:h-4"
  >
    <path
      fill="#fff"
      d="M17.293 11H4v2h13.293l-3.147 3.146 1.414 1.414L22.121 12l-6.561-6.561-1.414 1.414z"
    />
  </svg>
);

const AuthorBioSection = () => {
  return (
    <div className="bg-white p-0 m-0 w-screen">
      {/* Headline */}
      <div>
        <h2 className="w-[674px] h-[90px] mx-auto mt-16 mb-[46px] font-[Maglisto] font-semibold text-[45px] leading-[60px] text-[#1C1C1C] tracking-[0px] text-center max-[1100px]:text-[clamp(32px,8vw,45px)] max-[1100px]:w-[90%] max-[1100px]:h-auto max-[1100px]:my-10 max-[1100px]:leading-tight max-[1100px]:px-5 max-[768px]:text-[clamp(32px,8vw,45px)] max-[768px]:w-[90%] max-[768px]:h-auto max-[768px]:my-10 max-[768px]:leading-tight max-[768px]:px-5 max-[480px]:text-[clamp(28px,9vw,40px)] max-[480px]:my-[30px]">
          Meet Dr. Mamata Dhiraj Jain
        </h2>
      </div>

      {/* Main Content Flex Container */}
      <div className="w-full max-w-[1200px] flex justify-center items-start mx-auto gap-[95px] max-[1100px]:flex-col max-[1100px]:items-center max-[1100px]:gap-10 max-[1100px]:px-5 max-[1100px]:box-border max-[768px]:gap-[30px] max-[768px]:px-[15px] max-[480px]:gap-[25px] max-[480px]:px-[10px]">
        {/* Image Container */}
        <div className="w-[471px] h-[633px] rounded-2xl bg-[#1C1C1C] flex items-center justify-center box-border shadow-[0_12px_48px_0_rgba(0,0,0,0.10)] max-[1100px]:mx-auto max-[1100px]:mb-8 max-[1100px]:w-[90%] max-[1100px]:max-w-[471px] max-[1100px]:h-auto max-[1100px]:aspect-[471/633] max-[768px]:w-[95%] max-[768px]:max-w-[400px] max-[480px]:w-full max-[480px]:max-w-[350px]">
          <div className="w-[413px] h-[579px] rounded-2xl overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] max-[1100px]:w-[90%] max-[1100px]:h-[90%] max-[1100px]:max-w-[413px] max-[1100px]:max-h-[579px] max-[768px]:w-[85%] max-[768px]:max-w-[350px]">
            <img
              src={image9}
              alt="Dr. Mamata Dhiraj Jain"
              className="w-full h-full object-cover scale-x-[-1]"
            />
          </div>
        </div>

        {/* Info Section */}
        <div className="w-[627px] flex flex-col items-start justify-center max-[1100px]:items-center max-[1100px]:w-full max-[1100px]:max-w-[627px] max-[1100px]:px-[10px] max-[1100px]:box-border">
          {/* Author Label */}
          <span className="font-[Arial] font-bold text-xl leading-[29.25px] tracking-[0px] text-[#1C1C1C] mb-[18px] max-[1100px]:w-full max-[1100px]:text-center max-[768px]:text-lg max-[768px]:mb-[15px] max-[480px]:text-base max-[480px]:mb-3">
            Author
          </span>

          {/* Bio Text */}
          <div className="w-[627px] font-[Arial,sans-serif] font-normal text-xl leading-[29.25px] tracking-[0px] text-[#1C1C1C] text-justify mb-3 whitespace-pre-line max-[1100px]:w-full max-[1100px]:max-w-[627px] max-[1100px]:text-left max-[1100px]:text-lg max-[1100px]:leading-normal max-[768px]:text-base max-[768px]:leading-normal max-[768px]:mb-[25px] max-[768px]:text-justify max-[480px]:text-sm max-[480px]:leading-normal max-[480px]:mb-5">
            {AUTHOR_BIO}
          </div>
          <div className="w-[627px] font-[Arial,sans-serif] font-normal text-xl leading-[29.25px] tracking-[0px] text-[#1C1C1C] text-justify mb-7 whitespace-pre-line max-[1100px]:w-full max-[1100px]:max-w-[627px] max-[1100px]:text-left max-[1100px]:text-lg max-[1100px]:leading-normal max-[768px]:text-base max-[768px]:leading-normal max-[768px]:mb-[25px] max-[768px]:text-justify max-[480px]:text-sm max-[480px]:leading-normal max-[480px]:mb-5">
            As the Managing Director of <span className="nunito-sans">1</span>XL
            Infra and a sought-after TEDx speaker, Dr. Mamata Jain combines
            academic rigor with practical, actionable insights that deliver real
            results for high-net-worth investors worldwide.
          </div>

          {/* Feature Boxes Row */}
          <div className="flex flex-row gap-[38px] mb-[34px] mt-[3px] w-full justify-start max-[1100px]:flex-row max-[1100px]:gap-5 max-[1100px]:items-center max-[1100px]:justify-center max-[1100px]:flex-wrap max-[768px]:gap-[15px] max-[768px]:mb-[25px] max-[480px]:gap-[10px] max-[480px]:mb-5">
            <div className="w-[195px] h-[90px] border-2 border-[#222] rounded-xl bg-white flex flex-col items-center justify-center text-center shadow-none max-[1100px]:min-w-[160px] max-[1100px]:w-auto max-[1100px]:max-w-[195px] max-[1100px]:m-0 max-[1100px]:p-[15px_10px] max-[1100px]:text-base max-[1100px]:h-auto max-[1100px]:min-h-[90px] max-[768px]:min-w-[140px] max-[768px]:w-[calc(33.333%-10px)] max-[768px]:max-w-[160px] max-[768px]:h-20 max-[768px]:p-[12px_5px] max-[768px]:text-sm max-[480px]:min-w-[110px] max-[480px]:w-[calc(33.333%-7px)] max-[480px]:h-[70px] max-[480px]:p-[8px_5px] max-[480px]:text-xs max-[360px]:min-w-[100px] max-[360px]:text-[11px] max-[360px]:h-[65px]">
              <div className="mb-[6px] max-[768px]:mb-1 max-[480px]:mb-[2px]">
                {TEDxIcon}
              </div>
              <div className="font-[Arial] font-normal text-[17px] text-[#222] max-[768px]:text-sm max-[480px]:text-xs max-[360px]:text-[11px]">
                TEDx Speaker
              </div>
            </div>

            <div className="w-[195px] h-[90px] border-2 border-[#222] rounded-xl bg-white flex flex-col items-center justify-center text-center max-[1100px]:min-w-[160px] max-[1100px]:w-auto max-[1100px]:max-w-[195px] max-[1100px]:m-0 max-[1100px]:p-[15px_10px] max-[1100px]:text-base max-[1100px]:h-auto max-[1100px]:min-h-[90px] max-[768px]:min-w-[140px] max-[768px]:w-[calc(33.333%-10px)] max-[768px]:max-w-[160px] max-[768px]:h-20 max-[768px]:p-[12px_5px] max-[768px]:text-sm max-[480px]:min-w-[110px] max-[480px]:w-[calc(33.333%-7px)] max-[480px]:h-[70px] max-[480px]:p-[8px_5px] max-[480px]:text-xs max-[360px]:min-w-[100px] max-[360px]:text-[11px] max-[360px]:h-[65px]">
              <div className="mb-[6px] max-[768px]:mb-1 max-[480px]:mb-[2px]">
                {PhDIcon}
              </div>
              <div className="font-[Arial] font-normal text-[17px] text-[#222] max-[768px]:text-sm max-[480px]:text-xs max-[360px]:text-[11px]">
                PhD in FDI
              </div>
            </div>

            <div className="w-[195px] h-[90px] border-2 border-[#222] rounded-xl bg-white flex flex-col items-center justify-center text-center max-[1100px]:min-w-[160px] max-[1100px]:w-auto max-[1100px]:max-w-[195px] max-[1100px]:m-0 max-[1100px]:p-[15px_10px] max-[1100px]:text-base max-[1100px]:h-auto max-[1100px]:min-h-[90px] max-[768px]:min-w-[140px] max-[768px]:w-[calc(33.333%-10px)] max-[768px]:max-w-[160px] max-[768px]:h-20 max-[768px]:p-[12px_5px] max-[768px]:text-sm max-[480px]:min-w-[110px] max-[480px]:w-[calc(33.333%-7px)] max-[480px]:h-[70px] max-[480px]:p-[8px_5px] max-[480px]:text-xs max-[360px]:min-w-[100px] max-[360px]:text-[11px] max-[360px]:h-[65px]">
              <div className="mb-[6px] max-[768px]:mb-1 max-[480px]:mb-[2px]">
                {MDIcon}
              </div>
              <div className="font-[Arial] font-normal text-[17px] text-[#222] max-[768px]:text-sm max-[480px]:text-xs max-[360px]:text-[11px]">
                MD of <span className="nunito-sans">1</span>XL Ventures
              </div>
            </div>
          </div>

          {/* Button Wrapper */}
          <div
            onClick={() =>
              (window.location.href =
                "/books/bookbundle/checkout?type=hardcopy")
            }
            className=" m-0 self-start w-[608px] max-w-full max-[1100px]:w-full max-[1100px]:max-w-[608px] max-[768px]:mt-[10px]"
          >
            <button className="animate-ctaBounce w-[608px] h-[63px] bg-[#1C1C1C] text-white font-[Arial,sans-serif] font-bold text-2xl rounded-lg shadow-[0_4px_6px_-4px_#0000001A,0_10px_15px_-3px_#0000001A] flex items-center justify-center relative cursor-pointer pl-[73px] pr-[42px] border-none max-[1100px]:w-full max-[1100px]:max-w-[608px] max-[768px]:h-14 max-[768px]:text-lg max-[768px]:pl-5 max-[768px]:pr-5 max-[480px]:h-[50px] max-[480px]:text-base max-[480px]:pl-[15px] max-[480px]:pr-[15px] max-[360px]:h-12 max-[360px]:text-sm">
              <span className="font-bold text-2xl -mt-1 mr-0.5 inline-block max-[768px]:text-lg max-[768px]:mr-[10px] max-[480px]:text-base max-[480px]:mr-2">
                💎
              </span>
              <span className="font-bold text-2xl tracking-[0px] text-left leading-6 max-[768px]:text-base max-[768px]:leading-tight max-[480px]:text-sm max-[360px]:text-[13px]">
                Get Your Book Bundle {ArrowIcon}
              </span>
              
            </button>
          </div>

          {/* Select Line */}
          <div className="w-[720px] max-w-[99%] h-6 font-[Arial,sans-serif] font-normal text-[15px] text-[#364153] text-center self-start mt-[15px] ml-0 max-[1100px]:w-full max-[1100px]:max-w-[720px] max-[1100px]:text-center max-[768px]:text-sm max-[768px]:mt-3 max-[768px]:leading-normal max-[768px]:px-[10px] max-[480px]:text-xs max-[480px]:mt-[10px]">
            • Select any 3-5 books. • 40% Discount. • Instant Digital Access.
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorBioSection;
