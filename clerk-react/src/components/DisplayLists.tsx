import { useEffect, useState } from "react";

function DisplayLists() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(false);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    };
    fetchData();
  }, []);
  return (
    <div>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <h2>Display Lists Component</h2>
        </div>
      )}
    </div>
  );
}

export default DisplayLists;
