
// Referencia al cuadro de dialogo que contiene el formulario.
    let dialog = document.getElementById("dialog");

    // Abre el formulario para escribir una opinion.
    function abrirFormulario() {
        dialog.showModal();
    }

    // Cierra el formulario y vuelve a la pagina principal.
    function cerrarFormulario() {
        dialog.close();
    }
   

    // Elementos usados para mostrar los archivos seleccionados.
    let media = document.getElementById("media");
    let archivoTexto = document.getElementById("archivo_texto");
    let archivoIconos = document.getElementById("archivo_iconos");
    let archivoLista = document.getElementById("archivo_lista");
    let archivoCantidad = document.getElementById("archivo_cantidad");

    // Revisa los archivos elegidos y actualiza la vista previa del formulario.
    media.addEventListener("change", function () {
        let archivos = media.files;
        archivoLista.innerHTML = "";

        // Si se cancela la seleccion, vuelve a mostrar el estado inicial.
        if (archivos.length === 0) {
            archivoTexto.textContent = "Selecciona una img o video";
            archivoIconos.style.display = "flex";
            archivoCantidad.textContent = "";
            return;
        }

        archivoTexto.textContent = "Archivos seleccionados";
        archivoIconos.style.display = "none";
        archivoCantidad.textContent = archivos.length + " archivo(s) seleccionado(s)";

        // Crea una fila con el tipo y el nombre de cada archivo.
        for (let archivo of archivos) {
            let item = document.createElement("div");
            item.classList.add("archivo_item");

            let icono = document.createElement("span");
            if (archivo.type.startsWith("image/")) {
                icono.textContent = "IMG";
            } else if (archivo.type.startsWith("video/")) {
                icono.textContent = "VIDEO";
            } else {
                icono.textContent = "FILE";
            }

            let nombre = document.createElement("span");
            nombre.classList.add("archivo_nombre");
            nombre.textContent = archivo.name;

            item.appendChild(icono);
            item.appendChild(nombre);
            archivoLista.appendChild(item);
        }
    });

    // Obtiene los datos escritos y crea la informacion de la publicacion.
    function EnviarDatos() {
        let descripcion = document.getElementById("comentario").value;
        let archivosSubidos = document.getElementById("media").files;
        const usuario = localStorage.getItem("correo").split("@")[0]; // Obtiene el nombre de usuario desde el correo almacenado en localStorage.

        const JsonData = {
            // Obtiene el nombre de usuario desde el correo almacenado en localStorage si está disponible, de lo contrario usa un nombre por defecto.
            usuario: usuario || "Usuario Anónimo",
            fecha: new Date().toLocaleDateString(),
            descripcion: descripcion,
            media: archivosSubidos,
        };

        crearPublicacion(JsonData);

        // Limpiar formulario y vista previa
        document.getElementById("comentario").value = "";
        document.getElementById("media").value = "";
        archivoLista.innerHTML = "";
        archivoTexto.textContent = "Selecciona una img o video";
        archivoIconos.style.display = "flex";
        archivoCantidad.textContent = "";

        cerrarFormulario();
    }

    // Copia la plantilla y muestra la nueva publicacion en la pagina.
    function crearPublicacion(item) {
        let plantillaComentarios = document.getElementById("plantilla_Template");
        let publicacion = plantillaComentarios.content.cloneNode(true);

        // Completa los datos principales de la publicacion.
        publicacion.querySelector(".ComentarioUsuario").textContent = item.usuario;
        publicacion.querySelector(".ComentarioFecha").textContent = item.fecha;
        publicacion.querySelector(".publicacion__contenido").textContent = item.descripcion;

        // Usa la primera letra del nombre como inicial del avatar.
        let inicial = item.usuario.trim().charAt(0).toUpperCase();
        publicacion.querySelector(".avatar__text").textContent = inicial;

        // Muestra las fotos o videos seleccionados dentro de la publicacion.
        let mediaContainer = publicacion.querySelector(".publicacion__media");
        for (let archivo of item.media) {
            let url = URL.createObjectURL(archivo);
            if (archivo.type.startsWith("image/")) {
                let img = document.createElement("img");
                img.src = url;
                img.style.maxWidth = "200px";
                img.style.borderRadius = "10px";
                mediaContainer.appendChild(img);
            } else if (archivo.type.startsWith("video/")) {
                let vid = document.createElement("video");
                vid.src = url;
                vid.controls = true;
                vid.style.maxWidth = "250px";
                vid.style.borderRadius = "10px";
                mediaContainer.appendChild(vid);
            }
        }

        // Botón "útil"
        let cantidad = publicacion.querySelector(".publicacion__cantidad");
        publicacion.querySelector(".publicacion__estado").onclick = function () {
            let numero = parseInt(cantidad.textContent);
            cantidad.textContent = numero + 1;
        };

        // Insertar directamente en la sección .Testimonios
        document.querySelector(".Testimonios").prepend(publicacion);
    }

const Comentarios = [{
        usuario: "Nagi67",
            fecha: "28/09/26",
            descripcion: "Excelente servicio, muy recomendable.",
            media: [],
        },
        {
            usuario: "ShidouTeAmo",
            fecha: "29/09/26",
            descripcion: "Tuve un problema con mi pedido, pero el soporte fue muy amable y lo resolvieron rápido.",
            media: [],
        },
        {
            usuario: "PollosHermanos",
            fecha: "30/09/26",
            descripcion: "La calidad del producto es impresionante, superó mis expectativas.",
            media: [],
        },
    ];
// Agrega cada comentario a la plantilla despues de cargar el documento.
    document.addEventListener("DOMContentLoaded", function () {
    for (let comentario of Comentarios) {
        crearPublicacion(comentario);
    }
});