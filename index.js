const container = document.querySelector(".container");

const cols = Math.round(container.clientWidth / 30);
const rows = Math.round(container.clientHeight / 30);

for (let i = 1; i <= cols; i++) {
  for (let j = 1; j <= rows; j++) {
    //create each box of sketch board
    const squareDiv = document.createElement("div");
    squareDiv.classList.add("square-div");
    //Event listener for add bg color
    squareDiv.addEventListener("mouseenter", function (event) {
      //Generate Random Background Hex Color
      const randomColor =
        "#" + Math.floor(Math.random() * 16777215).toString(16);
      event.target.style.backgroundColor = randomColor;
    });
    //Event listener for remove bg color
    squareDiv.addEventListener("mouseleave", function (event) {
      //Remove Color after 1sec
      setTimeout(() => {
        event.target.style.backgroundColor = "";
      }, 1000);
    });
    container.appendChild(squareDiv);
  }
}
