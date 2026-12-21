
//Initial References - HTML elements
let container = document.querySelector(".container");

let gridButton = document.getElementById("submit-grid");

let clearGridButton = document.getElementById("clear-grid");

let gridWidth = document.getElementById("width-range");

let gridHeight = document.getElementById("height-range");

let colorButton = document.getElementById("color-input");

let eraseBtn = document.getElementById("erase-btn");

let paintBtn = document.getElementById("paint-btn");

let widthValue = document.getElementById("width-value");

let heightValue = document.getElementById("height-value");

//Events object
let events = {
    mouse:{
        down: "mousedown",
        move: "mousemove",
        up: "mouseup"
    },
    touch:{
        down: "touchstart",
        move: "touchmove",
        up: "touchend"
    },
};

let deviceType = "";

//Initially draw and erase would be false
let draw = false;
let erase = false;

//Detect touch device
const isTouchDevice = () => {
    try{
        document.createEvent("TouchEvent")
        deviceType = "touch";
        return true;
    }
    catch(e){
        deviceType = "mouse";
        return false;
    }
};

isTouchDevice();

//Create Grid
gridButton.addEventListener("click", () => {
    //Initially clear the grid
    container.innerHTML = "";
    //count variable for generating unique ids
    let count = 0;
    //loop for creating rows
    for(let i = 0; i<gridHeight.value; i++) {
        //incrementing count by 2
        count += 2;
        //Create Row div 
        let div = document.createElement("div");
        div.classList.add('gridRow');
        //Create Columns
        for(let j=0; j<gridWidth.value;j++) {
            count += 2;
            let col = document.createElement("div");
            col.classList.add("gridCol");

            col.setAttribute("id", `gridCol${count}`);
            col.addEventListener(events[deviceType].down, () => {
                // Toggle drawing mode
                draw = !draw;

                if (draw) {
                    if (erase) {
                        col.style.backgroundColor = "white";
                    } else {
                        col.style.backgroundColor = colorButton.value;
                    }
                }
            });

// Handle pointer movement across the grid
col.addEventListener(events[deviceType].move, (e) => {

    // Identify the grid element underneath the mouse or touch position
    let elementId = document.elementFromPoint(
        !isTouchDevice() ? e.clientX : e.touches[0].clientX,
        !isTouchDevice() ? e.clientY : e.touches[0].clientY
    ).id;

    // Pass the identified element ID to the drawing function
    checker(elementId);
});

// Append the newly created column to the current grid row
div.appendChild(col);
}

// Append the completed row to the grid container
container.appendChild(div);
}
});

/**
 * Updates the background colour of a grid cell based on
 * the current drawing and erasing states.
 *
 * @param {string} elementId - The unique ID of the grid cell.
 */
function checker(elementId) {

    // Retrieve all grid cells from the document
    let gridColumns = document.querySelectorAll(".gridCol");

    // Iterate through each grid cell
    gridColumns.forEach(element => {

        // Check whether the current cell matches the selected element ID
        if (elementId == element.id) {

            // Apply the selected colour when painting mode is active
            if (draw && !erase) {
                element.style.backgroundColor = colorButton.value;
            }

            // Reset the cell to white when eraser mode is active
            else if (draw && erase) {
                element.style.backgroundColor = "white";
            }
        }
    });
}
//Event listeners for clear grid and erasers//

// Clear grid
clearGridButton.addEventListener("click", () => {
    let gridColumns = document.querySelectorAll(".gridCol");

    gridColumns.forEach(element => {
        element.style.backgroundColor = "white";
    });

    draw = false;
});

// Eraser
eraseBtn.addEventListener("click", () => {
    erase = true;
    draw = false;
});

//Paint button
paintBtn.addEventListener("click", () => {
    erase = false;
    draw = false;
});

//Display grid width and height
gridWidth.addEventListener("input", () => {
    widthValue.innerHTML = 
    gridWidth.value < 9 ? `0$
    {gridWidth.value}`:gridWidth.value;
});

gridHeight.addEventListener("input", () => {
    heightValue.innerHTML = gridHeight.value < 9 ? `0$
    {gridHeight.value}`: gridHeight.value;
})//Display grid width and height
gridWidth.addEventListener("input", () => {
    widthValue.innerHTML = 
    gridWidth.value < 9 ? `0$
    {gridWidth.value}`:gridWidth.value;
});

gridHeight.addEventListener("input", () => {
    heightValue.innerHTML = gridHeight.value < 9 ? `0$
    {gridHeight.value}`: gridHeight.value;
})

// Display grid width and height
gridWidth.addEventListener("input", () => {
    widthValue.innerHTML =
        gridWidth.value < 9 ? `0${gridWidth.value}` : gridWidth.value;
});

gridHeight.addEventListener("input", () => {
    heightValue.innerHTML =
        gridHeight.value < 9 ? `0${gridHeight.value}` : gridHeight.value;
});

window.onload = () => {
    gridHeight.value = 0;
    gridWidth.value = 0;
}

