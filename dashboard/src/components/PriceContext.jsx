import { createContext, useEffect, useState } from "react";

export const PriceContext = createContext();

export function PriceProvider({ children }) {
  const [prices, setPrices] = useState({
    INFY: 1555.45,
    TCS: 3194.8,
    RELIANCE: 2112.4,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev => {
        const updated = { ...prev };
        Object.keys(updated).forEach(stock => {
          updated[stock] += (Math.random() - 0.5) * 2;
        });
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <PriceContext.Provider value={prices}>
      {children}
    </PriceContext.Provider>
  );
}
