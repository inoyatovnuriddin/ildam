import { PhoneIcon, HomeModernIcon } from '@heroicons/react/24/solid';
import Hero from './sections/Hero';
import QuickOrder from './sections/QuickOrder';
import Services from './sections/Services';
import BeforeAfter from './sections/BeforeAfter';
import Reviews from './sections/Reviews';
import Steps from './sections/Steps';
import About from './sections/About';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';
import Footer from './sections/Footer';

function App() {
  return (
      <div className="min-h-screen bg-slate-50 text-slate-800">
        {/* ===== HEADER ===== */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl shadow-sm border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">

            {/* Brand left */}
            <div className="flex items-center gap-3">
              <div
                  className="h-9 w-9 rounded-md bg-primaryBlue text-white flex items-center justify-center font-bold text-lg shadow-sm">
                I
              </div>
              <div className="leading-tight">
                <div className="font-semibold text-slate-900">ILDAM Gilam Yuvish</div>
                <div className="text-[10px] font-medium text-primaryBlue">Toshkent bo'ylab xizmat</div>
              </div>
            </div>
            <a
                href="tel:+998715007171"
                className="
    shine-cta
    inline-flex items-center justify-center gap-1.5
    rounded-full shadow-xl font-semibold
    text-white bg-primaryBlue

    px-4 py-2 text-xs  /* Mobile */
    sm:px-6 sm:py-3 sm:text-sm /* Tablets+ */
    md:px-7 md:py-3 md:text-base /* Desktop */

    transition-all duration-300
    whitespace-nowrap
  "
            >
              <PhoneIcon className="w-4 h-4 sm:w-5 sm:h-5"/>
              <span className="tracking-wide sm:inline">+998 71 500 71 71</span>
            </a>


          </div>
        </header>


        {/* ===== MAIN BODY ===== */}
        <main>
          <Hero/>
          <QuickOrder/>
          <Services/>
          <BeforeAfter/>
          <Reviews/>
          <Steps/>
          <About/>
          <FAQ/>
          <FinalCTA/>
        </main>

        <Footer/>
      </div>
  );
}

export default App;
