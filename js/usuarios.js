let formulario = document.getElementById("formUsuarios");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let email = document.getElementById("email").value;
    let celular = document.getElementById("celular").value;
    let fecha = document.getElementById("fecha").value;
    let genero = document.getElementById("genero").value;
    let direccion = document.getElementById("direccion").value;
    let password = document.getElementById("password").value;

    if (nombre == "" || email == "" || celular == "" || fecha == "" || genero == "" || direccion == "" || password == "") {

        Swal.fire({
            icon: "error",
            title: "Complete todos los campos",
            showConfirmButton: false,
            timer: 2000
        });

    }

    else if (!email.includes("@") || !email.includes(".")) {

        Swal.fire({
            icon: "warning",
            title: "Correo no válido",
            showConfirmButton: false,
            timer: 2000
        });

    }

    else if (celular.length != 10) {

        Swal.fire({
            icon: "warning",
            title: "Celular incorrecto",
            showConfirmButton: false,
            timer: 2000
        });

    }

    else if (password.length < 6) {

        Swal.fire({
            icon: "warning",
            title: "Contraseña muy corta",
            showConfirmButton: false,
            timer: 2000
        });

    }

    else {

        Swal.fire({
            icon: "success",
            title: "Usuario registrado",
            showConfirmButton: false,
            timer: 2000
        });

        formulario.reset();

    }

});