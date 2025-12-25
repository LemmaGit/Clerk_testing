import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const [currentPath, setCurrentPath] = useState<string>(location.pathname);
  const navigate = useNavigate();

  const go = (path: string) => {
    setCurrentPath(path);
    navigate(path);
  };

  return (
    <nav className="flex gap-4 p-4 justify-center items-center">
      <ButtonLink go={go} path="/" activePath={currentPath}>
        Home
      </ButtonLink>
      <ButtonLink go={go} path="/about" activePath={currentPath}>
        About
      </ButtonLink>
      <ButtonLink go={go} path="/heavy" activePath={currentPath}>
        Heavy
      </ButtonLink>
    </nav>
  );
}

function ButtonLink({
  go,
  activePath,
  path,
  children,
}: {
  go: (path: string) => void;
  activePath: string;
  path: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() => go(path)}
      className={`px-12! py-3! rounded-2xl! ${
        activePath == path
          ? "bg-green-600! text-white"
          : "bg-blue-600! text-gray-300 hover:bg-gray-700"
      }`}
    >
      {children}
    </button>
  );
}
