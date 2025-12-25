import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { lazy, Suspense, type JSX } from "react";
import { HashLoader } from "react-spinners";
const Home = lazy(() => import("./components/Home"));
const About = lazy(() => import("./components/About"));
const Heavy = lazy(() => import("./components/Heavy"));

const withSuspense = (
  Component: React.LazyExoticComponent<() => JSX.Element>
) => {
  return function SuspendedComponent() {
    return (
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-screen text-xl bg-white/40 rounded-xl">
            <HashLoader />
          </div>
        }
      >
        <Component />
      </Suspense>
    );
  };
};

const HomePage = withSuspense(Home);
const AboutPage = withSuspense(About);
const HeavyPage = withSuspense(Heavy);

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AppRoutes />
    </BrowserRouter>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/heavy" element={<HeavyPage />} />
    </Routes>
  );
}
