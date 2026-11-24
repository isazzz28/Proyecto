const servicios = document.querySelectorAll(".servicio");
servicios.forEach(servicio => {
    servicio.addEventListener("click", function() {
        const nombreServicio = this.dataset.servicio;
        const confirmar = confirm(
            `Usted ha solicitado el servicio: ${nombreServicio}.\n¿Está seguro?`
        );
        if (!confirmar) {
            return;
        }
        const marca = prompt(
            "Ingrese la marca de su celular (Ejemplo: Samsung, Apple, Xiaomi):"
        );
        if (!marca || marca.trim() === "") {
            alert("Debe ingresar la marca de su celular.");
            return;
        }
        alert(
            `¡Gracias por preferirnos!\n\n` +
            `Servicio: ${nombreServicio}\n` +
            `Marca del celular: ${marca}\n` +
            `Ya agendamos su cita, se le enviará la información a su correo.`
        );
    });
});
