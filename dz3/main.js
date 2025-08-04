    const colorDisplay = document.getElementById("color-display");
    const generateBtn = document.getElementById("generate");
    const resetBtn = document.getElementById("reset");

    function getRandomColor() {
      const letters = "0123456789ABCDEF";
      let color = "#";
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
      }
      return color;
    }

    generateBtn.addEventListener("click", () => {
      const randomColor = getRandomColor();
      colorDisplay.textContent = randomColor;
      document.body.style.backgroundColor = randomColor;
    });

    resetBtn.addEventListener("click", () => {
      colorDisplay.textContent = "#FFFFFF";
      document.body.style.backgroundColor = "#f0f0f0";
    })