const select = document.querySelector("select");
const circle = document.querySelector(".circle");
const rectangle = document.querySelector(".rectangle");
const ellipse = document.querySelector(".ellipse");
const square = document.querySelector(".square");
const option = document.querySelector("option");
const selectedIndex = select.selectedIndex;
const selectedText = select.options[selectedIndex].text;

if (selectedText === "Circle") {
    circle.style.visibility = "visible";
    rectangle.style.visibility = "hidden";
    ellipse.style.visibility = "hidden";
    square.style.visibility = "hidden";
}
else if (selectedText === "Rectangle") {
    circle.style.visibility = "hidden";
    rectangle.style.visibility = "visible";
    ellipse.style.visibility = "hidden";
    square.style.visibility = "hidden";
}
else if (selectedText === "Square") {
    circle.style.visibility = "hidden";
    rectangle.style.visibility = "hidden";
    ellipse.style.visibility = "hidden";
    square.style.visibility = "visible";
}
else if (selectedText === "Ellipse") {
    circle.style.visibility = "hidden";
    rectangle.style.visibility = "hidden";
    ellipse.style.visibility = "visible";
    square.style.visibility = "hidden";
}