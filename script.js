function mensaje() {
    alert("¡Bienvenido al sistema interactivo!");
}

function cambiarColor() {
    const cuerpo = document.body;
    if (cuerpo.classList.contains("ambiente-oscuro")) {
        cuerpo.classList.replace("ambiente-oscuro", "ambiente-claro");
    } else {
        cuerpo.classList.replace("ambiente-claro", "ambiente-oscuro");
    }
}

function agregar() {
    let input = document.getElementById("tarea");
    let lista = document.getElementById("lista");
    if (input.value.trim() !== "") {
        let li = document.createElement("li");
        li.textContent = input.value;
        lista.appendChild(li);
        input.value = "";
    }
}

function validar() {
    let nombre = document.getElementById("nombre").value;
    if (nombre.trim() === "") {
        alert("El nombre es obligatorio");
        return false;
    }
    alert("Procesando registro...");
    return true;
}