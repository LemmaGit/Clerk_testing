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
          <div className="flex items-center justify-center mt-20 text-xl bg-white/40 rounded-xl">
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
  return <AppWithRoutes />;
  // return (
  //   <div className="flex flex-col gap-2 max-w-1/2 mx-auto">
  //     <Button size="s">small</Button>
  //     <Button>medium</Button>
  //     <Button size="l">large</Button>
  //     <Button href="/" As="a">
  //       Link
  //     </Button>
  //   </div>
  // );
}

function Button({ As = "button", size = "m", ...otherProps }) {
  return (
    <As
      {...otherProps}
      className={`
    px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-center
    `}
    />
  );
}

function AppWithRoutes() {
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
