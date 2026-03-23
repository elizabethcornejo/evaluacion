
// Esperar a que el documento esté cargado
document.addEventListener('DOMContentLoaded', () => {

    // 1. Lógica del Buscador
    const buscador = document.getElementById('buscador');
    const tarjetas = document.querySelectorAll('.artist-card');

    buscador.addEventListener('keyup', (e) => {
        const texto = e.target.value.toLowerCase();

        tarjetas.forEach(tarjeta => {
            const nombre = tarjeta.querySelector('h4, h5').textContent.toLowerCase();

            // Si el nombre incluye lo que escribimos, se muestra, si no, se oculta
            if (nombre.includes(texto)) {
                tarjeta.parentElement.style.display = 'block';
            } else {
                tarjeta.parentElement.style.display = 'none';
            }
        });
    });

    // 2. Lógica del Formulario de Contacto
    const formulario = document.getElementById('form-contacto');
    const mensajeExito = document.getElementById('mensajeExito');

    formulario.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que la página se recargue

        const artista = document.getElementById('nombreArtista').value;
        console.log("Sugerencia recibida para: " + artista);

        // Mostrar mensaje de éxito y limpiar formulario
        mensajeExito.classList.remove('d-none');
        formulario.reset();

        // Ocultar el mensaje después de 3 segundos
        setTimeout(() => {
            mensajeExito.classList.add('d-none');
        }, 3000);
    });

});