let formulario = document.getElementById("formInventario");


formulario.addEventListener("submit", function(e){

    e.preventDefault();


    let codigo = document.getElementById("codigo").value;
    let nombre = document.getElementById("nombre").value;
    let precio = document.getElementById("precio").value;
    let cantidad = document.getElementById("cantidad").value;
    let marca = document.getElementById("marca").value;
    let categoria = document.getElementById("categoria").value;
    let unidad = document.getElementById("unidad").value;



    if(codigo == "" || nombre == "" || precio == "" || cantidad == "" || marca == "" || categoria == "" || unidad == ""){


        Swal.fire({
            icon: "error",
            title: "Complete todos los campos",
            showConfirmButton: false,
            timer: 2000
        });

    }


    else if(isNaN(precio) || isNaN(cantidad) || precio <= 0 || cantidad <= 0){


        Swal.fire({
            icon: "warning",
            title: "Precio o cantidad incorrectos",
            showConfirmButton: false,
            timer: 2000
        });

    }


    else if(!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(marca)){


        Swal.fire({
            icon: "warning",
            title: "Marca incorrecta",
            showConfirmButton: false,
            timer: 2000
        });

    }


    else if(!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(categoria)){


        Swal.fire({
            icon: "warning",
            title: "Categoría incorrecta",
            showConfirmButton: false,
            timer: 2000
        });

    }


    else if(!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(unidad)){


        Swal.fire({
            icon: "warning",
            title: "Unidad de medida incorrecta",
            showConfirmButton: false,
            timer: 2000
        });

    }


    else{


        Swal.fire({
            icon: "success",
            title: "Producto guardado",
            showConfirmButton: false,
            timer: 2000
        });


        formulario.reset();

    }


});