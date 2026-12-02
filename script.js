
const clickBtn = document.getElementById("clickBtn");
const doubleBtn = document.getElementById("doubleBtn");
const mouseBox = document.getElementById("mouseBox");
const mouseResult = document.getElementById("mouseResult");
const keyboardInput = document.getElementById("keyboardInput");
const keyboardResult = document.getElementById("keyboardResult");
const myForm = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const course = document.getElementById("course");
const formResult = document.getElementById("formResult");
const focusInput = document.getElementById("focusInput");
const focusResult = document.getElementById("focusResult");
const clipboardInput = document.getElementById("clipboardInput");
const clipboardResult = document.getElementById("clipboardResult");
const dragItem = document.getElementById("dragItem");
const dropBox = document.getElementById("dropBox");
const dragResult = document.getElementById("dragResult");
const pointerBox = document.getElementById("pointerBox");
const pointerResult = document.getElementById("pointerResult");
const touchBox = document.getElementById("touchBox");
const touchResult = document.getElementById("touchResult");
const windowResult = document.getElementById("windowResult");
const eventLog = document.getElementById("eventLog");
const clearBtn = document.getElementById("clearBtn");

function showEvent(message) {
    const li = document.createElement("li");
    li.textContent = message;
    eventLog.prepend(li);
}

document.addEventListener("DOMContentLoaded", function() {
    showEvent("HTML is loaded");
});

window.addEventListener("load", function() {
    windowResult.innerHTML = "Page is fully loaded!";
    showEvent("Window load event");
});

clickBtn.addEventListener("click", function() {
    mouseResult.innerHTML = "Button clicked!";
    showEvent("Click Event");
});

doubleBtn.addEventListener("dblclick", function() {
    mouseResult.innerHTML = "Button double clicked!";
    showEvent("Double Click Event");
});

mouseBox.addEventListener("mousedown", function() {
    mouseResult.innerHTML = "Mouse button pressed!";
    showEvent("Mouse Down Event");
});

mouseBox.addEventListener("mouseup", function() {
    mouseResult.innerHTML = "Mouse button released!";
    showEvent("Mouse Up Event");
});

mouseBox.addEventListener("mouseover", function() {
    mouseResult.innerHTML = "Mouse is over the box!";
    showEvent("Mouse Over Event");
});

mouseBox.addEventListener("mouseout", function() {
    mouseResult.innerHTML = "Mouse is outside the box!";
    showEvent("Mouse Out Event");
});

mouseBox.addEventListener("mouseenter", function() {
    mouseBox.style.backgroundColor = "lightgreen";
    showEvent("Mouse Enter Event");
});

mouseBox.addEventListener("mouseleave", function() {
    mouseBox.style.backgroundColor = "lightblue";
    showEvent("Mouse Leave Event");
});

mouseBox.addEventListener("mousemove", function(event) {
    mouseResult.innerHTML =
        "Mouse X: " + event.clientX + " | Mouse Y: " + event.clientY;
});

mouseBox.addEventListener("contextmenu", function(event) {
    event.preventDefault();
    mouseResult.innerHTML = "Right click detected!";
    showEvent("Context Menu Event");
});

mouseBox.addEventListener("wheel", function() {
    mouseResult.innerHTML = "Mouse wheel used!";
    showEvent("Wheel Event");
});

keyboardInput.addEventListener("keydown", function(event) {
    keyboardResult.innerHTML = "Key Down: " + event.key;
    showEvent("Key Down: " + event.key);
});

keyboardInput.addEventListener("keyup", function(event) {
    keyboardResult.innerHTML = "Key Up: " + event.key;
    showEvent("Key Up: " + event.key);
});

myForm.addEventListener("submit", function(event) {
    event.preventDefault();

    formResult.innerHTML =
        "Welcome " + nameInput.value +
        "! Your course is " + course.value;

    showEvent("Form Submitted");
});

myForm.addEventListener("reset", function() {
    formResult.innerHTML = "Form has been reset!";
    showEvent("Form Reset Event");
});

nameInput.addEventListener("input", function() {
    formResult.innerHTML = "You are typing: " + nameInput.value;
});

course.addEventListener("change", function() {
    formResult.innerHTML = "Selected course: " + course.value;
    showEvent("Change Event");
});

nameInput.addEventListener("invalid", function() {
    showEvent("Invalid Input Event");
});

nameInput.addEventListener("select", function() {
    showEvent("Text Selected Event");
});

focusInput.addEventListener("focus", function() {
    focusResult.innerHTML = "Input is focused!";
    showEvent("Focus Event");
});

focusInput.addEventListener("blur", function() {
    focusResult.innerHTML = "Input lost focus!";
    showEvent("Blur Event");
});

focusInput.addEventListener("focusin", function() {
    showEvent("Focus In Event");
});

focusInput.addEventListener("focusout", function() {
    showEvent("Focus Out Event");
});

clipboardInput.addEventListener("copy", function() {
    clipboardResult.innerHTML = "Text copied!";
    showEvent("Copy Event");
});

clipboardInput.addEventListener("cut", function() {
    clipboardResult.innerHTML = "Text cut!";
    showEvent("Cut Event");
});

clipboardInput.addEventListener("paste", function() {
    clipboardResult.innerHTML = "Text pasted!";
    showEvent("Paste Event");
});

dragItem.addEventListener("dragstart", function(event) {
    event.dataTransfer.setData("text", "Drag Me");
    dragResult.innerHTML = "Dragging started!";
    showEvent("Drag Start Event");
});

dropBox.addEventListener("dragover", function(event) {
    event.preventDefault();
    dragResult.innerHTML = "Drag over the box!";
});

dropBox.addEventListener("drop", function(event) {
    event.preventDefault();

    const data = event.dataTransfer.getData("text");
    dropBox.innerHTML = data + " dropped!";
    dragResult.innerHTML = "Item dropped successfully!";
    showEvent("Drop Event");
});

dragItem.addEventListener("dragend", function() {
    showEvent("Drag End Event");
});

pointerBox.addEventListener("pointerdown", function() {
    pointerResult.innerHTML = "Pointer button pressed!";
    showEvent("Pointer Down Event");
});

pointerBox.addEventListener("pointerup", function() {
    pointerResult.innerHTML = "Pointer button released!";
    showEvent("Pointer Up Event");
});

pointerBox.addEventListener("pointermove", function(event) {
    pointerResult.innerHTML =
        "Pointer X: " + event.clientX +
        " | Pointer Y: " + event.clientY;
});

touchBox.addEventListener("touchstart", function() {
    touchResult.innerHTML = "Touch started!";
    showEvent("Touch Start Event");
});

touchBox.addEventListener("touchmove", function() {
    touchResult.innerHTML = "Finger is moving!";
});

touchBox.addEventListener("touchend", function() {
    touchResult.innerHTML = "Touch ended!";
    showEvent("Touch End Event");
});

window.addEventListener("resize", function() {
    windowResult.innerHTML =
        "Window width: " + window.innerWidth +
        " | Height: " + window.innerHeight;

    showEvent("Window Resize Event");
});

window.addEventListener("scroll", function() {
    windowResult.innerHTML =
        "Scroll Position: " + window.scrollY;
});

clearBtn.addEventListener("click", function() {
    eventLog.innerHTML = "";
});
