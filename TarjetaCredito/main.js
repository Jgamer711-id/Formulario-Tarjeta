const tarjeta = document.querySelector('#tarjeta')
btnAbrirFormulario = document.querySelector('#btn-abrir-formulario')
formulario = document.querySelector('#formulario-tarjeta')
numeroTarjeta = document.querySelector('#tarjeta .numero')
nombreTarjeta = document.querySelector('#tarjeta .nombre')
logoMarca = document.querySelector('#logo-marca')
firma = document.querySelector('#tarjeta .firma p')
mesExpiracion = document.querySelector('#tarjeta #expiracion .mes')
yearExpiracion = document.querySelector('#tarjeta #expiracion .year')
ccv = document.querySelector('#tarjeta .ccv')

// volteamos la tarjeta para mostrar el frente 

const mostrarFrente = () => {
    if (tarjeta.classList.contains('active')){
        tarjeta.classList.remove('active')
    }
}
// voltear tarjeta
tarjeta.addEventListener('click', ()  => {
tarjeta.classList.toggle('active')
})
//abrir formulario
btnAbrirFormulario.addEventListener('click', () => {
    btnAbrirFormulario.classList.toggle('active')
    formulario.classList.toggle('active')
})
//select del mes
for (let i = 1; i <= 12; i++){
 let opcion = document.createElement('option')
 opcion.value = i
 opcion.innerText = i
 formulario.selectMes.appendChild(opcion)
}
//select del año 
const yearActual = new Date().getFullYear()
for (let i = yearActual; i <= yearActual + 8; i ++){
     let opcion = document.createElement('option')
 opcion.value = i
 opcion.innerText = i
 formulario.selectYear.appendChild(opcion)
}

//Input numero de tarjeta 
formulario.inputNumero.addEventListener('keyup', (e) => {
    let valorInput = e.target.value
    formulario.inputNumero.value = valorInput
    //eliminamos espacios en blanco 
    .replace(/\s/g, '')
    //Eliminar letras 
    .replace(/\D/g, '')
    //Ponemos espacio cada 4 numero 
    .replace(/([0-9]{4})/g, '$1 ')
    //elimina el ultimo espaciado 
    .trim()

    numeroTarjeta.textContent = valorInput

    if(valorInput == ''){
        numeroTarjeta.textContent = '#### #### #### ####'

        logoMarca.innerHTML =  ''
    }

    if (valorInput[0] == 3){
        logoMarca.innerHTML = ''
        const imagen = document.createElement('img')
        imagen.src = 'img/Logos/Amex.png'
        logoMarca.appendChild(imagen)
    } else if(valorInput[0] == 4){
        logoMarca.innerHTML = ''
            const imagen = document.createElement('img')
        imagen.src = 'img/Logos/visa.png'
        logoMarca.appendChild(imagen)
    } else if (valorInput[0] == 5){
        logoMarca.innerHTML = ''
            const imagen = document.createElement('img')
        imagen.src = 'img/Logos/Mastercard.png'
        logoMarca.appendChild(imagen)
    }
//volteamos la tarjeta para que el usuario vea el frente 
    mostrarFrente();
})

//input nombre de tarjeta 
formulario.inputNombre.addEventListener('keyup', (e) => {
    let valorInput = e.target.value

    formulario.inputNombre.value = valorInput.replace(/[0-9]/g, '')
    nombreTarjeta.textContent = valorInput
    firma.textContent = valorInput

    if (valorInput == ''){
        nombreTarjeta.textContent = 'Jhon Doe'
    }
    mostrarFrente()
})

//select de la Expiracion 
formulario.selectMes.addEventListener('change', (e) => {
    mesExpiracion.textContent = e.target.value
    mostrarFrente()
})
formulario.selectYear.addEventListener('change', (e) => {
    yearExpiracion.textContent = e.target.value.slice(2)
    mostrarFrente()
})

//ccv 
formulario.inputCCV.addEventListener('keyup', (e) => {
    if (!tarjeta.classList.contains('active')){
        tarjeta.classList.toggle('active')
    }
    formulario.inputCCV.value = formulario.inputCCV.value
      //eliminamos espacios en blanco 
    .replace(/\s/g, '')
    //Eliminar letras 
    .replace(/\D/g, '')

    ccv.textContent = formulario.inputCCV.value
})