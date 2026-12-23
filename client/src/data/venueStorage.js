import { useEffect, useState } from "react";
import { venues as initialVenues } from "./WeddingData";

export const VENUE_STORAGE_KEY = "eternalKnotVenues";

// Get venues from localStorage
export const getStoredVenues = () => {
  try {
    const savedVenues = localStorage.getItem(VENUE_STORAGE_KEY);

    if (savedVenues !== null) {
      return JSON.parse(savedVenues);
    }

    return initialVenues;
  } catch (error) {
    console.error("Error loading venues:", error);
    return initialVenues;
  }
};

// Custom hook to access updated venues
export const useVenues = () => {
  const [venues, setVenues] = useState(getStoredVenues);

  useEffect(() => {
    const updateVenues = () => {
      setVenues(getStoredVenues());
    };

    window.addEventListener(
      "eternalKnotVenuesUpdated",
      updateVenues
    );

    window.addEventListener("storage", updateVenues);

    return () => {
      window.removeEventListener(
        "eternalKnotVenuesUpdated",
        updateVenues
      );

      window.removeEventListener("storage", updateVenues);
    };
  }, []);

  return venues;
};