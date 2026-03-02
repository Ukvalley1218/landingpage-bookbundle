import React from "react";
import { img } from "framer-motion/client";



const features = [
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18.0501 15.0332L19.817 24.977C19.8368 25.0941 19.8204 25.2144 19.7699 25.3219C19.7195 25.4294 19.6374 25.5189 19.5347 25.5785C19.432 25.6381 19.3135 25.665 19.1951 25.6554C19.0768 25.6459 18.9641 25.6004 18.8723 25.5251L14.697 22.3913C14.4954 22.2407 14.2506 22.1594 13.999 22.1594C13.7474 22.1594 13.5025 22.2407 13.3009 22.3913L9.11864 25.524C9.02687 25.5991 8.91438 25.6445 8.79615 25.6541C8.67793 25.6636 8.5596 25.6369 8.45696 25.5775C8.35432 25.518 8.27223 25.4287 8.22167 25.3214C8.1711 25.2141 8.15445 25.094 8.17394 24.977L9.9397 15.0332"
          stroke="#1C1C1C"
          stroke-width="2.33258"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M13.9958 16.3275C17.8605 16.3275 20.9935 13.1945 20.9935 9.32976C20.9935 5.46502 17.8605 2.33203 13.9958 2.33203C10.131 2.33203 6.99805 5.46502 6.99805 9.32976C6.99805 13.1945 10.131 16.3275 13.9958 16.3275Z"
          stroke="#1C1C1C"
          stroke-width="2.33258"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    ),
    headline: "Proven Expertise",
    sub: "Decades of experience in Dubai's real estate market with proven results",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13.9949 25.6578C20.4362 25.6578 25.6578 20.4362 25.6578 13.9949C25.6578 7.55368 20.4362 2.33203 13.9949 2.33203C7.55368 2.33203 2.33203 7.55368 2.33203 13.9949C2.33203 20.4362 7.55368 25.6578 13.9949 25.6578Z"
          stroke="#1C1C1C"
          stroke-width="2.33258"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M13.9952 2.33203C11.0005 5.47652 9.33008 9.65252 9.33008 13.9949C9.33008 18.3373 11.0005 22.5133 13.9952 25.6578C16.99 22.5133 18.6604 18.3373 18.6604 13.9949C18.6604 9.65252 16.99 5.47652 13.9952 2.33203Z"
          stroke="#1C1C1C"
          stroke-width="2.33258"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M2.33203 13.9961H25.6578"
          stroke="#1C1C1C"
          stroke-width="2.33258"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    ),
    headline: "Global Recognition",
    sub: "Internationally acclaimed TEDx speaker and thought leader",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13.9961 8.16406V24.4921"
          stroke="#1C1C1C"
          stroke-width="2.33258"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M3.49832 20.9924C3.189 20.9924 2.89235 20.8695 2.67363 20.6508C2.45491 20.4321 2.33203 20.1354 2.33203 19.8261V4.66434C2.33203 4.35502 2.45491 4.05837 2.67363 3.83964C2.89235 3.62092 3.189 3.49805 3.49832 3.49805H9.32976C10.567 3.49805 11.7536 3.98955 12.6285 4.86444C13.5034 5.73932 13.9949 6.92593 13.9949 8.1632C13.9949 6.92593 14.4864 5.73932 15.3613 4.86444C16.2362 3.98955 17.4228 3.49805 18.6601 3.49805H24.4915C24.8008 3.49805 25.0975 3.62092 25.3162 3.83964C25.5349 4.05837 25.6578 4.35502 25.6578 4.66434V19.8261C25.6578 20.1354 25.5349 20.4321 25.3162 20.6508C25.0975 20.8695 24.8008 20.9924 24.4915 20.9924H17.4938C16.5658 20.9924 15.6759 21.361 15.0197 22.0172C14.3635 22.6733 13.9949 23.5633 13.9949 24.4912C13.9949 23.5633 13.6263 22.6733 12.9701 22.0172C12.314 21.361 11.424 20.9924 10.4961 20.9924H3.49832Z"
          stroke="#1C1C1C"
          stroke-width="2.33258"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    ),
    headline: "Case-Based Learning",
    sub: "Real-world examples from actual UHNI portfolios and success stories",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13.9949 25.6578C20.4362 25.6578 25.6578 20.4362 25.6578 13.9949C25.6578 7.55368 20.4362 2.33203 13.9949 2.33203C7.55368 2.33203 2.33203 7.55368 2.33203 13.9949C2.33203 20.4362 7.55368 25.6578 13.9949 25.6578Z"
          stroke="#1C1C1C"
          stroke-width="2.33258"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M13.9958 20.9935C17.8605 20.9935 20.9935 17.8605 20.9935 13.9958C20.9935 10.131 17.8605 6.99805 13.9958 6.99805C10.131 6.99805 6.99805 10.131 6.99805 13.9958C6.99805 17.8605 10.131 20.9935 13.9958 20.9935Z"
          stroke="#1C1C1C"
          stroke-width="2.33258"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M13.9947 16.3273C15.2829 16.3273 16.3273 15.2829 16.3273 13.9947C16.3273 12.7064 15.2829 11.6621 13.9947 11.6621C12.7064 11.6621 11.6621 12.7064 11.6621 13.9947C11.6621 15.2829 12.7064 16.3273 13.9947 16.3273Z"
          stroke="#1C1C1C"
          stroke-width="2.33258"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    ),
    headline: "UHNI-Focused Approach",
    sub: "Strategies specifically designed for ultra-high-net-worth investors",
  },
];

