import React, { useState, useEffect } from "react";

// Book and Ebook SVG icons for buttons
const BookIcon = (
  <svg width="24" height="24" className="mr-3" viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="2"
      fill="#fff"
      stroke="#58C47B"
      strokeWidth="2"
    />
    <rect x="6" y="8" width="12" height="8" rx="1" fill="#EAF3FF" />
    <rect x="7.5" y="10" width="9" height="1.5" rx="0.75" fill="#58C47B" />
  </svg>
);

const BookIconMobile = (
  <svg width="20" height="20" className="mr-2" viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="2"
      fill="#fff"
      stroke="#58C47B"
      strokeWidth="2"
    />
    <rect x="6" y="8" width="12" height="8" rx="1" fill="#EAF3FF" />
    <rect x="7.5" y="10" width="9" height="1.5" rx="0.75" fill="#58C47B" />
  </svg>
);

const EBookIcon = (
  <svg width="22" height="22" className="mr-3" viewBox="0 0 24 24" fill="none">
    <rect
      x="6"
      y="3"
      width="12"
      height="18"
      rx="2"
      fill="#EAF3FF"
      stroke="#38BDF8"
      strokeWidth="2"
    />
    <rect x="9" y="8" width="6" height="1.5" rx="0.75" fill="#38BDF8" />
    <rect x="9" y="12" width="6" height="1.5" rx="0.75" fill="#38BDF8" />
  </svg>
);

const EBookIconMobile = (
  <svg width="18" height="18" className="mr-2" viewBox="0 0 24 24" fill="none">
    <rect
      x="6"
      y="3"
      width="12"
      height="18"
      rx="2"
      fill="#EAF3FF"
      stroke="#38BDF8"
      strokeWidth="2"
    />
    <rect x="9" y="8" width="6" height="1.5" rx="0.75" fill="#38BDF8" />
    <rect x="9" y="12" width="6" height="1.5" rx="0.75" fill="#38BDF8" />
  </svg>
);

