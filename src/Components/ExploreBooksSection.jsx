import React from "react";
import book1 from "../assets/book1.webp";
import book2 from "../assets/book2.webp";
import book3 from "../assets/book3.png";
import book4 from "../assets/book4.webp";
import book5 from "../assets/book5.webp";
import book6 from "../assets/book6.png";
import book7 from "../assets/book7.webp";

const books = [
  {
    img: book3,
    bgColor: "#284564",
    title: "THE A TO Z OF DUBAI REAL ESTATE",
    points: [
      "Explains freehold vs leasehold ownership, key areas, and legal regulations.",
      "Offers step-by-step guidance for buying, renting, or investing in Dubai.",
      "Covers smart homes, sustainable construction, and future market trends.",
      "Provides proven strategies to manage risk, optimise returns, and grow wealth.",
    ],
    price: "₹899/-, AED 36.68/-",
  },
  {
    img: book2,
    bgColor: "#46854A",
    title: "COMMERCIAL RENTAL CASHFLOW SIMPLIFIED",
    points: [
      "Reveals how top investors use Triple Net leases and sale-leasebacks for stable cashflow.",
      "Teaches portfolio scaling and diversification to maximise commercial yields.",
      "Shares real-life case studies from high-return commercial projects.",
      "Simplifies asset management for predictable, hassle-free rental income.",
    ],
    price: "₹899/-, AED 36.68/-",
  },
  {
    img: book5,
    bgColor: "#447EA7",
    title: "DUBAI RENTAL WEALTH SIMPLIFIED",
    points: [
      "Shows how investors earn tax-free rental income and enjoy 100% foreign ownership.",
      "Compares Dubai's rental yields (6-10%) with global property markets.",
      "Highlights prime investment areas like Marina, Business Bay, and JVC.",
      "Explains benefits of the Golden Visa and Dubai's transparent legal system.",
    ],
    price: "₹899/-, AED 36.68/-",
  },
  {
    img: book4,
    bgColor: "#72418B",
    title: "MILLION-DOLLAR RENTAL PROFITS SIMPLIFIED",
    points: [
      "Details how to scale using the BRRRR method and smart financing tools.",
      "Shares templates for portfolio structuring, tax planning, and risk mitigation.",
      "Covers market analysis, opportunity identification, and wealth transfer.",
      "Helps investors build, scale, and sustain rental portfolios beyond $10M.",
    ],
    price: "₹899/-, AED 36.68/-",
  },
  {
    img: book6,
    bgColor: "#65908D",
    title: "THE 8-FIGURE RENTAL STRATEGY SIMPLIFIED",
    points: [
      "Guides investors through the BRRRR method for scalable portfolio growth.",
      "Explains smart leasing, refinancing, and financial leverage strategies.",
      "Covers tax optimisation, risk control, and sustainable portfolio design.",
      "Provides real-world frameworks to achieve long-term passive income.",
    ],
    price: "₹899/-, AED 36.68/-",
  },
  {
    img: book1,
    bgColor: "#272829",
    title: "FAMILY OFFICE REAL ESTATE SIMPLIFIED",
    points: [
      "Teaches how family offices manage and diversify real estate portfolios.",
      "Focuses on asset allocation, tax-efficient structures, and succession planning.",
      "Explores partnerships, development projects, and ESG-driven investments.",
      "Offers multi-generational strategies for legacy and wealth preservation.",
    ],
    price: "₹899/-, AED 36.68/-",
  },
  {
    img: book7,
    bgColor: "#553797",
    title: "FDI & PROPERTY MARKET EVOLUTION",
    points: [
      "Explains how FDI drives UAE’s economic and real estate growth.",
      "Breaks down key policies, reforms, and investor-friendly regulations.",
      "Covers major case studies from Dubai, Abu Dhabi, and emerging emirates.",
      "Gives practical frameworks to understand global investment trends.",
    ],
    price: "₹899/-, AED 36.68/-",
  },
];

