import { useEffect, useState } from "react";
import { vendors as initialVendors } from "./WeddingData";

export const VENDOR_STORAGE_KEY = "eternalKnotVendors";

// Get vendors from localStorage
export const getStoredVendors = () => {
  try {
    const savedVendors = localStorage.getItem(VENDOR_STORAGE_KEY);

    if (savedVendors !== null) {
      return JSON.parse(savedVendors);
    }

    return initialVendors;
  } catch (error) {
    console.error("Error loading vendors:", error);
    return initialVendors;
  }
};

// Custom hook to access updated vendors
export const useVendors = () => {
  const [vendors, setVendors] = useState(getStoredVendors);

  useEffect(() => {
    const updateVendors = () => {
      setVendors(getStoredVendors());
    };

    window.addEventListener(
      "eternalKnotVendorsUpdated",
      updateVendors
    );

    window.addEventListener("storage", updateVendors);

    return () => {
      window.removeEventListener(
        "eternalKnotVendorsUpdated",
        updateVendors
      );

      window.removeEventListener("storage", updateVendors);
    };
  }, []);

  return vendors;
};