const ArrowIcon = (
  <svg
    className="ml-[10px] inline"
    width="20"
    height="20"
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
    className="ml-2 inline"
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

const faqs = [
  {
    question: "Can I choose fewer than 3 books?",
    answer:
      "No, the bundle requires you to select a minimum of 3 books to access the discount. This ensures you get the best value.",
  },
  // {
  //   question: "Are the books digital or physical?",
  //   answer:
  //     "Both options are available! You can choose either hardcover (physical) books or digital (e-book) formats at checkout.",
  // },
  {
    question: "How do I get course and event discounts?",
    answer:
      "Your bundle purchase will include access to exclusive course and event offers. Updates and codes will be shared via email.",
  },
  {
    question: "Do I get updates with future editions?",
    answer:
      "Yes, bundle buyers will receive notifications and special upgrade offers for future edition releases.",
  },
  {
    question: "Is this suitable for beginners or only experienced investors?",
    answer:
      "These resources are created for all experience levels, with simple guides for beginners and advanced strategies for experienced investors.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit/debit cards, UPI, netbanking, and secure wallets for seamless transactions.",
  },
];

const PlusIcon = ({ open }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    style={{
      transform: open ? "rotate(0deg)" : "rotate(180deg)",
      transition: "0.25s ease",
    }}
  >
    <path
      fill="none"
      stroke="#6A7282"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="m17 14l-5-5l-5 5"
    />
  </svg>
);

const PlusIconMobile = ({ open }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    style={{
      transform: open ? "rotate(0deg)" : "rotate(180deg)",
      transition: "0.25s ease",
    }}
  >
    <path
      fill="none"
      stroke="#6A7282"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="m17 14l-5-5l-5 5"
    />
  </svg>
);

const FAQButtons = ({ isMobile, isTablet }) => {
  if (isMobile) {
    return (
      <div className="w-full bg-white flex justify-center px-4 py-10 box-border">
        <div className="w-full flex flex-col items-center gap-4">
          <button
            className="animate-ctaBounce w-[90%] max-w-[350px] h-14 rounded-lg border-0 bg-black text-white font-semibold text-lg leading-[56px] flex items-center justify-center outline-none cursor-pointer tracking-[0px] max-[375px]:w-[99%] max-[375px]:max-w-[328px] max-[375px]:h-10 max-[375px]:rounded-[13px] max-[375px]:text-sm max-[375px]:font-medium max-[375px]:leading-[40px]"
            onClick={() =>
              (window.location.href =
                "/books/bookbundle/checkout?type=hardcopy")
            }
            style={{
              fontFamily: "Poppins, Arial, sans-serif",
              fontWeight: 600,
              boxShadow:
                "0px 4px 6px -4px rgba(0,0,0,0.10), 0px 10px 15px -3px rgba(0,0,0,0.10)",
            }}
          >
            {BookIconMobile}
            Buy Your Book Bundle {ArrowIconMobile}
          </button>
          {/* <button
            className="animate-ctaGentlePulse w-[90%] max-w-[350px] h-14 rounded-lg border border-[#1C1C1C] bg-white text-[#1C1C1C] font-semibold text-lg leading-[56px] flex items-center justify-center outline-none cursor-pointer tracking-[0px] max-[375px]:w-[99%] max-[375px]:max-w-[328px] max-[375px]:h-10 max-[375px]:rounded-[13px] max-[375px]:text-sm max-[375px]:font-medium max-[375px]:leading-[40px]"
            onClick={() =>
              (window.location.href = "/books/bookbundle/checkout?type=ebook")
            }
            style={{
              fontFamily: "Poppins, Arial, sans-serif",
              fontWeight: 600,
            }}
          >
            {EBookIconMobile}
            Buy Your E-Book Bundle {ArrowIconMobile}
          </button> */}
        </div>
      </div>
    );
  }

  if (isTablet) {
    return (
      <div className="w-full bg-white flex justify-center px-6 py-10 box-border">
        <div className="w-full max-w-[600px] flex flex-col items-center gap-4">
          <button
            className="animate-ctaBounce w-[90%] max-w-[350px] h-14 rounded-lg border-0 bg-black text-white font-semibold text-lg leading-[56px] flex items-center justify-center outline-none cursor-pointer tracking-[0px]"
            onClick={() =>
              (window.location.href =
                "/books/bookbundle/checkout?type=hardcopy")
            }
            style={{
              fontFamily: "Poppins, Arial, sans-serif",
              fontWeight: 600,
              boxShadow:
                "0px 4px 6px -4px rgba(0,0,0,0.10), 0px 10px 15px -3px rgba(0,0,0,0.10)",
            }}
          >
            {BookIconMobile}
            Buy Your Book Bundle {ArrowIconMobile}
          </button>
          {/* <button
            className="animate-ctaBounce  w-[90%] max-w-[350px] h-14 rounded-lg border border-[#1C1C1C] bg-white text-[#1C1C1C] font-semibold text-lg leading-[56px] flex items-center justify-center outline-none cursor-pointer tracking-[0px]"
            onClick={() =>
              (window.location.href = "/books/bookbundle/checkout?type=ebook")
            }
            style={{
              fontFamily: "Poppins, Arial, sans-serif",
              fontWeight: 600,
            }}
          >
            {EBookIconMobile}
            Buy Your E-Book Bundle {ArrowIconMobile}
          </button> */}
        </div>
      </div>
    );
  }

  return (
    <div className="w-screen bg-white flex justify-center pt-[54px] pb-[42px]">
      <div className="w-[900px] flex justify-center gap-[30px]">
        <button
          className="animate-ctaBounce w-[409px] h-[63px] rounded-lg border-0 bg-black text-white font-semibold text-[22px] leading-[63px] flex items-center justify-center outline-none cursor-pointer tracking-[0px]"
          onClick={() =>
            (window.location.href = "/books/bookbundle/checkout?type=hardcopy")
          }
          style={{
            fontFamily: "Poppins, Arial, sans-serif",
            fontWeight: 600,
            boxShadow:
              "0px 4px 6px -4px rgba(0,0,0,0.10), 0px 10px 15px -3px rgba(0,0,0,0.10)",
          }}
        >
          📚 Buy Your Book Bundle {ArrowIcon}
        </button>
        {/* <button
          className="animate-ctaGentlePulse w-[409px] h-[63px] rounded-lg border border-[#1C1C1C] bg-white text-[#1C1C1C] font-semibold text-[22px] leading-[63px] flex items-center justify-center outline-none cursor-pointer tracking-[0px]"
          onClick={() =>
            (window.location.href = "/books/bookbundle/checkout?type=ebook")
          }
          style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 600 }}
        >
          📲 Buy Your E-Book Bundle {ArrowIcon}
        </button> */}
      </div>
    </div>
  );
};

const FAQSection = ({ isMobile, isTablet }) => {
  const [opened, setOpened] = useState(null);

  if (isMobile) {
    return (
      <section
        id="faqs"
        className="w-full min-h-auto bg-[#F3F3F3] px-4 py-10 flex flex-col items-center justify-start box-border"
      >
        <div
          className="w-full max-w-[300px] mx-auto font-medium text-[28px] leading-9 tracking-[0px] text-[#1C1C1C] text-center"
          style={{ fontFamily: "Georgia", fontWeight: 500 }}
        >
          Frequently Asked Questions
        </div>
        <div
          className="w-full max-w-[280px] mx-auto my-4 mb-8 font-normal text-base leading-[22px] text-[#6A7282] text-center"
          style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
        >
          Everything you need to know about the bundle.
        </div>
        <div className="w-full max-w-[400px] mx-auto flex flex-col gap-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="w-full h-auto min-h-[60px] bg-white rounded-lg border-[0.66px] border-[#E5E7EB] box-border flex flex-col justify-center relative"
              style={{ boxShadow: "0 2px 5px rgba(60,60,60,0.02)" }}
            >
              <button
                onClick={() => setOpened(opened === idx ? null : idx)}
                className="w-full min-h-[60px] border-0 bg-transparent outline-none cursor-pointer flex items-center justify-between px-4 font-normal text-base text-[#1C1C1C] text-left"
                style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
              >
                {faq.question}
                <span className="ml-2 flex-shrink-0">
                  <PlusIconMobile open={opened === idx} />
                </span>
              </button>
              {opened === idx && (
                <div
                  className="font-normal text-sm text-[#364153] leading-[22px] bg-white rounded-b-lg mx-0 mb-3 px-4 text-left border-t-[0.66px] border-[#E5E7EB] pt-3"
                  style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (isTablet) {
    return (
      <section
        id="faqs"
        className="w-full min-h-auto bg-[#F3F3F3] px-6 py-10 flex flex-col items-center justify-start box-border"
      >
        <div
          className="w-full max-w-[500px] mx-auto font-medium text-4xl leading-[44px] tracking-[0px] text-[#1C1C1C] text-center"
          style={{ fontFamily: "Georgia", fontWeight: 500 }}
        >
          Frequently Asked Questions
        </div>
        <div
          className="w-full max-w-[350px] mx-auto my-4 mb-9 font-normal text-lg leading-6 text-[#6A7282] text-center"
          style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
        >
          Everything you need to know about the bundle.
        </div>
        <div className="w-full max-w-[700px] mx-auto flex flex-col gap-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="w-full h-auto min-h-[65px] bg-white rounded-[10px] border-[0.66px] border-[#E5E7EB] box-border flex flex-col justify-center relative"
              style={{ boxShadow: "0 2px 5px rgba(60,60,60,0.02)" }}
            >
              <button
                onClick={() => setOpened(opened === idx ? null : idx)}
                className="w-full min-h-[65px] border-0 bg-transparent outline-none cursor-pointer flex items-center justify-between px-5 font-normal text-lg text-[#1C1C1C] text-left"
                style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
              >
                {faq.question}
                <span className="ml-[10px] flex-shrink-0">
                  <PlusIcon open={opened === idx} />
                </span>
              </button>
              {opened === idx && (
                <div
                  className="font-normal text-base text-[#364153] leading-6 bg-white rounded-b-[10px] mx-0 mb-4 px-5 text-left border-t-[0.66px] border-[#E5E7EB] pt-[14px]"
                  style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="faqs"
      className="w-screen min-h-[715px] bg-[#F3F3F3] p-0 flex flex-col items-center justify-start pt-[50px]"
    >
      <div
        className="w-[660px] mx-auto font-medium text-[45px] leading-[60px] tracking-[0px] text-[#1C1C1C] text-center"
        style={{ fontFamily: "Georgia", fontWeight: 500 }}
      >
        Frequently Asked Questions
      </div>
      <div
        className="w-[420px] mx-auto my-5 mb-10 font-normal text-xl leading-6 text-[#6A7282] text-center"
        style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
      >
        Everything you need to know about the bundle.
      </div>
      <div className="w-[1198px] mx-auto flex flex-col mb-10 gap-[19px]">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="w-full bg-white rounded-[10px] border-[0.66px] border-[#E5E7EB] box-border flex flex-col justify-center relative"
            style={{
              height: opened === idx ? "auto" : "61px",
              boxShadow: "0 2px 5px rgba(60,60,60,0.02)",
            }}
          >
            <button
              onClick={() => setOpened(opened === idx ? null : idx)}
              className="w-full min-h-[61px] border-0 bg-transparent outline-none cursor-pointer flex items-center justify-between px-6 font-normal text-xl text-[#1C1C1C] text-left"
              style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
            >
              {faq.question}
              <span className="ml-3">
                <PlusIcon open={opened === idx} />
              </span>
            </button>
            {opened === idx && (
              <div
                className="font-normal text-lg text-[#364153] leading-[26px] bg-white rounded-b-[10px] mx-0 mb-[15px] px-6 text-left border-t-[0.66px] border-[#E5E7EB] pt-4"
                style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
              >
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

const FAQWithButtons = () => {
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

  return (
    <>
      <FAQButtons isMobile={isMobile} isTablet={isTablet} />
      <FAQSection isMobile={isMobile} isTablet={isTablet} />
    </>
  );
};

export default FAQWithButtons;
