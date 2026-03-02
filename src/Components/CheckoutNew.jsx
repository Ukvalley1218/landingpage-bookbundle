import { ArrowLeft, Check, Shield, ShoppingCart, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import book from "../assets/grp.webp";

import book1 from "../assets/book1.webp";
import book2 from "../assets/book2.webp";
import book3 from "../assets/book3.png";
import book4 from "../assets/book4.webp";
import book5 from "../assets/book5.webp";
import book6 from "../assets/book6.png";
import book7 from "../assets/book7.webp";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Purchase types: 'combo' or 'bundle'
  1
  const params = new URLSearchParams(location.search);
  const initialType = params.get("type") === "bundle" ? "bundle" : "combo";
  const [purchaseType, setPurchaseType] = useState(initialType);

  const [showForm, setShowForm] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [loading, setLoading] = useState(false);

  // Currency / country detection
  const [currency, setCurrency] = useState("INR");
  const [symbol, setSymbol] = useState("₹");
  const [country, setCountry] = useState("India");

  const [countryCodes, setCountryCodes] = useState([]);
  const [selectedCountryCode, setSelectedCountryCode] = useState("+91");

  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);

  const [availableCoupons, setAvailableCoupons] = useState([]);
  const [selectedCoupon, setSelectedCoupon] = useState(null);

  // country states and city
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountryId, setSelectedCountryId] = useState("");
  const [selectedStateId, setSelectedStateId] = useState("");

  // ✅ NEW: Store product details from API
  const [productsData, setProductsData] = useState({});
  const [pricesLoaded, setPricesLoaded] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  // ✅ UPDATED: Book array with API codes
  const initialBooks = [
    {
      id: "b1",
      title: "FAMILY OFFICE REAL ESTATE SIMPLIFIED",
      img: book1,
      qty: 0,
      code: "fore", // API code
    },
    {
      id: "b2",
      title: "COMMERCIAL RENTAL CASHFLOW SIMPLIFIED",
      img: book2,
      qty: 0,
      code: "crcs", // API code
    },
    {
      id: "b3",
      title: "THE A TO Z OF DUBAI REAL ESTATE",
      img: book3,
      qty: 0,
      code: "atoz", // API code
    },
    {
      id: "b4",
      title: "MILLION-DOLLAR RENTAL PROFITS SIMPLIFIED",
      img: book4,
      qty: 0,
      code: "mdrps", // API code
    },
    {
      id: "b5",
      title: "DUBAI RENTAL WEALTH SIMPLIFIED",
      img: book5,
      qty: 0,
      code: "drws", // API code
    },
    {
      id: "b6",
      title: "THE 8-FIGURE RENTAL STRATEGY SIMPLIFIED",
      img: book6,
      qty: 0,
      code: "8frss", // API code
    },
    {
      id: "b7",
      title: "FDI & PROPERTY MARKET EVOLUTION",
      img: book7,
      qty: 0,
      code: "fpme", // API code
    },
  ];
  const [books, setBooks] = useState(initialBooks);

  // ✅ NEW: Fetch pricing for all books
  const fetchAllBookPrices = async (detectedCurrency) => {
    try {
      const promises = initialBooks.map(async (book) => {
        const res = await fetch(
        `https://drmamatajain.valleyhoster.com/api/price/${book.code}`
        );
        const data = await res.json();
        if (data.status && data.product) {
          return { code: book.code, product: data.product };
        }
        return null;
      });

      const results = await Promise.all(promises);
      const productsMap = {};

      results.forEach((result) => {
        if (result) {
          productsMap[result.code] = result.product;
        }
      });

      setProductsData(productsMap);
      setPricesLoaded(true);
    } catch (error) {
      console.error("Failed to fetch book prices:", error);
    }
  };

  // ✅ Helper: Get price for a book based on currency
  const getBookPrice = (bookCode, type = "hardcopy") => {
    const product = productsData[bookCode];
    if (!product) return 499; // fallback

    const currencyLower = currency.toLowerCase();
    const priceKey = `${type}_discount_${currencyLower}`;
    return Number(product[priceKey]) || 499;
  };

  const getBookActualPrice = (bookCode, type = "hardcopy") => {
    const product = productsData[bookCode];
    if (!product) return 899; // fallback

    const currencyLower = currency.toLowerCase();
    const priceKey = `${type}_${currencyLower}`;
    return Number(product[priceKey]) || 899;
  };

  const getBookLink = (bookCode) => {
    const product = productsData[bookCode];
    return product?.book_link1 || null;
  };

  // country detection
  useEffect(() => {
    const fetchLocationAndSetPricing = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();

        const ipCountryName = data.country_name?.trim() || "Other";
        let updatedCurrency = "INR";
        let updatedSymbol = "₹";

        if (
          ipCountryName === "United Arab Emirates" ||
          ipCountryName === "UAE" ||
          ipCountryName === "Dubai"
        ) {
          updatedCurrency = "AED";
          updatedSymbol = "د.إ";
        } else if (ipCountryName === "India") {
          updatedCurrency = "INR";
          updatedSymbol = "₹";
        } else {
          updatedCurrency = "USD";
          updatedSymbol = "$";
        }

        setCountry(ipCountryName);
        setCurrency(updatedCurrency);
        setSymbol(updatedSymbol);
        setFormData((prev) => ({ ...prev, country: ipCountryName }));

        // ✅ Fetch all book prices after currency is set
        await fetchAllBookPrices(updatedCurrency);
      } catch (error) {
        console.error("Location detection failed:", error);
        setCountry("Other");
        setCurrency("USD");
        setSymbol("$");
        await fetchAllBookPrices("USD");
      }
    };

    const fetchCountryCodes = async () => {
      try {
        const res = await fetch(
          "https://drmamatajain.valleyhoster.com/api/getCountryCode"
        );
        const data = await res.json();
        setCountryCodes(data);
      } catch (error) {
        console.error("Failed to load country codes", error);
      }
    };

    const fetchCoupons = async () => {
      try {
        const res = await fetch(
          "https://drmamatajain.valleyhoster.com/api/getCoupons"
        );
        const data = await res.json();
        if (data.status) {
          setAvailableCoupons(data.data);
        }
      } catch (error) {
        console.error("Error loading coupons", error);
      }
    };

    const fetchCountries = async () => {
      try {
        const res = await fetch(
          "https://drmamatajain.valleyhoster.com/api/locations?type=country"
        );
        const data = await res.json();
        if (data.status) {
          setCountries(data.data);

          const india = data.data.find((c) => c.name === "India");
          if (india) {
            setSelectedCountryId(india.id);
            loadStates(india.id);
          }
        }
      } catch (err) {
        console.error("Country load error", err);
      }
    };

    fetchCountries();
    fetchCoupons();
    fetchCountryCodes();
    fetchLocationAndSetPricing();
  }, []);

  // ✅ Calculate totals using dynamic prices
  const totalBundleQty = books.reduce((s, b) => s + (b.qty || 0), 0);
  const totalBundleAmount = books.reduce((s, b) => {
    if (b.qty > 0) {
      const price = getBookPrice(b.code, "hardcopy");
      return s + b.qty * price;
    }
    return s;
  }, 0);

  // ✅ Calculate combo price (sum of all book prices)
  const comboPrice = initialBooks.reduce((sum, book) => {
    return sum + getBookPrice(book.code, "hardcopy");
  }, 0);

  const comboActualPrice = initialBooks.reduce((sum, book) => {
    return sum + getBookActualPrice(book.code, "hardcopy");
  }, 0);

  // Helper: format numbers with commas
  const fmt = (num) => {
    if (typeof num !== "number") return num;
    return num.toLocaleString("en-IN");
  };

  // Form handlers
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // qty increase / decrease
  const increaseQty = (bookId) => {
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id !== bookId) return b;
        const newQty = Math.min(10, (b.qty || 0) + 1);
        return { ...b, qty: newQty };
      })
    );
  };

  const decreaseQty = (bookId) => {
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id !== bookId) return b;
        const newQty = Math.max(0, (b.qty || 0) - 1);
        return { ...b, qty: newQty };
      })
    );
  };

  const loadStates = async (countryId) => {
    try {
      const res = await fetch(
        `https://drmamatajain.valleyhoster.com/api/locations?type=state&country_id=${countryId}`
      );
      const data = await res.json();
      if (data.status) {
        setStates(data.data);
      }
    } catch (err) {
      console.error("State load error", err);
    }
  };

  const loadCities = async (stateId) => {
    try {
      const res = await fetch(
        `https://drmamatajain.valleyhoster.com/api/locations?type=city&state_id=${stateId}`
      );
      const data = await res.json();
      if (data.status) {
        setCities(data.data);
      }
    } catch (err) {
      console.error("City load error", err);
    }
  };

  // Payment handler
  const handleProceedPayment = async () => {
    const requiredFields = [
      "name",
      "phone",
      "email",
      "address",
      "city",
      "state",
      "pincode",
    ];
    for (const field of requiredFields) {
      if (!formData[field]?.trim()) {
        alert(`Please enter ${field}`);
        return;
      }
    }
    if (!formData.email.includes("@")) return alert("Enter a valid email");

    if (purchaseType === "bundle") {
      if (totalBundleQty < 3) {
        return alert(
          "Please select at least 3 books for the bundle (total quantity >= 3)."
        );
      }
    }

    setIsProcessing(true);

    try {
      let body = {
        name: formData.name,
        mobile: formData.phone,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        phone_code: selectedCountryCode,
        coupon_code: discountPercent > 0 ? selectedCoupon?.coupon_code : null,
        country,
        form_country: formData.country,
        reason: "book bundle",
        book_type: purchaseType === "bundle" ? "bundle" : "combo",
        quantity: 1,
        book_code:
          purchaseType === "bundle" ? "bundle_all_books" : "combo_pack",
        book_name:
          purchaseType === "bundle"
            ? "Selected Book Bundle"
            : "Combo Pack (All Books)",
        book_link:
          "https://drive.google.com/drive/folders/1DBla0u6dl3uXbX6KJ11UA5sUtc7fCjiB",
        currency,
      };

      if (purchaseType === "bundle") {
        // ✅ Build items array with correct structure
        const items = books
  .filter((b) => b.qty > 0)
  .map((b) => {
    const unitPrice = getBookPrice(b.code, "hardcopy");
    const product = productsData[b.code];

    return {
      book_type: "hardcopy",
      book_name: product?.name || b.title,
      book_code: b.code,
      quantity: b.qty,
      book_price: unitPrice.toFixed(2), // ✅ UNIT price only
      currency: currency,
      book_link: null,
    };
  });


        body.items = items;
        body.book_amount = totalBundleAmount.toFixed(2);
      } else {
        // ✅ Combo: build items for all books
        const items = initialBooks.map((b) => {
          const unitPrice = getBookPrice(b.code, "hardcopy");
          const product = productsData[b.code];
          
          return {
            book_type: "hardcopy",
            book_name: product?.name || b.title,
            book_code: b.code,
quantity:
  purchaseType === "bundle"
    ? totalBundleQty
    : initialBooks.length,
            book_price: unitPrice.toFixed(2),
            currency: currency,
            book_link: null,
          };
        });

        body.items = items;
        body.book_amount = comboPrice.toFixed(2);
      }

      const paymentRes = await fetch(
        "https://drmamatajain.valleyhoster.com/api/createPayment_bundle",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      );

      const data = await paymentRes.json();
      console.log("📦 Payment API Response:", data);

      if (!data.success) {
        alert("Payment initiation failed!");
        setIsProcessing(false);
        return;
      }

      if (data.gateway === "razorpay") {
        const amountToUse = data.amount;
        const options = {
          key: data.key,
          amount: amountToUse,
          currency: data.currency,
          name:
            purchaseType === "bundle" ? "Selected Book Bundle" : "Combo Pack",
          description: "Book Purchase",
          order_id: data.order_id,
          handler: async function (response) {
            setLoading(true);
            try {
              const verifyRes = await fetch(
                "https://drmamatajain.valleyhoster.com/api/verifyPayment_bundle",
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature,
                    gateway: "razorpay",
                    book_code: body.book_code,
                  }),
                }
              );

              const verifyData = await verifyRes.json();
              if (verifyData.success) {
                navigate("/books/bookbundle/success?gateway=razorpay");
              } else {
                alert("⚠️ Payment verification failed!");
              }
            } catch (err) {
              console.error("Verification error:", err);
              alert("Payment captured but verification failed.");
            } finally {
              setLoading(false);
            }
          },
          prefill: {
            name: data.name,
            email: data.email,
            contact: data.mobile,
          },
          theme: { color: "#7B4BB6" },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } else if (data.gateway === "stripe") {
        const stripe = window.Stripe(data.key);
        const result = await stripe.redirectToCheckout({
          sessionId: data.session_id,
        });
        if (result.error)
          alert("Stripe Payment Failed: " + result.error.message);
      }
    } catch (err) {
      console.error("❌ Payment Error:", err);
      alert("Something went wrong during payment.");
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    if (!window.Razorpay) {
      const razorpayScript = document.createElement("script");
      razorpayScript.src = "https://checkout.razorpay.com/v1/checkout.js";
      document.body.appendChild(razorpayScript);
    }

    if (!window.Stripe) {
      const stripeScript = document.createElement("script");
      stripeScript.src = "https://js.stripe.com/v3/";
      document.body.appendChild(stripeScript);
    }
  }, []);

  // Show loading until prices are fetched
  if (!pricesLoaded) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-300 border-t-gray-900 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  // UI
  return (
    <div className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-10">
      <div className="relative w-full">
        <button
          onClick={() => navigate(-1)}
          className="absolute top-0 cursor-pointer left-0 lg:left-44 flex items-center gap-2 
                     bg-gray-600 hover:bg-white text-white hover:text-black
                     px-4 py-2 rounded-full shadow-sm transition"
        >
          <ArrowLeft size={18} />
          <span className="hidden sm:block">Back</span>
        </button>
      </div>
      <div className="max-w-6xl mx-auto bg-white rounded-xl sm:rounded-3xl shadow-xl overflow-hidden mb-12 lg:mb-0 mt-12 lg:mt-16">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">Checkout</h1>
            <p className="text-xs sm:text-sm text-gray-600">
              Choose how you'd like to purchase — Combo or Book Bundle.
            </p>
          </div>

          <div className="flex gap-2 overflow-auto">
            <button
              onClick={() => setPurchaseType("combo")}
              className={`px-3 py-2 rounded-full cursor-pointer whitespace-nowrap font-semibold text-sm ${
                purchaseType === "combo"
                  ? "bg-[#1F2023] text-white"
                  : "bg-white border"
              }`}
            >
              Combo
            </button>

            <button
              onClick={() => setPurchaseType("bundle")}
              className={`px-3 py-2 rounded-full cursor-pointer whitespace-nowrap font-semibold text-sm ${
                purchaseType === "bundle"
                  ? "bg-[#1F2023] text-white"
                  : "bg-white border"
              }`}
            >
              Book Bundle
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3">
          {/* LEFT */}
          <div className="lg:col-span-2 bg-[#1F2023] p-5 sm:p-10 flex flex-col justify-center text-white">
            <h3 className="text-2xl sm:text-3xl font-bold mb-3">
              {purchaseType === "bundle"
                ? "Select Books — Build Your Bundle"
                : "Master The Real Estate Game — Combo Pack"}
            </h3>

            <p className="text-xs sm:text-sm mb-6 max-w-md">
              {purchaseType === "bundle"
                ? `Choose any books from the list below. Prices vary per book. Minimum 3 books required.`
                : `Combo pack includes all books — best value at ${symbol}${fmt(comboPrice)}.`}
            </p>

            <div className="flex gap-4 text-xs sm:text-sm mb-6">
              <span className="flex items-center gap-2">
                <Shield size={14} /> Secure Payment
              </span>
              <span className="flex items-center gap-2">
                <Check size={14} /> Instant Access
              </span>
            </div>

            {/* Bundle UI */}
            {purchaseType === "bundle" && (
              <div className="bg-white/10 border border-white/10 p-4 sm:p-6 rounded-2xl shadow-inner">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                  {books.map((b) => {
                    const price = getBookPrice(b.code, "hardcopy");
                    const actualPrice = getBookActualPrice(b.code, "hardcopy");

                    return (
                      <div
                        key={b.id}
                        className="bg-white text-gray-900 rounded-xl p-3 flex flex-col items-center"
                      >
                        <img
                          src={b.img}
                          alt={b.title}
                          className="w-20 h-28 object-contain mb-2"
                        />
                        <p className="text-xs sm:text-sm font-semibold text-center line-clamp-2">
                          {b.title}
                        </p>

                        <p className="text-xs text-green-600 font-semibold mt-1">
                          <span className="line-through text-gray-400 text-sm block">
                            {symbol}
                            {fmt(actualPrice)}
                          </span>
                          <span className="text-green-600 font-bold text-lg">
                            {symbol}
                            {fmt(price)}
                          </span>
                        </p>

                        <div className="mt-2 flex items-center gap-2">
                          {b.qty > 1 ? (
                            <button
                              onClick={() => decreaseQty(b.id)}
                              className="px-2 cursor-pointer py-1 border rounded-md"
                              aria-label={`Decrease ${b.title}`}
                            >
                              -
                            </button>
                          ) : (
                            <div className="px-2 py-1 border rounded-md opacity-30 cursor-not-allowed">
                              -
                            </div>
                          )}

                          <div className="px-3 text-sm">{b.qty}</div>

                          {b.qty < 10 ? (
                            <button
                              onClick={() => increaseQty(b.id)}
                              className="px-2 cursor-pointer py-1 border rounded-md"
                              aria-label={`Increase ${b.title}`}
                            >
                              +
                            </button>
                          ) : (
                            <div className="px-2 py-1 border rounded-md opacity-30 cursor-not-allowed">
                              +
                            </div>
                          )}
                        </div>
                        <p className="text-[10px] text-gray-500 mt-1">
                          Max 10 per book
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 bg-white/10 border border-white/20 rounded-xl p-4 text-sm text-white">
                  <div className="flex justify-between border-b border-white/20 pb-2 mb-2">
                    <span>Selected Books</span>
                    <span>{totalBundleQty}</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Total Price</span>
                    <span>
                      {symbol}
                      {fmt(totalBundleAmount)}
                    </span>
                  </div>
                  <p className="text-xs text-white/80 mt-2">
                    (Minimum 3 books required to proceed.)
                  </p>
                </div>
              </div>
            )}

            {/* Combo preview */}
            {purchaseType === "combo" && (
              <div className="mt-6 bg-white/20 border border-white/20 p-5 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="bg-white text-gray-800 rounded-xl shadow-md border p-3 flex items-center justify-center w-28">
                    <img src={book} alt="combo" className="w-full" />
                  </div>

                  <div className="flex-1">
                    <div className="text-sm font-semibold">Combo Pack</div>
                    <div className="text-xs mt-1">
                      All curated books — best value
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm text-green-600 font-semibold">
                      <span className="line-through text-gray-400 text-xs block">
                        {symbol}
                        {fmt(comboActualPrice)}
                      </span>
                      <span className="text-green-600 font-bold text-sm">
                        {symbol}
                        {fmt(comboPrice)}
                      </span>
                    </div>
                    <div className="text-xs text-white/80">Fixed price</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT — Order Summary */}
          <div className="p-6 sm:p-10 flex flex-col justify-between bg-gradient-to-b from-gray-50 to-white">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100 space-y-4">
                {purchaseType === "bundle" ? (
                  <>
                    <div className="flex justify-between text-gray-700 text-lg">
                      <span>Books Selected</span>
                      <span className="font-semibold">{totalBundleQty}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                      <span className="text-xl font-semibold text-gray-900">
                        Total
                      </span>
                      <span className="text-2xl font-bold text-black">
                        {symbol}
                        {fmt(totalBundleAmount)}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between text-gray-700 text-lg">
                      <span>Combo Price</span>
                      <span className="font-semibold">
                        <span className="line-through text-gray-400 text-xs block">
                          {symbol}
                          {fmt(comboActualPrice)}
                        </span>
                        <span className="text-green-600 font-bold text-sm">
                          {symbol}
                          {fmt(comboPrice)}
                        </span>
                      </span>
                    </div>
                    <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                      <span className="text-xl font-semibold text-gray-900">
                        Total
                      </span>
                      <span className="text-2xl font-bold text-black">
                        {symbol}
                        {fmt(comboPrice)}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Bundle breakdown */}
              {purchaseType === "bundle" && totalBundleQty > 0 && (
                <div className="mt-6 bg-blue-50 border border-blue-200 p-5 rounded-2xl shadow-sm">
                  <h4 className="text-lg font-semibold text-blue-900 mb-3 flex items-center gap-2">
                    📦 Bundle Items
                  </h4>
                  <div className="space-y-2">
                    {books
                      .filter((b) => b.qty > 0)
                      .map((b) => {
                        const price = getBookPrice(b.code, "hardcopy");
                        const actualPrice = getBookActualPrice(
                          b.code,
                          "hardcopy"
                        );

                        return (
                          <div
                            key={b.id}
                            className="flex justify-between items-center"
                          >
                            <div className="flex items-center gap-3">
                              <img
                                src={b.img}
                                alt={b.title}
                                className="w-10 h-14 object-contain"
                              />
                              <div>
                                <div className="font-semibold text-gray-700 text-sm">
                                  {b.title}
                                </div>
                                <div className="text-xs text-gray-600">
                                  Qty: {b.qty}
                                </div>
                              </div>
                            </div>
                            <div className="font-semibold text-sm">
                              <span className="line-through text-gray-400 text-xs block">
                                {symbol}
                                {fmt(b.qty * actualPrice)}
                              </span>
                              <span className="text-green-600 font-bold">
                                {symbol}
                                {fmt(b.qty * price)}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}
            </div>

            {/* Pay Button */}
            <div className="mt-6">
              <button
                onClick={() => {
                  if (purchaseType === "bundle" && totalBundleQty < 3) return;
                  setShowForm(true);
                }}
                disabled={purchaseType === "bundle" && totalBundleQty < 3}
                className={`w-full py-3 sm:py-4 font-bold rounded-full text-lg flex items-center justify-center gap-2 shadow-lg transition-all duration-200
                ${
                  purchaseType === "bundle" && totalBundleQty < 3
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-[#1F2023] cursor-pointer text-white hover:shadow-xl"
                }`}
              >
                <ShoppingCart size={20} />
                Pay Now –{" "}
                <span className="ml-1">
                  {symbol}
                  {purchaseType === "bundle"
                    ? fmt(totalBundleAmount)
                    : fmt(comboPrice)}
                </span>
              </button>
              <p className="text-xs text-gray-500 mt-2 text-center">
                {purchaseType === "bundle"
                  ? " Minimum 3 books required for bundle. Max 10 qty per book."
                  : ""}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Contact Button */}
      <a
        href="mailto:mamata@DrMamataJain.com"
        className="
          fixed 
          bottom-5 
          right-5 
          z-50 
          bg-[#5B3EA8] 
          text-white 
          px-3 
          py-3 
          rounded-full 
          shadow-lg 
          flex 
          items-center 
          gap-2 
          hover:bg-[#472f85] 
          transition-all 
          text-sm 
          sm:text-sm
        "
        target="blank"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8" />
          <path d="M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        Contact Support
      </a>

      {/* Form Popup */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white w-full max-w-md md:max-w-lg shadow-2xl p-6 sm:p-8 relative animate-fade-in-up overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-500 cursor-pointer hover:text-gray-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Enter Your Details
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Full Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter Full Name"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck="false"
                  value={formData.name}
                  onInput={(e) => {
                    const value = e.target.value;
                    if (/^[A-Za-z ]*$/.test(value)) {
                      setFormData((prev) => ({ ...prev, name: value }));
                    }
                  }}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-base text-black placeholder:text-gray-400 focus:ring-2 focus:ring-teal-600 outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Contact Number<span className="text-red-500">*</span>
                </label>

                <div className="flex gap-2 items-center">
                  <div className="relative w-16 xs:w-20 sm:w-20 lg:w-20">
                    <div className="border border-gray-300 rounded-xl px-2 py-2 bg-white text-black flex items-center justify-between">
                      {selectedCountryCode || "+91"}
                      <svg
                        className="h-4 w-4 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>

                    <select
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      value={selectedCountryCode}
                      onChange={(e) => setSelectedCountryCode(e.target.value)}
                    >
                      {countryCodes.map((code) => (
                        <option key={code.id} value={`+${code.phonecode}`}>
                          {code.nicename} (+{code.phonecode})
                        </option>
                      ))}
                    </select>
                  </div>

                  <input
                    type="text"
                    name="phone"
                    placeholder="Enter Contact Number"
                    autoComplete="new-phone"
                    autoCorrect="off"
                    spellCheck="false"
                    value={formData.phone}
                    onInput={(e) => {
                      if (/^\d*$/.test(e.target.value)) {
                        setFormData({ ...formData, phone: e.target.value });
                      }
                    }}
                    minLength={7}
                    maxLength={15}
                    className="flex-1 min-w-0 flex-shrink border border-gray-300 rounded-xl px-2 py-2 
               text-black bg-white focus:ring-2 focus:ring-teal-500 
               focus:border-teal-500 transition-all outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email ID<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email ID"
                  autoComplete="new-email"
                  autoCorrect="off"
                  spellCheck="false"
                  value={formData.email}
                  onInput={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-base text-black placeholder:text-gray-400 focus:ring-2 focus:ring-teal-600 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Address<span className="text-red-500">*</span>
                  </label>

                  <textarea
                    name="address"
                    placeholder="Enter Full Address (House No, Street, Area, Landmark)"
                    autoComplete="new-address"
                    autoCorrect="off"
                    spellCheck="false"
                    value={formData.address}
                    onInput={(e) => {
                      if (/^[a-zA-Z0-9\s,.-/]*$/.test(e.target.value)) {
                        setFormData({ ...formData, address: e.target.value });
                      }
                    }}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-base text-black focus:ring-2 focus:ring-teal-600 outline-none min-h-[90px] resize-none"
                    maxLength={250}
                    required
                  ></textarea>

                  <p
                    className={`text-right text-sm mt-1 ${
                      formData.address.length >= 250
                        ? "text-red-500"
                        : "text-gray-500"
                    }`}
                  >
                    {formData.address.length}/250
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country<span className="text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <select
                      name="country"
                      autoComplete="off"
                      value={selectedCountryId}
                      onChange={(e) => {
                        const id = e.target.value;
                        setSelectedCountryId(id);
                        setFormData({
                          ...formData,
                          country: e.target.selectedOptions[0].text,
                        });

                        setStates([]);
                        setCities([]);
                        setSelectedStateId("");

                        loadStates(id);
                      }}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 text-base text-black 
                 focus:ring-2 focus:ring-teal-600 outline-none bg-white appearance-none"
                    >
                      <option value="">Select Country</option>
                      {countries.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>

                    <svg
                      className="w-5 h-5 text-gray-600 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State<span className="text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <select
                      name="state"
                      autoComplete="off"
                      value={selectedStateId}
                      onChange={(e) => {
                        const id = e.target.value;
                        setSelectedStateId(id);
                        setFormData({
                          ...formData,
                          state: e.target.selectedOptions[0].text,
                        });

                        setCities([]);
                        loadCities(id);
                      }}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 text-base text-black 
                 focus:ring-2 focus:ring-teal-600 outline-none bg-white appearance-none"
                    >
                      <option value="">Select State</option>
                      {states.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>

                    <svg
                      className="w-5 h-5 text-gray-600 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City<span className="text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <select
                      name="city"
                      autoComplete="off"
                      value={formData.city_id}
                      onChange={(e) => {
                        const id = e.target.value;
                        const name = e.target.selectedOptions[0].text;
                        setFormData({ ...formData, city_id: id, city: name });
                      }}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 text-base text-black 
                 focus:ring-2 focus:ring-teal-600 outline-none bg-white appearance-none"
                      required
                    >
                      <option value="">Select City</option>
                      {cities.map((city) => (
                        <option key={city.id} value={city.id}>
                          {city.name}
                        </option>
                      ))}
                    </select>

                    <svg
                      className="w-5 h-5 text-gray-600 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Postal Code<span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    placeholder="Enter Postal Code"
                    autoComplete="new-pincode"
                    autoCorrect="off"
                    spellCheck="false"
                    value={formData.pincode}
                    onInput={(e) => {
                      if (/^[0-9]*$/.test(e.target.value)) {
                        setFormData({ ...formData, pincode: e.target.value });
                      }
                    }}
                    maxLength={10}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-base text-black placeholder:text-gray-400 focus:ring-2 focus:ring-teal-600 outline-none"
                    required
                  />
                </div>
              </div>

              <button
                onClick={handleProceedPayment}
                disabled={isProcessing}
                className="cursor-pointer w-full bg-[#1F2023] text-white font-bold text-lg py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 disabled:opacity-50"
              >
                {isProcessing ? "Processing..." : "Proceed to Payment"}
              </button>
            </div>
          </div>
        </div>
      )}

      {loading && (
        <div className="fixed inset-0 bg-black/50 flex flex-col items-center justify-center z-50">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-white text-lg font-medium">
            Processing your payment...
          </p>
        </div>
      )}
    </div>
  );
}