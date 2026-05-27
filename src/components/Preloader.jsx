"use client"

import { useEffect } from "react"

function Preloader() {
  useEffect(() => {
    const handleLoad = () => {
      const preLoader = document.getElementById("preLoader")
      if (preLoader) {
        preLoader.style.display = "none"
      }
    }

    // If DOM is already loaded, hide immediately
    if (document.readyState === "complete") {
      handleLoad()
    } else {
      // Otherwise, hide when load event fires
      window.addEventListener("load", handleLoad)
      return () => window.removeEventListener("load", handleLoad)
    }
  }, [])

  return (
    <div id="preLoader">
      <div className="loader"></div>
    </div>
  )
}

export default Preloader