const Tick = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 22 22"
    className="inline-block w-4 h-4 text-[#1C1C1C] mr-3 mt-0 max-[480px]:w-[14px] max-[480px]:h-[14px] max-[480px]:mr-2 max-[480px]:flex-shrink-0"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="11" cy="11" r="10" stroke="#1C1C1C" strokeWidth="2" />
    <path
      d="M7 11.5L10 14.5L15 8.5"
      stroke="#1C1C1C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ExploreBooksSection = () => (
  <section className="w-screen bg-[#F3F3F3] pt-0 pb-[59px] flex flex-col items-center">
    {/* Headline */}
    <div className="w-[485px] h-[60px] font-[Maglisto,serif] font-normal text-[45px] leading-[60px] text-[#1C1C1C] text-center mx-auto mt-[72px] max-[768px]:text-[clamp(32px,8vw,45px)] max-[768px]:w-[90%] max-[768px]:h-auto max-[768px]:mt-[50px] max-[768px]:leading-tight max-[480px]:text-[clamp(28px,9vw,40px)] max-[480px]:mt-10">
      Explore The 7 Books
    </div>

    {/* Subheadline */}
    <div className="w-[688px] h-12 mt-[14px] font-[Arial,sans-serif] font-normal text-xl leading-6 text-[#6A7282] text-justify lg:text-center tracking-[0px] max-[768px]:w-[90%] max-[768px]:text-[clamp(16px,3.5vw,20px)] max-[768px]:h-auto max-[768px]:leading-normal max-[768px]:mt-[10px] max-[480px]:text-[clamp(14px,4vw,18px)]">
      Each book is designed to provide UHNIs with actionable insights and proven
      frameworks for real estate success.
    </div>

    {/* Books Container */}
    <div className="mt-[54px] mx-auto max-w-[1100px] w-full flex flex-col gap-[60px] max-[768px]:w-full max-[768px]:gap-10 max-[768px]:mt-[30px] max-[768px]:px-5 max-[768px]:box-border max-[480px]:gap-[35px] max-[480px]:px-[15px] max-[360px]:px-[10px]">
      {books.map((book, idx) => (
        <div
          className={`flex items-start w-[1091px] h-[409px] mx-auto gap-[56px] max-[1200px]:flex-col max-[1200px]:items-center max-[1200px]:h-auto max-[1200px]:w-[90%] max-[1200px]:max-w-[600px] max-[1200px]:gap-[30px] max-[1200px]:mx-auto max-[768px]:w-full max-[768px]:gap-[25px] max-[480px]:gap-5 ${
            idx % 2 === 1 ? "flex-row-reverse max-[1200px]:flex-col" : ""
          }`}
          key={book.title}
        >
          {/* Book Image Container */}
          <div
            className="w-[261px] h-[371px] rounded-[20px] flex items-center justify-center shadow-[10px_4px_22px_0_rgba(0,0,0,0.45)] overflow-hidden max-[1200px]:mx-auto max-[1200px]:w-[250px] max-[1200px]:h-[355px] max-[768px]:w-[200px] max-[768px]:h-[285px] max-[480px]:w-[180px] max-[480px]:h-[255px] max-[360px]:w-[160px] max-[360px]:h-[230px]"
            style={{ background: book.bgColor }}
          >
            <img
              src={book.img}
              alt={book.title}
              className="w-full h-full object-cover rounded-[20px]"
            />
          </div>

          {/* Book Info Group */}
          <div className="w-[730px] flex flex-col justify-start pt-[46px] lg:pt-0 max-[1200px]:w-full max-[1200px]:max-w-[600px] max-[1200px]:pt-0 max-[1200px]:text-center max-[768px]:px-[10px] max-[360px]:px-[5px]">
            {/* Dark Line */}
            <div className="w-[95px] h-1 rounded-[14px] bg-[#1C1C1C] mb-[18px] max-[1200px]:mx-auto max-[1200px]:mb-[18px]"></div>

            {/* Book Title */}
            <div className="font-[Maglisto,serif] font-semibold text-2xl leading-6 tracking-[0px] text-[#1C1C1C] m-0 mb-3 max-[1200px]:text-center max-[768px]:text-[clamp(20px,5vw,24px)] max-[768px]:leading-tight max-[768px]:mb-[15px] max-[480px]:text-[clamp(18px,5.5vw,22px)]">
              {book.title}
            </div>

            {/* Bullet Points */}
            <ul className="list-none pl-0 mb-2 mt-0 flex flex-col gap-[5px] max-w-[650px] max-[1200px]:mx-auto w-full">
              {book.points.map((p, i) => (
                <li
                  key={i}
                  className="font-[Arial,sans-serif] font-normal text-xl leading-8 text-[#364153] text-justify flex items-center gap-2 max-[768px]:text-[clamp(16px,3.5vw,20px)] max-[768px]:leading-normal max-[768px]:text-justify max-[768px]:items-start max-[480px]:text-[clamp(14px,4vw,18px)] max-[480px]:leading-normal"
                >
                  <span>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                        stroke="#1C1C1C"
                        stroke-width="1.99997"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M9 12L11 14L15 10"
                        stroke="#1C1C1C"
                        stroke-width="1.99997"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="inline-block align-top flex-1">{p}</span>
                </li>
              ))}
            </ul>

            {/* Price */}
            <div className="mt-3">
              <span className="font-[Arial,sans-serif] font-normal text-lg leading-6 text-[#6A7282] inline-block mr-[7px] max-[768px]:text-[clamp(16px,3.5vw,18px)] max-[480px]:text-[clamp(14px,4vw,16px)]">
                Individual Price:
              </span>
              <span className="font-[Arial,sans-serif] font-bold text-lg leading-6 text-[#1C1C1C] max-[768px]:text-[clamp(16px,3.5vw,18px)] max-[480px]:text-[clamp(14px,4vw,16px)]">
                {book.price}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default ExploreBooksSection;
