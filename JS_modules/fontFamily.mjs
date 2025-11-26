export function fontFamily(canvas) {
  const API_KEY = "AIzaSyA6f3-ZgDt5KTWjzvf8W5TSplr9EBMP-Ng";
  const fontSelect = document.getElementById("fontFamily");
  
  // System fonts to use as fallback
  const systemFonts = [
    "Arial",
    "Impact",
    "Times New Roman",
    "Comic Sans MS",
    "Courier New",
    "Georgia",
    "Verdana",
    "Trebuchet MS",
    "Palatino",
    "Garamond"
  ];
  
  async function loadGoogleFontsList() {
    if (!fontSelect) return;
    try {
      console.log("Fetching Google Fonts...");
      const res = await fetch(
        `https://www.googleapis.com/webfonts/v1/webfonts?key=${API_KEY}&sort=alpha`
      );
      if (!res.ok) {
        console.error("Google API error:", res.status);
        console.log("Using system fonts as fallback");
        populateFonts(systemFonts);
        return;
      }
      const data = await res.json();
      console.log("Google Fonts loaded:", data.items.length, "fonts");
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
      console.log("Using system fonts as fallback");
      populateFonts(systemFonts);
    }
  }

  function populateFonts(fonts) {
    fontSelect.innerHTML = "";
    fonts.forEach(fontName => {
      const opt = document.createElement("option");
      opt.value = fontName;
      opt.textContent = fontName;
      fontSelect.appendChild(opt);
    });
  }
  
  function loadGoogleFontDynamically(fontFamily) {
    // Skip system fonts - they don't need loading
    if (systemFonts.includes(fontFamily)) {
      console.log("Using system font:", fontFamily);
      return;
    }

    const id = "font-" + fontFamily.replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-]/g, "");

    if (document.getElementById(id)) {
      console.log("Font already loaded:", fontFamily);
      return;
    }

    console.log("Loading Google Font:", fontFamily);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.id = id;
    
    // Use proper URL encoding for font names with special characters
    const encodedFont = fontFamily.replace(/ /g, "+");
    link.href = `https://fonts.googleapis.com/css2?family=${encodedFont}&display=swap`;

    // Add error and load listeners
    link.onerror = () => {
      console.error("Failed to load font:", fontFamily, "from URL:", link.href);
    };
    
    link.onload = () => {
      console.log("Font stylesheet loaded successfully:", fontFamily);
    };

    document.head.appendChild(link);
    console.log("Font link added for:", fontFamily, "URL:", link.href);
  }

  async function applyFont() {
    const font = fontSelect.value;
    console.log("applyFont called with:", font);
    
    const obj = canvas.getActiveObject();

    if (!obj) {
      console.warn("No active object");
      return;
    }

    if (obj.type !== "textbox" && obj.type !== "i-text") {
      console.warn("Selected object is not text:", obj.type);
      return;
    }

    console.log("Current font before change:", obj.fontFamily);
    loadGoogleFontDynamically(font);

    // Wait longer for external fonts to load
    await new Promise(resolve => setTimeout(resolve, 500));

    // Wait for font to load using document.fonts
    try {
      await document.fonts.load(`40px "${font}"`);
      console.log("Font loaded successfully with document.fonts.load()");
    } catch (err) {
      console.warn("Font load warning:", err);
    }

    // Additional wait to ensure font is ready
    await new Promise(resolve => setTimeout(resolve, 300));

    // Clear all caches completely
    fabric.charWidthsCache = {};
    
    // Force cache clear on the object
    obj._clearCache();
    
    // Store the current text
    const text = obj.text;
    
    // Temporarily change to a system font and back - this forces re-render
    const oldFont = obj.fontFamily;
    obj.set({ fontFamily: "Arial" });
    
    // Now set to the desired font
    obj.set({ fontFamily: font });
    
    console.log("Font set using .set() to:", font);
    console.log("obj.fontFamily after set:", obj.fontFamily);
    
    // Force Fabric to recalculate text dimensions
    obj.initDimensions();
    obj.setCoords();
    
    // Trigger a full re-render by marking object as dirty
    obj.dirty = true;
    
    canvas.requestRenderAll();
  }

  loadGoogleFontsList();

  // Store all fonts for searching
  let allFonts = [];

  // Update allFonts when fonts are loaded
  const originalPopulateFonts = populateFonts;
  const originalLoadGoogleFontsList = loadGoogleFontsList;

  // Override loadGoogleFontsList to store fonts
  loadGoogleFontsList = async function() {
    if (!fontSelect) return;
    try {
      console.log("Fetching Google Fonts...");
      const res = await fetch(
        `https://www.googleapis.com/webfonts/v1/webfonts?key=${API_KEY}&sort=alpha`
      );
      if (!res.ok) {
        console.error("Google API error:", res.status);
        console.log("Using system fonts as fallback");
        allFonts = systemFonts;
        populateFonts(systemFonts);
        return;
      }
      const data = await res.json();
      allFonts = data.items.map(f => f.family);
      console.log("Google Fonts loaded:", data.items.length, "fonts");
      fontSelect.innerHTML = "";
      data.items.forEach(font => {
        const opt = document.createElement("option");
        opt.value = font.family;
        opt.textContent = font.family;
        fontSelect.appendChild(opt);
      });
    } catch (err) {
      console.error("Error loading fonts:", err);
      allFonts = systemFonts;
      populateFonts(systemFonts);
    }
  };

  // Search functionality
  const fontSearch = document.getElementById("fontSearch");
  if (fontSearch) {
    fontSearch.addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase();
      
      // Clear and repopulate select with filtered fonts
      fontSelect.innerHTML = "";
      
      const filtered = allFonts.length > 0 ? allFonts : systemFonts;
      const matches = filtered.filter(font => 
        font.toLowerCase().includes(searchTerm)
      );
      
      matches.forEach(fontName => {
        const opt = document.createElement("option");
        opt.value = fontName;
        opt.textContent = fontName;
        fontSelect.appendChild(opt);
      });
      
      console.log("Search results:", matches.length, "fonts match");
    });
  }

  loadGoogleFontsList();

  // Handle font selection - use both input and change
  const handleFontSelection = async () => {
    const font = fontSelect.value;
    if (font) {
      console.log("Font selection detected:", font);
      await applyFont();
    }
  };

  fontSelect.addEventListener("input", handleFontSelection);
  fontSelect.addEventListener("change", handleFontSelection);

  // Also update dropdown when text is selected
  canvas.on("selection:created", () => {
    const obj = canvas.getActiveObject();
    if (obj && (obj.type === "textbox" || obj.type === "i-text")) {
      console.log("Text selected, current font:", obj.fontFamily);
      const currentFont = obj.fontFamily || "Arial";
      fontSelect.value = currentFont;
    }
  });

  canvas.on("selection:updated", () => {
    const obj = canvas.getActiveObject();
    if (obj && (obj.type === "textbox" || obj.type === "i-text")) {
      console.log("Text updated, current font:", obj.fontFamily);
      const currentFont = obj.fontFamily || "Arial";
      fontSelect.value = currentFont;
    }
  });

}
