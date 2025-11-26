export function TextAndShapes(canvas) {
  const btnAddText = document.getElementById("btnAddText");
  const btnAddShape = document.getElementById("btnAddShape");
  const shapeDropdown = document.getElementById("shapeDropdown");

  // Add text functionality
  btnAddText.onclick = () => {
    const t = new fabric.Textbox("Double click to edit", {
      left: 100,
      top: 100,
      fontSize: 40,
      fill: "#000000",
      fontFamily: "Arial",
      editable: true,
    });
    canvas.add(t).setActiveObject(t);
  };

  // Toggle dropdown
  btnAddShape.onclick = (e) => {
    e.stopPropagation();
    shapeDropdown.classList.toggle("show");
  };

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!btnAddShape.contains(e.target) && !shapeDropdown.contains(e.target)) {
      shapeDropdown.classList.remove("show");
    }
  });

  // Shape creation functions
  const shapeCreators = {
    rectangle: () => {
      return new fabric.Rect({
        left: 120,
        top: 120,
        width: 200,
        height: 150,
        fill: "#cccccc",
      });
    },
    
    circle: () => {
      return new fabric.Circle({
        left: 150,
        top: 150,
        radius: 80,
        fill: "#ff6b6b",
      });
    },
    
    triangle: () => {
      return new fabric.Triangle({
        left: 150,
        top: 150,
        width: 150,
        height: 150,
        fill: "#4ecdc4",
      });
    },
    
    ellipse: () => {
      return new fabric.Ellipse({
        left: 150,
        top: 150,
        rx: 100,
        ry: 60,
        fill: "#95e1d3",
      });
    },
    
    polygon: () => {
      return new fabric.Polygon([
        { x: 0, y: -50 },
        { x: 50, y: 0 },
        { x: 50, y: 50 },
        { x: 0, y: 100 },
        { x: -50, y: 50 },
        { x: -50, y: 0 }
      ], {
        left: 200,
        top: 150,
        fill: "#f38181",
      });
    },
    
    line: () => {
      return new fabric.Line([50, 50, 250, 50], {
        left: 150,
        top: 150,
        stroke: "#000000",
        strokeWidth: 3,
      });
    },
    
    star: () => {
      const points = [];
      const spikes = 5;
      const outerRadius = 50;
      const innerRadius = 25;
      
      for (let i = 0; i < spikes * 2; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = (i * Math.PI) / spikes;
        points.push({
          x: radius * Math.sin(angle),
          y: -radius * Math.cos(angle)
        });
      }
      
      return new fabric.Polygon(points, {
        left: 200,
        top: 200,
        fill: "#ffd93d",
      });
    }
  };

  // Handle dropdown item clicks
  const dropdownItems = shapeDropdown.querySelectorAll(".dropdown-item");
  dropdownItems.forEach(item => {
    item.onclick = () => {
      const shapeType = item.getAttribute("data-shape");
      const shapeCreator = shapeCreators[shapeType];
      
      if (shapeCreator) {
        const shape = shapeCreator();
        canvas.add(shape).setActiveObject(shape);
      }
      
      shapeDropdown.classList.remove("show");
    };
  });
}