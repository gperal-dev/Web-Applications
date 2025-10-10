const board = document.getElementById("board");
const addNoteBtn = document.getElementById("addNoteBtn");
const addFolderBtn = document.getElementById("addFolderBtn");
const deleteArea = document.getElementById("deleteArea");

let draggedElement = null;
let offsetX = 0;
let offsetY = 0;
let zIndexCounter = 1; // Controla el orden de apilamiento

// Inicia el arrastre al hacer clic
board.addEventListener("mousedown", (event) => {
    if (event.target.classList.contains("post-it") || event.target.classList.contains("folder")) {
        draggedElement = event.target;
        const rect = draggedElement.getBoundingClientRect();
        offsetX = event.clientX - rect.left;
        offsetY = event.clientY - rect.top;

        // Incrementa el z-index para llevar el post-it o carpeta al frente
        draggedElement.style.zIndex = ++zIndexCounter;
    }
});

// Mueve el post-it o carpeta mientras se arrastra
board.addEventListener("mousemove", (event) => {
    if (draggedElement) {
        const boardRect = board.getBoundingClientRect();
        const x = event.clientX - boardRect.left - offsetX;
        const y = event.clientY - boardRect.top - offsetY;

        // Ajusta la posición dentro de los límites del tablero
        draggedElement.style.left = `${Math.max(0, Math.min(x, boardRect.width - draggedElement.offsetWidth))}px`;
        draggedElement.style.top = `${Math.max(0, Math.min(y, boardRect.height - draggedElement.offsetHeight))}px`;

        // Muestra el área de eliminar cuando el post-it o carpeta esté cerca
        if (isNearDeleteArea(draggedElement)) {
            deleteArea.style.opacity = "1"; // Hacerlo completamente visible
        } else {
            deleteArea.style.opacity = "0.5"; // Dejarlo parcialmente transparente
        }
    }
});

// Termina el arrastre al soltar el botón del ratón
board.addEventListener("mouseup", () => {
    if (draggedElement) {
        // Elimina el post-it o carpeta si está dentro del área de eliminación
        if (isNearDeleteArea(draggedElement)) {
            draggedElement.remove();
        }
        draggedElement = null;
        deleteArea.style.opacity = "0.5"; // Deja el área de eliminar con opacidad reducida
    }
});

// Verifica si el post-it o carpeta está cerca del área de eliminación
function isNearDeleteArea(postItOrFolder) {
    const deleteRect = deleteArea.getBoundingClientRect();
    const elementRect = postItOrFolder.getBoundingClientRect();

    return !(elementRect.bottom < deleteRect.top ||
             elementRect.top > deleteRect.bottom ||
             elementRect.right < deleteRect.left ||
             elementRect.left > deleteRect.right);
}

// Añadir un nuevo post-it
addNoteBtn.addEventListener("click", () => {
    const newPostIt = document.createElement("div");
    newPostIt.classList.add("post-it");
    newPostIt.style.top = "100px";
    newPostIt.style.left = "100px";
    newPostIt.textContent = "Nueva Nota";

    // Añadir el nuevo post-it al tablero
    board.appendChild(newPostIt);
});

// Añadir una nueva carpeta
addFolderBtn.addEventListener("click", () => {
    const newFolder = document.createElement("div");
    newFolder.classList.add("folder");
    newFolder.style.top = "150px";
    newFolder.style.left = "150px";
    newFolder.textContent = "Nueva Carpeta";

    // Añadir la nueva carpeta al tablero
    board.appendChild(newFolder);
});







