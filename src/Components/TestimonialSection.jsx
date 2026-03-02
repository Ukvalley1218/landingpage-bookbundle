import React, { useState, useEffect } from "react";

// SVGs for star and quote
const StarIcon = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clip-path="url(#clip0_2182_839)">
      <path
        d="M7.68176 1.53053C7.71097 1.47152 7.75609 1.42185 7.81203 1.38712C7.86797 1.35239 7.9325 1.33398 7.99835 1.33398C8.0642 1.33398 8.12873 1.35239 8.18467 1.38712C8.24061 1.42185 8.28573 1.47152 8.31494 1.53053L9.85459 4.64914C9.95601 4.85441 10.1057 5.03199 10.2909 5.16666C10.4761 5.30133 10.6911 5.38905 10.9177 5.4223L14.3609 5.92618C14.4261 5.93563 14.4874 5.96315 14.5378 6.00563C14.5882 6.0481 14.6258 6.10384 14.6462 6.16653C14.6665 6.22922 14.669 6.29637 14.6532 6.36037C14.6374 6.42438 14.604 6.48269 14.5568 6.52871L12.0667 8.95348C11.9025 9.11351 11.7797 9.31105 11.7087 9.5291C11.6378 9.74714 11.6209 9.97917 11.6595 10.2052L12.2474 13.6311C12.2589 13.6963 12.2518 13.7634 12.227 13.8248C12.2022 13.8862 12.1607 13.9394 12.1071 13.9783C12.0535 14.0172 11.9901 14.0403 11.924 14.0449C11.858 14.0495 11.7919 14.0354 11.7335 14.0043L8.65553 12.386C8.45272 12.2795 8.22708 12.2239 7.99802 12.2239C7.76895 12.2239 7.54331 12.2795 7.3405 12.386L4.26322 14.0043C4.20478 14.0352 4.13884 14.0492 4.0729 14.0445C4.00695 14.0398 3.94364 14.0167 3.89017 13.9778C3.8367 13.9389 3.79521 13.8858 3.77044 13.8245C3.74566 13.7632 3.73858 13.6962 3.75 13.6311L4.3372 10.2059C4.37599 9.97973 4.35918 9.74756 4.28824 9.52938C4.21729 9.31119 4.09433 9.11354 3.92996 8.95348L1.43987 6.52937C1.39228 6.48341 1.35855 6.425 1.34254 6.3608C1.32652 6.2966 1.32886 6.22919 1.34928 6.16625C1.3697 6.10332 1.40739 6.04738 1.45805 6.00482C1.50871 5.96226 1.57031 5.93478 1.63583 5.92551L5.07836 5.4223C5.30515 5.38931 5.52052 5.3017 5.70594 5.16702C5.89136 5.03233 6.04127 4.85461 6.14278 4.64914L7.68176 1.53053Z"
        fill="#FFD700"
        stroke="#FFD700"
        stroke-width="1.33302"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_2182_839">
        <rect width="15.9963" height="15.9963" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const StarIconMobile = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clip-path="url(#clip0_2182_839)">
      <path
        d="M7.68176 1.53053C7.71097 1.47152 7.75609 1.42185 7.81203 1.38712C7.86797 1.35239 7.9325 1.33398 7.99835 1.33398C8.0642 1.33398 8.12873 1.35239 8.18467 1.38712C8.24061 1.42185 8.28573 1.47152 8.31494 1.53053L9.85459 4.64914C9.95601 4.85441 10.1057 5.03199 10.2909 5.16666C10.4761 5.30133 10.6911 5.38905 10.9177 5.4223L14.3609 5.92618C14.4261 5.93563 14.4874 5.96315 14.5378 6.00563C14.5882 6.0481 14.6258 6.10384 14.6462 6.16653C14.6665 6.22922 14.669 6.29637 14.6532 6.36037C14.6374 6.42438 14.604 6.48269 14.5568 6.52871L12.0667 8.95348C11.9025 9.11351 11.7797 9.31105 11.7087 9.5291C11.6378 9.74714 11.6209 9.97917 11.6595 10.2052L12.2474 13.6311C12.2589 13.6963 12.2518 13.7634 12.227 13.8248C12.2022 13.8862 12.1607 13.9394 12.1071 13.9783C12.0535 14.0172 11.9901 14.0403 11.924 14.0449C11.858 14.0495 11.7919 14.0354 11.7335 14.0043L8.65553 12.386C8.45272 12.2795 8.22708 12.2239 7.99802 12.2239C7.76895 12.2239 7.54331 12.2795 7.3405 12.386L4.26322 14.0043C4.20478 14.0352 4.13884 14.0492 4.0729 14.0445C4.00695 14.0398 3.94364 14.0167 3.89017 13.9778C3.8367 13.9389 3.79521 13.8858 3.77044 13.8245C3.74566 13.7632 3.73858 13.6962 3.75 13.6311L4.3372 10.2059C4.37599 9.97973 4.35918 9.74756 4.28824 9.52938C4.21729 9.31119 4.09433 9.11354 3.92996 8.95348L1.43987 6.52937C1.39228 6.48341 1.35855 6.425 1.34254 6.3608C1.32652 6.2966 1.32886 6.22919 1.34928 6.16625C1.3697 6.10332 1.40739 6.04738 1.45805 6.00482C1.50871 5.96226 1.57031 5.93478 1.63583 5.92551L5.07836 5.4223C5.30515 5.38931 5.52052 5.3017 5.70594 5.16702C5.89136 5.03233 6.04127 4.85461 6.14278 4.64914L7.68176 1.53053Z"
        fill="#FFD700"
        stroke="#FFD700"
        stroke-width="1.33302"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_2182_839">
        <rect width="15.9963" height="15.9963" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const QuoteIcon = (
  <svg
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity="0.2">
      <path
        d="M20 3.75C19.337 3.75 18.7011 4.01339 18.2322 4.48223C17.7634 4.95107 17.5 5.58696 17.5 6.25V13.75C17.5 14.413 17.7634 15.0489 18.2322 15.5178C18.7011 15.9866 19.337 16.25 20 16.25C20.3315 16.25 20.6495 16.3817 20.8839 16.6161C21.1183 16.8505 21.25 17.1685 21.25 17.5V18.75C21.25 19.413 20.9866 20.0489 20.5178 20.5178C20.0489 20.9866 19.413 21.25 18.75 21.25C18.4185 21.25 18.1005 21.3817 17.8661 21.6161C17.6317 21.8505 17.5 22.1685 17.5 22.5V25C17.5 25.3315 17.6317 25.6495 17.8661 25.8839C18.1005 26.1183 18.4185 26.25 18.75 26.25C20.7391 26.25 22.6468 25.4598 24.0533 24.0533C25.4598 22.6468 26.25 20.7391 26.25 18.75V6.25C26.25 5.58696 25.9866 4.95107 25.5178 4.48223C25.0489 4.01339 24.413 3.75 23.75 3.75H20Z"
        stroke="#1C1C1C"
        stroke-opacity="0.5"
        stroke-width="3.33299"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.25 3.75C5.58696 3.75 4.95107 4.01339 4.48223 4.48223C4.01339 4.95107 3.75 5.58696 3.75 6.25V13.75C3.75 14.413 4.01339 15.0489 4.48223 15.5178C4.95107 15.9866 5.58696 16.25 6.25 16.25C6.58152 16.25 6.89946 16.3817 7.13388 16.6161C7.3683 16.8505 7.5 17.1685 7.5 17.5V18.75C7.5 19.413 7.23661 20.0489 6.76777 20.5178C6.29893 20.9866 5.66304 21.25 5 21.25C4.66848 21.25 4.35054 21.3817 4.11612 21.6161C3.8817 21.8505 3.75 22.1685 3.75 22.5V25C3.75 25.3315 3.8817 25.6495 4.11612 25.8839C4.35054 26.1183 4.66848 26.25 5 26.25C6.98912 26.25 8.89678 25.4598 10.3033 24.0533C11.7098 22.6468 12.5 20.7391 12.5 18.75V6.25C12.5 5.58696 12.2366 4.95107 11.7678 4.48223C11.2989 4.01339 10.663 3.75 10 3.75H6.25Z"
        stroke="#1C1C1C"
        stroke-opacity="0.5"
        stroke-width="3.33299"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
  </svg>
);

