const select = document.querySelector("select");
const shapeVisibilityDiv = document.querySelector(".shape-visibility div");
const colorPicker = document.querySelector(".options input")

select.addEventListener("change", () => {
    shapeVisibilityDiv.removeAttribute("class");
    shapeVisibilityDiv.setAttribute("class", select.value);
    
});
shapeVisibilityDiv.addEventListener("click", () => {
    shapeVisibilityDiv.style.backgroundColor = colorPicker.value;
})