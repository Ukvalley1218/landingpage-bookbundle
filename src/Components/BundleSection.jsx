import React, { useState, useEffect } from "react";

import book1 from "../assets/book1.webp";
import book2 from "../assets/book2.webp";
import book3 from "../assets/book3.png";
import book4 from "../assets/book4.webp";
import book5 from "../assets/book5.webp";
import book6 from "../assets/book6.png";
import book7 from "../assets/book7.webp";

import grp from "../assets/grp.webp";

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

const ArrowIconMobile = (
  <svg
    className="ml-[10px] inline"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.3"
    viewBox="0 0 24 24"
  >
    <path d="M4 12h16M15 5l7 7-7 7" />
  </svg>
);

const ArrowIconSmallMobile = (
  <svg
    className="ml-[8px] inline"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.3"
    viewBox="0 0 24 24"
  >
    <path d="M4 12h16M15 5l7 7-7 7" />
  </svg>
);

const allBooks = [
  { id: 0, label: "FAMILY OFFICE REAL ESTATE SIMPLIFIED", img: book3 },
  { id: 1, label: "THE 8-FIGURE RENTAL STRATEGY SIMPLIFIED", img: book1 },
  { id: 2, label: "FDI & PROPERTY MARKET EVOLUTION", img: book2 },
  { id: 3, label: "MILLION-DOLLAR RENTAL PROFITS SIMPLIFIED", img: book5 },
  { id: 4, label: "COMMERCIAL RENTAL CASHFLOW SIMPLIFIED", img: book4 },
  { id: 5, label: "DUBAI RENTAL WEALTH SIMPLIFIED", img: book6 },
  { id: 6, label: "THE A TO Z OF DUBAI REAL ESTATE", img: book7 },
];

const booksImagePositions = [
  { z: 11, left: 285, top: 98 },
  { z: 0, left: 708, top: 20 },
  { z: 3, left: 459, top: 90 },
  { z: 2, left: 64, top: 20 },
  { z: 1, left: 574, top: 54 },
  { z: 10, left: 188, top: 59 },
];

const booksImagePositionsMobile = [
  { z: 11, left: "15%", top: "25%" },
  { z: 0, left: "70%", top: "10%" },
  { z: 3, left: "40%", top: "20%" },
  { z: 2, left: "5%", top: "8%" },
  { z: 1, left: "55%", top: "15%" },
  { z: 10, left: "25%", top: "12%" },
];

const booksImagePositionsTablet = [
  { z: 11, left: "20%", top: "20%" },
  { z: 0, left: "65%", top: "8%" },
  { z: 3, left: "45%", top: "15%" },
  { z: 2, left: "8%", top: "6%" },
  { z: 1, left: "60%", top: "12%" },
  { z: 10, left: "30%", top: "10%" },
];

const checkboxSvg = (checked) =>
  checked ? (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      className="block"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="3" y="3" width="18" height="18" rx="6" fill="#222" />
      <path
        d="M8 12L11 15L16 9"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      className="block"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="6"
        fill="#fff"
        stroke="#E5E7EB"
        strokeWidth="2"
      />
    </svg>
  );