const QuoteIconMobile = (
  <svg
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity="0.2">
      <path
        d="M20 3.75C19.337 3.75 18.7011 4.01339 18.2322 4.48223C17.7634 4.95107 17.5 5.58696 17.5 6.25V13.75C17.5 14.413 17.7634 15.0489 18.2322 15.5178C18.7011 15.9866 19.337 16.25 20 16.25C20.3315 16.25 20.6495 16.3817 20.8839 16.6161C21.1183 16.8505 21.25 17.1685 21.25 17.5V18.75C21.25 19.413 20.9866 20.0489 20.5178 20.5178C20.0489 20.9866 19.413 21.25 18.75 21.25C18.4185 21.25 18.1005 21.3817 17.8661 21.6161C17.6317 21.8505 17.5 22.1685 17.5 22.5V25C17.5 25.3315 17.6317 25.6495 17.8661 25.8839C18.1005 26.1183 18.4185 26.25 18.75 26.25C20.7391 26.25 22.6468 25.4598 24.0533 24.0533C25.4598 22.6468 26.25 20.7391 26.25 18.75V6.25C26.25 5.58696 25.9866 4.95107 25.5178 4.48223C25.0489 4.01339 24.413 3.75 23.75 3.75H20Z"
        stroke="#1C1C1C"
        stroke-opacity="0.5"
        stroke-width="3.33299"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.25 3.75C5.58696 3.75 4.95107 4.01339 4.48223 4.48223C4.01339 4.95107 3.75 5.58696 3.75 6.25V13.75C3.75 14.413 4.01339 15.0489 4.48223 15.5178C4.95107 15.9866 5.58696 16.25 6.25 16.25C6.58152 16.25 6.89946 16.3817 7.13388 16.6161C7.3683 16.8505 7.5 17.1685 7.5 17.5V18.75C7.5 19.413 7.23661 20.0489 6.76777 20.5178C6.29893 20.9866 5.66304 21.25 5 21.25C4.66848 21.25 4.35054 21.3817 4.11612 21.6161C3.8817 21.8505 3.75 22.1685 3.75 22.5V25C3.75 25.3315 3.8817 25.6495 4.11612 25.8839C4.35054 26.1183 4.66848 26.25 5 26.25C6.98912 26.25 8.89678 25.4598 10.3033 24.0533C11.7098 22.6468 12.5 20.7391 12.5 18.75V6.25C12.5 5.58696 12.2366 4.95107 11.7678 4.48223C11.2989 4.01339 10.663 3.75 10 3.75H6.25Z"
        stroke="#1C1C1C"
        stroke-opacity="0.5"
        stroke-width="3.33299"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
  </svg>
);

