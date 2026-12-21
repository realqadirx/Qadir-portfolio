import { useEffect, useState } from "react";

const useInitialLoading = (delay = 450) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), delay);
    return () => window.clearTimeout(timeout);
  }, [delay]);

  return isLoading;
};

export default useInitialLoading;
