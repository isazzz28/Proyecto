const $form = document.querySelector('form')
const $successMessage = document.getElementById('mensaje-exito')

$form.addEventListener('submit', (event) => {
    event.preventDefault()
    console.log('Formulario enviado')


    $form.style.display = 'none'
    $successMessage.style.display = 'block'
})