const checkboxSvgMobile = (checked) =>
  checked ? (
    <svg
      width="29"
      height="29"
      viewBox="0 0 29 29"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_d_2165_782)">
        <mask id="path-1-inside-1_2165_782" fill="white">
          <path d="M2 5C2 2.79086 3.79086 1 6 1H23C25.2091 1 27 2.79086 27 5V22C27 24.2091 25.2091 26 23 26H6C3.79086 26 2 24.2091 2 22V5Z" />
        </mask>
        <path
          d="M2 5C2 2.79086 3.79086 1 6 1H23C25.2091 1 27 2.79086 27 5V22C27 24.2091 25.2091 26 23 26H6C3.79086 26 2 24.2091 2 22V5Z"
          fill="#1C1C1C"
          shape-rendering="crispEdges"
        />
        <path
          d="M6 1V2.9802H23V1V-0.9802H6V1ZM27 5H25.0198V22H27H28.9802V5H27ZM23 26V24.0198H6V26V27.9802H23V26ZM2 22H3.9802V5H2H0.0197999V22H2ZM6 26V24.0198C4.8845 24.0198 3.9802 23.1155 3.9802 22H2H0.0197999C0.0197999 25.3028 2.69723 27.9802 6 27.9802V26ZM27 22H25.0198C25.0198 23.1155 24.1155 24.0198 23 24.0198V26V27.9802C26.3028 27.9802 28.9802 25.3028 28.9802 22H27ZM23 1V2.9802C24.1155 2.9802 25.0198 3.8845 25.0198 5H27H28.9802C28.9802 1.69723 26.3028 -0.9802 23 -0.9802V1ZM6 1V-0.9802C2.69723 -0.9802 0.0197999 1.69723 0.0197999 5H2H3.9802C3.9802 3.8845 4.8845 2.9802 6 2.9802V1Z"
          fill="#1C1C1C"
          mask="url(#path-1-inside-1_2165_782)"
        />
        <path
          d="M5.28516 13.6067L11.5366 19.8581L24.0395 7.35522"
          stroke="white"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_2165_782"
          x="0"
          y="0"
          width="29"
          height="29"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_2165_782"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_2165_782"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  ) : (
    <svg
      width="27"
      height="27"
      viewBox="0 0 27 27"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_d_2150_1355)">
        <mask id="path-1-inside-1_2150_1355" fill="white">
          <path d="M2 5C2 2.79086 3.79086 1 6 1H21C23.2091 1 25 2.79086 25 5V20C25 22.2091 23.2091 24 21 24H6C3.79086 24 2 22.2091 2 20V5Z" />
        </mask>
        <path
          d="M2 5C2 2.79086 3.79086 1 6 1H21C23.2091 1 25 2.79086 25 5V20C25 22.2091 23.2091 24 21 24H6C3.79086 24 2 22.2091 2 20V5Z"
          fill="#F3F3F5"
        />
        <path
          d="M6 1V2.9802H21V1V-0.9802H6V1ZM25 5H23.0198V20H25H26.9802V5H25ZM21 24V22.0198H6V24V25.9802H21V24ZM2 20H3.9802V5H2H0.0197999V20H2ZM6 24V22.0198C4.8845 22.0198 3.9802 21.1155 3.9802 20H2H0.0197999C0.0197999 23.3028 2.69723 25.9802 6 25.9802V24ZM25 20H23.0198C23.0198 21.1155 22.1155 22.0198 21 22.0198V24V25.9802C24.3028 25.9802 26.9802 23.3028 26.9802 20H25ZM21 1V2.9802C22.1155 2.9802 23.0198 3.8845 23.0198 5H25H26.9802C26.9802 1.69723 24.3028 -0.9802 21 -0.9802V1ZM6 1V-0.9802C2.69723 -0.9802 0.0197999 1.69723 0.0197999 5H2H3.9802C3.9802 3.8845 4.8845 2.9802 6 2.9802V1Z"
          fill="#1C1C1C"
          mask="url(#path-1-inside-1_2150_1355)"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_2150_1355"
          x="0"
          y="0"
          width="27"
          height="27"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_2150_1355"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_2150_1355"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );

const checkboxSvgTablet = (checked) =>
  checked ? (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      className="block"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" fill="#222" />
      <path
        d="M8 12L11 15L16 9"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      className="block"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="#fff"
        stroke="#E5E7EB"
        strokeWidth="2"
      />
    </svg>
  );

