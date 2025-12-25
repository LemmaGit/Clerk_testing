import { ErrorBoundary } from "react-error-boundary";
import Fallback from "./components/ErrorBoundaries";
import { useState } from "react";
import UserProfile from "./components/UserProfile";

function App() {
  return (
    <ErrorBoundary
      FallbackComponent={Fallback}
      onReset={() => window.location.reload()}
      onError={(error, info) => {
        console.log(error, info);
      }}
    >
      <UserProfile />
      <Child />
    </ErrorBoundary>
  );
}

function Child() {
  const [error, setError] = useState(false);

  if (error) {
    throw new Error("Something went wrong");
  }
  return (
    <div>
      <button className="bg-red-500!" onClick={() => setError(true)}>
        Cause Error
      </button>
    </div>
  );
}

export default App;
