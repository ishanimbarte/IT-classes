import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import HomePage from "./components/Home";
import AboutPage from "./pages/AboutPage";
import CoursesSection from "./pages/CoursesSection";
import WhyChooseUs from "./pages/WhyChooseUs";
import CallToAction from "./pages/CallToAction";
import Testimonials from "./pages/Testimonials";
import ITCourses from "./pages/ITCourses";
import CourseDetails from "./pages/CourseDetails";
import Careers from "./pages/Careers";
import Exams from "./pages/Exams";
import ApplyNow from "./pages/ApplyNow";
import OnlineCourses from "./pages/OnlineCourses";
import CoursePage from "./pages/CoursePage";
import OfflineCourses from "./pages/OfflineCourses";
import OfflineCoursePage from "./pages/OfflineCoursePage";
import Gallery from "./pages/Gallery";
import Auth from "./pages/Auth";
import ContactUs from "./pages/ContactUs";
import Footer from "./components/Footer";

function Home() {
  return (
    <>
      <HomePage />
      <AboutPage />
      <CoursesSection />
      <WhyChooseUs />
      <Testimonials />
      <CallToAction />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/it-courses" element={<ITCourses />} />
        <Route path="/it-courses/:courseId" element={<CourseDetails />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/exams" element={<Exams />} />
        <Route path="/apply-now" element={<ApplyNow />} />
        <Route path="/online-courses" element={<OnlineCourses />} />
        <Route path="/courses/:courseId" element={<CoursePage />} />
        <Route path="/offline-courses" element={<OfflineCourses />} />
        <Route path="/offline-courses/:courseId" element={<OfflineCoursePage />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/contact" element={<ContactUs />} />
    
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
