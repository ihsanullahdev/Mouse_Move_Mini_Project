

let box = document.querySelector("#rect");

window.addEventListener("mousemove", function (details) {
  box.style.position = "absolute"; // make it movable
  box.style.left = details.clientX + "px"; // move on X
  box.style.top = details.clientY + "px";  // move on Y
});
