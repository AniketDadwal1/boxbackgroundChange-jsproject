// sabhi box select karenge
const boxes = document.querySelectorAll(".box");

boxes.forEach(box => {
  box.addEventListener("click", () => {
    const color = box.getAttribute("data-color");

    // if statement use karenge
    if (color === "red") {
      box.style.background = "red";
      document.body.style.background = "red";
    } 
    else if (color === "green") {
      box.style.background = "green";
      document.body.style.background = "green";
    } 
    else if (color === "blue") {
      box.style.background = "blue";
      document.body.style.background = "blue";
    } 
    else if (color === "orange") {
      box.style.background = "orange";
      document.body.style.background = "orange";
    }
  });
});