const ArrowIcon = (
  <svg
    className="ml-[14px] inline"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.3"
    viewBox="0 0 24 24"
  >
    <path d="M4 12h16M15 5l7 7-7 7" />
  </svg>
);

const SectionWhyTrust = () => (
  <>
    {/* Main Dark Section */}
    <section className="w-screen min-h-[545px] bg-[#1C1C1C] flex flex-col items-center justify-center py-[60px] mt-[60px]">
      {/* Headline */}
      <div
        className="
        w-[1035px] h-10 font-[Maglisto,serif] font-normal text-[38px] leading-10 tracking-[0px] text-white text-center mx-auto mb-[60px] break-keep
        max-[1040px]:w-[95vw] max-[1040px]:text-[30px] max-[1040px]:leading-[42px] max-[1040px]:h-auto max-[1040px]:mb-[50px] max-[1040px]:block
        max-[650px]:w-[99vw] max-[650px]:text-[22px] max-[650px]:h-auto max-[650px]:leading-[30px] max-[650px]:mb-[39px] max-[650px]:whitespace-pre-line max-[650px]:break-words max-[650px]:text-center
      "
      >
        Why Top Investors Trust Dr. Mamata&#8217;s Frameworks
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-[repeat(2,400.93px)] grid-rows-[repeat(2,133.28px)] gap-x-10 gap-y-9 max-[1370px]:grid-cols-[1fr] max-[1370px]:grid-rows-none max-[740px]:gap-y-6 max-[740px]:gap-x-0">
        {features.map((f, i) => (
          <div
            key={i}
            className="w-[400.93px] h-[133.28px] rounded-[14px] border-[0.5px] border-white/70 bg-white/10 flex items-center px-[38px] max-[1370px]:w-[92vw] max-[1370px]:min-w-0 max-[740px]:h-auto max-[740px]:flex-col max-[740px]:items-start max-[740px]:p-[18px_16px]"
          >
            <div className="w-14 min-w-[56px] h-14 rounded-[10px] bg-white flex items-center justify-center mr-[27px] max-[740px]:m-0 max-[740px]:mb-3">
              {f.icon}
            </div>
            <div>
              <div className="font-[Poppins,Arial,sans-serif] font-normal text-xl leading-7 text-white m-0 p-0 max-[740px]:text-left">
                {f.headline}
              </div>
              <div className="font-[Lato,Arial,sans-serif] font-normal text-sm leading-6 text-white/70 m-0 p-0 mt-[7px] max-[740px]:text-left">
                {f.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </>
);

export default SectionWhyTrust;
