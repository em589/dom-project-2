// Wait for DOM content to load
document.addEventListener('DOMContentLoaded', () => {
  const colorBox = document.getElementById('color-box');
  const changeColorBtn = document.getElementById('change-color-btn');

  // Function to generate a random color in hex format
  function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // Add click event listener to change the color of the box
  changeColorBtn.addEventListener('click', () => {
    colorBox.style.backgroundColor = getRandomColor();
  });
});