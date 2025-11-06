import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // ✅ Debug message — confirms ScrollToTop is running
    console.log("Scrolled to top on:", pathname);

    // Disable browser’s automatic scroll restoration
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Scroll to the top after DOM updates
    requestAnimationFrame(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant", // Change to "smooth" if you want animation
      });
    });
  }, [pathname]);

  return null;
}
