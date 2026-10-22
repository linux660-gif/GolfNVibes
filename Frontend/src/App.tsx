import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import LayoutFooter from "./layout/Footer";
import ObserverProvider from "./context/ObserverProvider";
import { Oval } from "react-loader-spinner";
import { ToastContainer } from "react-toastify";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./layout/Navbar";


const Home = lazy(() => import("./pages/Home"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));
const About = lazy(() => import("./pages/About"));
const Tournaments = lazy(() => import("./pages/Event&Tournaments"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Contact = lazy(() => import("./pages/Contacts"));
const Partners = lazy(() => import("./pages/Partner"));
const TheClub = lazy(() => import("./pages/TheClub"));
const PlanTrip = lazy(() => import("./pages/PlanTrip"));
const Booking = lazy(() => import("./pages/Booking"));

function PageLoadingFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <Oval
        height={80}
        width={80}
        color="#4fa94d"
        visible={true}
        ariaLabel="oval-loading"
        secondaryColor="#4fa94d"
        strokeWidth={2}
        strokeWidthSecondary={2}
      />
    </div>
  );
}

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <ObserverProvider>
      <ThemeProvider>
      <div className="relative flex min-h-screen flex-col overflow-hidden">
        <BrowserRouter>
          <ScrollManager />
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<PageLoadingFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/PlanMyTrip" element={<PlanTrip />} />
                <Route path="/Tournaments" element={<Tournaments />} />
                <Route path="/Club" element={<TheClub />} />
                <Route path="/Gallery" element={<Gallery />} />
                <Route path="/About" element={<About />} />
                <Route path="/ContactUs" element={<Contact />} />
                <Route path="/Partners" element={<Partners />} />
                <Route path="/Events/Book" element={<Booking />} />
                <Route path="*" element={<PageNotFound />} />
              </Routes>
            </Suspense>
          </main>
          <LayoutFooter />
        </BrowserRouter>
        <ToastContainer position="top-right" theme="colored" autoClose={3000} />
        <div className="fixed z-1000 bottom-20 right-0 ">
        </div>
      </div>
      </ThemeProvider>
    </ObserverProvider>
  );
}