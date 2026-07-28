let formulario = document.getElementById("formPedido");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let direccion = document.getElementById("direccion").value;
    let telefono = document.getElementById("telefono").value;
    let email = document.getElementById("email").value;
    let pago = document.getElementById("pago").value;


    if(nombre == "" || direccion == "" || telefono == "" || email == "" || pago == ""){

        Swal.fire({
            icon: "error",
            title: "Complete todos los datos",
            showConfirmButton: false,
            timer: 2000
        });

    }


    else if(!email.includes("@") || !email.includes(".")){


        Swal.fire({
            icon: "warning",
            title: "Correo no válido",
            showConfirmButton: false,
            timer: 2000
        });

    }


    else if(telefono.length != 10){


        Swal.fire({
            icon: "warning",
            title: "Teléfono incorrecto",
            showConfirmButton: false,
            timer: 2000
        });

    }


    else{


        Swal.fire({
            icon: "success",
            title: "Pedido enviado",
            showConfirmButton: false,
            timer: 2000
        });


        formulario.reset();

    }


});