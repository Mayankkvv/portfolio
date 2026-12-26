import { Suspense, lazy, useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Atmosphere from "./animations/Atmosphere";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Loader from "./components/Loader";
import "./App.css";
import useMotionPreference from "./hooks/useMotionPreference";
import { initAnalytics, trackPageView } from "./utils/analytics";

const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

function App() {
  const location = useLocation();
  const reduced = useMotionPreference();
  useEffect(() => { document.documentElement.dataset.motion = reduced ? "reduce" : "full"; }, [reduced]);
  const [loading, setLoading] = useState(!reduced && location.pathname === "/");

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion={reduced ? "always" : "never"}>
      <AnimatePresence>{loading && <Loader key="loader" onComplete={() => setLoading(false)} />}</AnimatePresence>

      <Atmosphere reduced={reduced} loading={loading} />
      <Navbar loading={loading} />
      <Suspense fallback={<div className="page-loading">Loading...</div>}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <motion.div
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                >
                  <Home loading={loading} />
                </motion.div>
              }
            />
            <Route
              path="/projects/:projectId"
              element={
                <motion.div
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                >
                  <ProjectDetails />
                </motion.div>
              }
            />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </MotionConfig>
  );
}

export default App;
