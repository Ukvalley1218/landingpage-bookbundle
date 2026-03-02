import React from 'react'
import First from './Components/HeroSection'
import Second from './Components/BrandsWorkedWith'
import Third from './Components/AuthorBioSection'
import Four from './Components/SectionWhyTrust'
import Five from './Components/ExploreBooksSection'
import Six from './Components/BundleSection'
import Seven from './Components/WhoWillBenefitSection'
import Eight from './Components/TestimonialSection'
import Nine from './Components/FAQWithButtons'
import Ten from './Components/Footer'
import ImageGallerySection from './Components/Imagegalleysection'
import { Route, Routes } from 'react-router-dom'
import CheckoutPage from './Components/Checkout'
import SuccessPage from './Components/SuccessPage'
import PrivacyPolicy from './Components/PrivacyPolicy'
import TermsAndConditions from './Components/TermsAndConditions'
import ReturnPolicy from './Components/ReturnPolicy'
import ShippingPolicy from './Components/ShippingPolicy'
import PaymentPolicy from './Components/PaymentPolicy'
import CookiePolicy from './Components/CookiePolicy'
// import RecentPurchasePopup from './Components/RecentPurchasePopup'
// import CenterOffPopup from './Components/CenterOffPopup'
const App = () => {
  return (
    <Routes>
        {/* Home Page Route */}
        <Route
          path="/books/bookbundle/"
          element={
    <div>
{/* <RecentPurchasePopup /> */}
      
    <First></First>
    <Second></Second>
    <Third></Third>
    <Four></Four>
    <ImageGallerySection></ImageGallerySection>
    <Five></Five>
    <Six></Six>
    <Seven></Seven>
    <Eight></Eight>
    <Nine></Nine>
    <Ten></Ten>


    </div>
     }
        />


    <Route path='/books/bookbundle/checkout' element={<CheckoutPage/>}/>
    <Route path='/books/bookbundle/success' element={<SuccessPage/>}/>
    <Route path='/books/bookbundle/privacy-policy' element={<PrivacyPolicy/>}/>
    <Route path='/books/bookbundle/terms' element={<TermsAndConditions/>}/>
    <Route path='/books/bookbundle/return-policy' element={<ReturnPolicy/>}/>
    <Route path='/books/bookbundle/shipping-policy' element={<ShippingPolicy/>}/>
    <Route path='/books/bookbundle/payment-policy' element={<PaymentPolicy/>}/>
    <Route path='/books/bookbundle/cookie-policy' element={<CookiePolicy/>}/>
    
       
      </Routes>
  )
}

export default App
