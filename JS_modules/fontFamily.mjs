export function fontFamily(canvas) {
  const fontFamily = document.getElementById("fontFamily");
  fontFamily.oninput = () => {
    const o = canvas.getActiveObject();
    if (o && (o.type === "textbox" || o.type === "i-text")) {
      o.set("fontFamily", fontFamily.value);
      canvas.requestRenderAll();
    }
  };
  const API_KEY = "AIzaSyA6f3-ZgDt5KTWjzvf8W5TSplr9EBMP-Ng";
  const fontSelect = document.getElementById("fontFamily");
  
  async function loadGoogleFontsList() {
    if (!fontSelect) return;
    try {
      const res = await fetch(
        `https://www.googleapis.com/webfonts/v1/webfonts?key=${API_KEY}&sort=alpha`
      );
      if (!res.ok) {
        console.error("Google API error:", res.status);
        return;
      }
      const data = await res.json();
      // Clear placeholder options
      fontSelect.innerHTML = "";
      // Insert all fonts alphabetically
      data.items.forEach(font => {
        const opt = document.createElement("option");
        opt.value = font.family;
        opt.textContent = font.family;
        fontSelect.appendChild(opt);
      });
    } catch (err) {
      console.error("Error loading fonts:", err);
    }
  }
  
  function loadGoogleFontDynamically(fontFamily) {
    const id = "font-" + fontFamily.replace(/\s+/g, "-");
    // prevent duplicates
    if (document.getElementById(id)) {
      return Promise.resolve(); // Font already loaded
    }
    
    return new Promise((resolve, reject) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.id = id;
      link.href =
        `https://fonts.googleapis.com/css2?family=${fontFamily.replace(/ /g, "+")}:wght@100;200;300;400;500;600;700;900&display=swap`;
      
      link.onload = () => resolve();
      link.onerror = () => reject(new Error(`Failed to load font: ${fontFamily}`));
      
      document.head.appendChild(link);
    });
  }
  
  // Load the whole font list once on startup
  loadGoogleFontsList();
  
  // Apply font to active text object
  fontSelect.addEventListener("change", async () => {
    const font = fontSelect.value;
    const obj = canvas.getActiveObject();
    if (!obj || (obj.type !== "textbox" && obj.type !== "i-text")) return;
    
    try {
      // Load the Google Font stylesheet
      await loadGoogleFontDynamically(font);
      
      // Wait for the font to be actually available
      await document.fonts.load(`16px "${font}"`);
      
      // Additional safety delay to ensure font is fully loaded
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Force cache clear
      if (fabric.charWidthsCache) {
        fabric.charWidthsCache = {};
      }
      
      // Clear any internal fabric.js caches
      if (obj._clearCache) {
        obj._clearCache();
      }
      
      // Set the font and force re-render
      obj.set("fontFamily", font);
      
      // Clear text-specific caches
      if (obj._clearTextCache) {
        obj._clearTextCache();
      }
      
      // Force recalculation of text dimensions
      obj.initDimensions();
      obj.setCoords();
      
      // Request render
      canvas.requestRenderAll();
      
    } catch (err) {
      console.error("Font load error:", err);
    }
  });
}