const BundleSection = () => {
  const [selected, setSelected] = useState([0, 2, 4, 5]);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isSmallMobile, setIsSmallMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
      setIsSmallMobile(width < 375); // iPhone SE width is 375px
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const onToggle = (idx) =>
    setSelected((sel) =>
      sel.includes(idx)
        ? sel.length > 3
          ? sel.filter((id) => id !== idx)
          : sel
        : sel.length < 5
          ? [...sel, idx]
          : sel
    );

  if (isMobile) {
    // Mobile View
    return (
      <section className="w-full min-h-screen bg-white flex flex-col items-center p-[20px_16px_40px_16px] box-border">
        {/* Top Buttons Row - Mobile */}
        <div className="w-full flex flex-col justify-center items-center gap-4 mt-5 mb-10 max-[375px]:gap-3 max-[375px]:mt-4 max-[375px]:mb-8">
          <button
            onClick={() =>
            (window.location.href =
              "/books/bookbundle/checkout?type=hardcopy")
            }
            className="animate-ctaBounce w-[90%] max-w-[350px] h-14 rounded-lg border-none bg-black text-white font-[Poppins,Arial,sans-serif] font-semibold text-lg leading-[56px] shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.10),0px_10px_15px_-3px_rgba(0,0,0,0.10)] flex items-center justify-center outline-none cursor-pointer tracking-[0px] max-[375px]:h-12 max-[375px]:text-[16px] max-[375px]:leading-[48px] max-[375px]:font-medium"
          >
            📚 Buy Your Book Bundle{" "}
            {isSmallMobile ? ArrowIconSmallMobile : ArrowIconMobile}
          </button>
          {/* <button
            onClick={() => (window.location.href = "/books/bookbundle/checkout?type=ebook")}
            className="animate-ctaGentlePulse w-[90%] max-w-[350px] h-14 rounded-lg border border-[#1C1C1C] bg-white text-[#1C1C1C] font-[Poppins,Arial,sans-serif] font-semibold text-lg leading-[56px] flex items-center justify-center outline-none cursor-pointer tracking-[0px] max-[375px]:h-12 max-[375px]:text-[16px] max-[375px]:leading-[48px] max-[375px]:font-medium"
          >
            📲 Buy Your E-Book Bundle{" "}
            {isSmallMobile ? ArrowIconSmallMobile : ArrowIconMobile}
          </button> */}
        </div>

        {/* Heading - Mobile */}
        <div className="w-full max-w-[350px] mx-auto font-[Maglisto] font-semibold text-[32px] leading-[38px] tracking-[0px] text-[#1C1C1C] text-center max-[375px]:text-[28px] max-[375px]:leading-[34px]">
          Build Your Bundle
        </div>

        {/* Subheading - Mobile */}
        <div className="w-full max-w-[320px] my-4 mx-auto font-[Arial,sans-serif] font-normal text-base leading-[22px] tracking-[0px] text-[#6A7282] text-center mb-[30px] max-[375px]:text-[14px] max-[375px]:leading-[20px] max-[375px]:my-3 max-[375px]:mb-6">
          Select 3 to 5 books to activate your bundle and unlock exclusive
          discounts.
        </div>

        {/* Books Image Area - Mobile */}
        <div className="w-full h-[140px] mx-auto mt-4 flex justify-center items-end relative max-[375px]:h-[200px] max-[375px]:mb-8">
          <img src={grp} alt="" />
        </div>

        <div className="w-full max-w-[400px] mx-auto mb-8 flex flex-col gap-3 max-[376px]:gap-2 max-[376px]:mb-6">
          {allBooks.map((book, idx) => (
            <div
              key={book.id}
              tabIndex={0}
              onClick={() => onToggle(idx)}
              className={`
        min-h-[60px] rounded-lg box-border flex items-center font-[Arial,sans-serif] 
        font-semibold text-sm leading-[18px] text-[#364153] p-[12px_16px] 
        cursor-pointer relative outline-none
        max-[376px]:min-h-[55px] max-[376px]:text-[13px] 
        max-[376px]:leading-[16px] max-[376px]:p-[10px_14px]
       border-[1.5px] border-[#1C1C1C] bg-[#F8FAFC]
        ${idx === allBooks.length - 1 ? "lg:w-[85%] lg:self-center" : "w-full"}
      `}
            >
              {/* <div className="w-5 h-5 flex items-center justify-center mr-3 flex-shrink-0 max-[375px]:w-4 max-[375px]:h-4 max-[375px]:mr-2">
                {checkboxSvgMobile(selected.includes(idx))}
              </div> */}
              {book.label}
            </div>
          ))}
        </div>

        {/* Price Box - Mobile */}
        {/* <div className="w-full max-w-[400px] h-[120px] rounded-lg border border-[#1C1C1C] bg-white mx-auto mb-[30px] flex flex-col justify-center items-center max-[375px]:h-[110px] max-[375px]:mb-6">
          <div className="font-[Arial,sans-serif] font-normal text-sm text-[#99A1AF] m-0 mb-2 tracking-[0px] max-[375px]:text-[13px]">
            Total Bundle Price
          </div>
          <div className="font-semibold text-2xl text-[#1C1C1C] tracking-[0px] m-0 mb-[6px] max-[375px]:text-[20px]">
            ₹3,493 / AED 142.38
          </div>
          <div className="font-[Arial,sans-serif] font-normal text-xs text-[#FC2947] m-0 tracking-[0px] max-[375px]:text-[11px]">
            40% Discount Applied
          </div>
        </div> */}

        {/* Bottom Buttons - Mobile */}
        <div
          onClick={() =>
            (window.location.href = "/books/bookbundle/checkout?type=hardcopy")
          }
          className="w-full max-w-[400px] mt-6 mx-auto flex flex-col justify-center items-center gap-3 max-[375px]:gap-2 max-[375px]:mt-4"
        >
          <button className="animate-ctaBounce w-[95%] max-w-[350px] h-14 rounded-lg border-none bg-black text-white font-[Poppins,Arial,sans-serif] font-semibold text-lg leading-[56px] shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.10),0px_10px_15px_-3px_rgba(0,0,0,0.10)] flex items-center justify-center outline-none cursor-pointer tracking-[0px] max-[375px]:h-12 max-[375px]:text-[16px] max-[375px]:leading-[48px] max-[375px]:font-medium">
            Confirm My Book  Bundle{" "}
            {isSmallMobile ? ArrowIconSmallMobile : ArrowIconMobile}
          </button>
          {/* <button
            onClick={() => (window.location.href = "/books/bookbundle/checkout?type=ebook")}
            className="animate-ctaGentlePulse w-[95%] max-w-[350px] h-14 rounded-lg border border-[#1C1C1C] bg-white text-[#1C1C1C] font-[Poppins,Arial,sans-serif] font-semibold text-lg leading-[56px] flex items-center justify-center outline-none cursor-pointer tracking-[0px] max-[375px]:h-12 max-[375px]:text-[16px] max-[375px]:leading-[48px] max-[375px]:font-medium"
          >
            Confirm My Digital Copy Bundle{" "}
            {isSmallMobile ? ArrowIconSmallMobile : ArrowIconMobile}
          </button> */}
        </div>
      </section>
    );
  }

  if (isTablet) {
    // Tablet View
    return (
      <section className="w-full min-h-screen bg-white flex flex-col items-center p-[30px_24px_50px_24px] box-border">
        {/* Top Buttons Row - Tablet */}
        <div
          onClick={() =>
            (window.location.href = "/books/bookbundle/checkout?type=hardcopy")
          }
          className="w-full flex flex-col justify-center items-center gap-5 mt-8 mb-12"
        >
          <button className="animate-ctaBounce w-[90%] max-w-[500px] h-16 rounded-lg border-none bg-black text-white font-[Poppins,Arial,sans-serif] font-semibold text-xl leading-[64px] shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.10),0px_10px_15px_-3px_rgba(0,0,0,0.10)] flex items-center justify-center outline-none cursor-pointer tracking-[0px]">
            Buy Your Book Bundle {ArrowIconMobile}
          </button>
          {/* <button
            onClick={() => (window.location.href = "/books/bookbundle/checkout?type=ebook")}
            className="animate-ctaGentlePulse w-[90%] max-w-[500px] h-16 rounded-lg border border-[#1C1C1C] bg-white text-[#1C1C1C] font-[Poppins,Arial,sans-serif] font-semibold text-xl leading-[64px] flex items-center justify-center outline-none cursor-pointer tracking-[0px]"
          >
            Buy Your E-Book Bundle {ArrowIconMobile}
          </button> */}
        </div>

        {/* Heading - Tablet */}
        <div className="w-full max-w-[500px] mx-auto font-[Maglisto] font-semibold text-[38px] leading-[44px] tracking-[0px] text-[#1C1C1C] text-center">
          Build Your Bundle
        </div>

        {/* Subheading - Tablet */}
        <div className="w-full max-w-[450px] my-5 mx-auto font-[Arial,sans-serif] font-normal text-lg leading-[24px] tracking-[0px] text-[#6A7282] text-center mb-8">
          Select 3 to 5 books to activate your bundle and unlock exclusive
          discounts.
        </div>

        {/* Books Image Area - Tablet */}
        <div className="w-full h-[280px] mx-auto mb-12 flex justify-center items-end relative">
          <img src={grp} alt="" />
        </div>

        <div className="w-full max-w-[700px] mx-auto mb-10 grid grid-cols-2 gap-4">
          {allBooks.map((book, idx) => (
            <div
              key={book.id}
              tabIndex={0}
              onClick={() => onToggle(idx)}
              className={`
        min-h-[70px] rounded-[8px] box-border flex items-center font-[Arial,sans-serif] 
        font-semibold text-base leading-[20px] text-[#364153] p-[14px_18px] cursor-pointer 
        relative outline-none
        ${selected.includes(idx)
                  ? "border-[1.5px] border-[#1C1C1C] bg-[#F8FAFC]"
                  : "border-[1.5px] border-[rgb(229,231,235)] bg-white"
                }
        ${idx === allBooks.length - 1
                  ? "col-span-2 w-[70%] justify-self-center"
                  : "w-full"
                }
      `}
            >
              {/* <div className="w-6 h-6 flex items-center justify-center mr-4 flex-shrink-0">
                {checkboxSvgTablet(selected.includes(idx))}
              </div> */}
              {book.label}
            </div>
          ))}
        </div>

        {/* Price Box - Tablet */}
        {/* <div className="w-full max-w-[600px] h-[140px] rounded-lg border border-[#1C1C1C] bg-white mx-auto mb-8 flex flex-col justify-center items-center">
          <div className="font-[Arial,sans-serif] font-normal text-base text-[#99A1AF] m-0 mb-3 tracking-[0px]">
            Total Bundle Price
          </div>
          <div className="font-semibold text-[28px] text-[#1C1C1C] tracking-[0px] m-0 mb-2">
            ₹3,493 / AED 143
          </div>
          <div className="font-[Arial,sans-serif] font-normal text-sm text-[#FC2947] m-0 tracking-[0px]">
            40% Discount Applied
          </div>
        </div> */}

        {/* Bottom Buttons - Tablet */}
        <div
          onClick={() =>
            (window.location.href = "/books/bookbundle/checkout?type=hardcopy")
          }
          className="w-full max-w-[600px] mt-8 mx-auto flex flex-col justify-center items-center gap-4"
        >
          <button className="animate-ctaBounce w-[95%] max-w-[500px] h-16 rounded-lg border-none bg-black text-white font-[Poppins,Arial,sans-serif] font-semibold text-xl leading-[64px] shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.10),0px_10px_15px_-3px_rgba(0,0,0,0.10)] flex items-center justify-center outline-none cursor-pointer tracking-[0px]">
            Confirm My Book  Bundle {ArrowIconMobile}
          </button>
          {/* <button
            onClick={() => (window.location.href = "/books/bookbundle/checkout?type=ebook")}
            className="animate-ctaGentlePulse w-[95%] max-w-[500px] h-16 rounded-lg border border-[#1C1C1C] bg-white text-[#1C1C1C] font-[Poppins,Arial,sans-serif] font-semibold text-xl leading-[64px] flex items-center justify-center outline-none cursor-pointer tracking-[0px]"
          >
            Confirm My Digital Copy Bundle {ArrowIconMobile}
          </button> */}
        </div>
      </section>
    );
  }

  // Desktop View
  return (
    <section className="w-screen min-h-screen bg-white flex flex-col items-center pb-16 md:pb-16 lg:pb-0">
      {/* Top Buttons Row - Desktop */}
      <div
        onClick={() =>
          (window.location.href = "/books/bookbundle/checkout?type=hardcopy")
        }
        className="w-full flex justify-center items-center gap-6 mt-[74px] mb-[69px]"
      >
        <button className="animate-ctaBounce w-[409px] h-[60px] rounded-lg border-none bg-black text-white font-[Poppins,Arial,sans-serif] font-semibold text-[22px] leading-[63px] shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.10),0px_10px_15px_-3px_rgba(0,0,0,0.10)] flex items-center justify-center outline-none cursor-pointer tracking-[0px]">
          📚 Buy Your Book Bundle {ArrowIcon}
        </button>
        {/* <button
          onClick={() => (window.location.href = "/books/bookbundle/checkout?type=ebook")}
          className="animate-ctaGentlePulse w-[409px] h-[60px] rounded-lg border border-[#1C1C1C] bg-white text-[#1C1C1C] font-[Poppins,Arial,sans-serif] font-semibold text-[22px] leading-[63px] flex items-center justify-center outline-none cursor-pointer tracking-[0px]"
        >
          📲 Buy Your E-Book Bundle {ArrowIcon}
        </button> */}
      </div>

      {/* Heading - Desktop */}
      <div className="w-[435px] h-[60px] mx-auto font-[Maglisto] font-semibold text-[45px] leading-[60px] tracking-[0px] text-[#1C1C1C] text-center">
        Build Your Bundle
      </div>

      {/* Subheading - Desktop */}
      <div className="w-[688px] h-6 my-4 mx-auto mb-[30px] font-[Arial,sans-serif] font-normal text-xl leading-6 tracking-[0px] text-[#6A7282] text-center">
        Select 3 to 5 books to activate your bundle and unlock exclusive
        discounts.
      </div>

      {/* Books Image Area - Desktop */}
      <div className="w-[1051px] h-[385px] mx-auto mt-24 flex justify-center items-end relative">
        <img src={grp} alt="" />
      </div>

      {/* Options Grid - Desktop */}
      <div className="w-[1190px] mx-auto mb-11 grid grid-cols-2 gap-x-[30px] gap-y-[27px]">
        {allBooks.map((book, idx) => (
         <div
  key={book.id}
  tabIndex={0}
  onClick={() => onToggle(idx)}
  className={`
    rounded-[10px] box-border flex items-center font-[Arial,sans-serif]
    font-bold text-xl leading-6 text-[#364153] pl-[26px] cursor-pointer
    relative outline-none border-[1.98px] border-[rgb(229,231,235)]
    ${selected.includes(idx) ? "bg-[#F8FAFC]" : "bg-white"}
    ${idx === allBooks.length - 1
      ? "col-span-2 w-[585px] justify-self-center h-[81px]"
      : "w-[585px] h-[81px]"}
    ${idx === 6 ? "text-center justify-center pl-0" : "text-left"}
  `}
>
  {book.label}
</div>
        ))}
      </div>

      {/* Price Box - Desktop */}
      {/* <div className="w-[1200px] h-[176px] rounded-[10px] border border-[#1C1C1C] bg-white my-[38px] mx-auto mt-[38px] mb-10 flex flex-col justify-center items-center">
        <div className="font-[Arial,sans-serif] font-normal text-base text-[#99A1AF] m-0 mb-[7px] tracking-[0px]">
          Total Bundle Price
        </div>
        <div className="font-medium text-[32px] text-[#1C1C1C] tracking-[0px] m-0 mb-[10px]">
          ₹3,493 / AED 143
        </div>
        <div className="font-[Arial,sans-serif] font-normal text-sm text-[#FC2947] m-0 tracking-[0px]">
          40% Discount Applied
        </div>
      </div> */}

      {/* Bottom Buttons - Desktop */}
      <div className="w-[1200px] mt-7 mx-auto flex justify-center gap-[30px]">
        <button
          onClick={() =>
            (window.location.href = "/books/bookbundle/checkout?type=hardcopy")
          }
          className="animate-ctaBounce w-[435px] h-[63px] rounded-lg border-none bg-black text-white font-[Poppins,Arial,sans-serif] font-semibold text-[22px] leading-[63px] shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.10),0px_10px_15px_-3px_rgba(0,0,0,0.10)] flex items-center justify-center outline-none cursor-pointer tracking-[0px]"
        >
          📚 Confirm My Book  Bundle {ArrowIcon}
        </button>
        {/* <button
          onClick={() => (window.location.href = "/books/bookbundle/checkout?type=ebook")}
          className="animate-ctaGentlePulse w-[435px] h-[63px] rounded-lg border border-[#1C1C1C] bg-white text-[#1C1C1C] font-[Poppins,Arial,sans-serif] font-semibold text-[22px] leading-[63px] flex items-center justify-center outline-none cursor-pointer tracking-[0px]"
        >
          📲 Confirm My Digital Copy Bundle {ArrowIcon}
        </button> */}
      </div>
    </section>
  );
};

export default BundleSection;