const testimonials = [
  {
    stars: 5,
    text: `"Dr.Mamata Dhiraj Jain's insights into Dubai's real estate market helped me achieve 8% rental yields with complete tax efficiency. The BRRRR strategy alone has transformed my investment approach."`,
    name: " ",
    title: "Real Estate Investor, IND",
  },
  {
    stars: 5,
    text: `"The Family Office Real Estate guide provided invaluable strategies for multi-generational wealth preservation. Our portfolio has grown 40% while maintaining optimal cash flow."`,
    name: " ",
    title: "Family Office Director, UAE",
  },
  {
    stars: 5,
    text: `"The Family Office Real Estate guide provided invaluable strategies for multi-generational wealth preservation. Our portfolio has grown 40% while maintaining optimal cash flow."`,
    name: " ",
    title: "Family Office Director, UAE",
  },
];

const TestimonialSection = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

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

  // Mobile View
  if (isMobile) {
    return (
      <section
        id="reader-reviews"
        className="w-full bg-[#1C1C1C] px-4 py-12 min-h-auto flex flex-col items-center box-border"
      >
        {/* Heading */}
        <div
          className="w-full max-w-[300px] font-normal text-[28px] leading-[34px] text-white text-center mx-auto mb-4"
          style={{ fontFamily: "Georgia", fontWeight: 400 }}
        >
          What Readers Are Saying
        </div>
        {/* Subheadline */}
        <div
          className="w-full max-w-[282px] font-normal text-base leading-[22px] text-center mx-auto mb-8"
          style={{
            fontFamily: "Arial, sans-serif",
            fontWeight: 400,
            color: "rgba(255,255,255,0.7)",
          }}
        >
          Real success stories from investors and professionals.
        </div>
        {/* Testimonials grid - Mobile Stack */}
        <div className="flex flex-col gap-5 w-full max-w-[400px] items-center">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-white w-full min-h-[220px] rounded-[10px] px-5 pt-6 pb-4 relative flex flex-col"
              style={{
                boxShadow:
                  "0px 4px 6px -4px rgba(0,0,0,0.10), 0px 10px 15px -3px rgba(0,0,0,0.10)",
              }}
            >
              {/* Stars and quote */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  {Array.from({ length: item.stars }).map((_, i) => (
                    <span key={i}>{StarIconMobile}</span>
                  ))}
                </div>
                <div>{QuoteIconMobile}</div>
              </div>
              {/* Testimonial text */}
              <div
                className="font-normal italic text-base text-justify text-[#364153] leading-[22px] mb-5 flex-1"
                style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
              >
                {item.text}
              </div>
              {/* Author with name */}
              <div className="mt-auto">
                <div
                  className="font-semibold text-sm text-[#1C1C1C] mb-1"
                  style={{ fontFamily: "Arial, sans-serif", fontWeight: 600 }}
                >
                  {item.name}
                </div>
                <div
                  className="font-normal text-sm text-[#6A7282]"
                  style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
                >
                  {item.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Tablet View
  if (isTablet) {
    return (
      <section
        id="reader-reviews"
        className="w-screen bg-[#1C1C1C] px-6 py-14 min-h-[432px] flex flex-col items-center box-border"
      >
        {/* Heading */}
        <div
          className="w-full max-w-[500px] font-normal text-[38px] leading-[44px] text-white text-center mx-auto mb-4"
          style={{ fontFamily: "Georgia", fontWeight: 400 }}
        >
          What Readers Are Saying
        </div>
        {/* Subheadline */}
        <div
          className="w-full max-w-[380px] font-normal text-[17px] leading-6 text-center mx-auto mb-10"
          style={{
            fontFamily: "Arial, sans-serif",
            fontWeight: 400,
            color: "rgba(255,255,255,0.7)",
          }}
        >
          Real success stories from investors and professionals
        </div>
        {/* Testimonials grid - Tablet 2 columns */}
        <div className="grid grid-cols-2 gap-6 w-full max-w-[800px] justify-center">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-white w-full min-h-[260px] rounded-[10px] px-6 pt-7 pb-5 relative flex flex-col"
              style={{
                boxShadow:
                  "0px 4px 6px -4px rgba(0,0,0,0.10), 0px 10px 15px -3px rgba(0,0,0,0.10)",
              }}
            >
              {/* Stars and quote */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  {Array.from({ length: item.stars }).map((_, i) => (
                    <span key={i}>{StarIcon}</span>
                  ))}
                </div>
                <div>{QuoteIcon}</div>
              </div>
              {/* Testimonial text */}
              <div
                className="font-normal italic text-[17px] text-[#364153] leading-6 mb-8 flex-1"
                style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
              >
                {item.text}
              </div>
              {/* Author with name */}
              <div className="mt-auto">
                <div
                  className="font-semibold text-[15px] text-[#1C1C1C] mb-1"
                  style={{ fontFamily: "Arial, sans-serif", fontWeight: 600 }}
                >
                  {item.name}
                </div>
                <div
                  className="font-normal text-[15px] text-[#6A7282]"
                  style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
                >
                  {item.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Desktop View
  return (
    <section
      id="reader-reviews"
      className="w-screen bg-[#1C1C1C] py-16 min-h-[430px] flex flex-col items-center"
    >
      {/* Heading */}
      <div
        className="w-[610px] font-normal text-[45px] leading-[50px] text-white text-center mx-auto mb-3"
        style={{ fontFamily: "Georgia", fontWeight: 400 }}
      >
        What Readers Are Saying
      </div>
      {/* Subheadline */}
      <div
        className="w-[440px] font-normal text-lg leading-7 text-center mx-auto mb-11"
        style={{
          fontFamily: "Arial, sans-serif",
          fontWeight: 400,
          color: "rgba(255,255,255,0.7)",
        }}
      >
        Real success stories from investors and professionals.
      </div>
      {/* Testimonials grid */}
      <div className="flex gap-9 justify-center">
        {testimonials.map((item, idx) => (
          <div
            key={idx}
            className="bg-white w-[382px] min-h-[245px] rounded-[10px] pt-8 pr-[30px] pb-5 pl-7 relative flex flex-col"
            style={{
              boxShadow:
                "0px 4px 6px -4px rgba(0,0,0,0.10), 0px 10px 15px -3px rgba(0,0,0,0.10)",
            }}
          >
            {/* Stars and quote */}
            <div className="flex items-center justify-between mb-[10px]">
              <div className="flex items-center gap-1">
                {Array.from({ length: item.stars }).map((_, i) => (
                  <span key={i}>{StarIcon}</span>
                ))}
              </div>
              <div>{QuoteIcon}</div>
            </div>
            {/* Testimonial text */}
            <div
              className="font-normal italic text-lg text-justify text-[#364153] leading-[26px] mb-[30px] h-[130px]"
              style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
            >
              {item.text}
            </div>
            {/* Author with name */}
            <div className="mt-auto border-t border-[#E5E7EB]">
              <div
                className="font-semibold text-[15px] text-[#1C1C1C] mb-1"
                style={{ fontFamily: "Arial, sans-serif", fontWeight: 600 }}
              >
                {item.name}
              </div>
              <div
                className="font-normal text-[15px] mt-5 text-[#6A7282]"
                style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
              >
                {item.title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
