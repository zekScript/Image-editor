export function fontFamily(canvas) {
  const fontFamily = document.getElementById("fontFamily");

  fontFamily.oninput = () => {
    const o = canvas.getActiveObject();
    if (o && (o.type === "textbox" || o.type === "i-text")) {
      o.set("fontFamily", fontFamily.value);
      canvas.requestRenderAll();
    }
  };


  const API_KEY = "AIzaSyA6f3-ZgDt5KTWjzvf8W5TSplr9EBMP-Ng"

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
    if (document.getElementById(id)) return;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.id = id;
    link.href =
      `https://fonts.googleapis.com/css2?family=${fontFamily.replace(/ /g, "+")}:wght@100;200;300;400;500;600;700;900&display=swap`;

    document.head.appendChild(link);
  }

  // Load the whole font list once on startup
  loadGoogleFontsList();

  // Apply font to active text object
  fontSelect.addEventListener("change", async () => {
    const font = fontSelect.value;
    const obj = canvas.getActiveObject();

    if (!obj || obj.type !== "textbox") return;

    loadGoogleFontDynamically(font);

    // Wait for the font to load before applying it
    try {
      await document.fonts.load(`16px "${font}"`);
    } catch (err) {
      console.warn("Font load timeout:", err);
    }

    // Force cache clear by accessing the internal cache
    if (fabric.charWidthsCache) {
      fabric.charWidthsCache = {};
    }

    // Set the font and force re-render
    obj.set("fontFamily", font);
    obj._clearTextCache();
    obj.setCoords();
    canvas.requestRenderAll();
  });





}