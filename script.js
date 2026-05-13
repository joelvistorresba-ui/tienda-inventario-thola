// LOGIN

function iniciarSesion(){

    let correo = document.getElementById("correo").value;

    let clave = document.getElementById("clave").value;

    let mensaje = document.getElementById("mensaje-error");

    if(correo == "" || clave == ""){

        mensaje.textContent = "Complete todos los campos";

        return false;
    }

    window.location = "index.html";

    return false;
}

// MOSTRAR REGISTRO

function mostrarRegistro(){

    document.getElementById("form-login").classList.add("ocultar");

    document.getElementById("form-registro").classList.remove("ocultar");
}

// VOLVER LOGIN

function volverLogin(){

    document.getElementById("form-registro").classList.add("ocultar");

    document.getElementById("form-login").classList.remove("ocultar");
}

// REGISTRO

function registrarUsuario(){

    let usuario = document.getElementById("nuevo-usuario").value;

    let correo = document.getElementById("nuevo-correo").value;

    let clave = document.getElementById("nueva-clave").value;

    let mensaje = document.getElementById("mensaje-registro");

    if(usuario == "" || correo == "" || clave == ""){

        mensaje.textContent = "Complete todos los campos";

        return false;
    }

    // VALIDAR LONGITUD

    if(clave.length < 8 || clave.length > 25){

        mensaje.textContent =
        "La contraseña debe tener entre 8 y 25 caracteres";

        return false;
    }

    // VALIDAR CARACTER ESPECIAL

    let simbolo = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;

    if(!simbolo.test(clave)){

        mensaje.textContent =
        "La contraseña necesita un carácter especial";

        return false;
    }

    mensaje.style.color = "green";

    mensaje.textContent = "Usuario registrado correctamente";

    setTimeout(() => {

        volverLogin();

    }, 1500);

    return false;
}

// CAMBIAR VISTAS

function cambiarVista(vista){

    document.getElementById("panel").classList.add("ocultar");

    document.getElementById("productos").classList.add("ocultar");

    document.getElementById("reportes").classList.add("ocultar");

    document.getElementById("usuarios").classList.add("ocultar");

    document.getElementById(vista).classList.remove("ocultar");
}

// PRODUCTOS

let productos = [

    {
        nombre:"Guayos Nike",
        cantidad:5
    },

    {
        nombre:"Balón Adidas",
        cantidad:3
    },

    {
        nombre:"Camiseta Puma",
        cantidad:8
    }

];

mostrarProductos();

// GUARDAR PRODUCTO

function guardarProducto(){

    let nombre = document.getElementById("producto").value;

    let cantidad = document.getElementById("stock").value;

    if(nombre == "" || cantidad == ""){

        return;
    }

    productos.push({

        nombre:nombre,

        cantidad:Number(cantidad)

    });

    mostrarProductos();

    document.getElementById("producto").value = "";

    document.getElementById("stock").value = "";
}

// MOSTRAR PRODUCTOS

function mostrarProductos(){

    let tabla = document.getElementById("tabla-productos");

    tabla.innerHTML = "";

    productos.forEach((producto,index)=>{

        tabla.innerHTML += `
        <tr>

            <td>${producto.nombre}</td>

            <td>${producto.cantidad}</td>

            <td>
                <button class="btn-editar"
                onclick="editarProducto(${index})">
                    Editar
                </button>
            </td>

            <td>
                <button class="btn-eliminar"
                onclick="eliminarProducto(${index})">
                    Eliminar
                </button>
            </td>

        </tr>
        `;
    });

    actualizarReportes();
}

// EDITAR PRODUCTO

function editarProducto(index){

    let nuevoNombre = prompt(
        "Editar producto",
        productos[index].nombre
    );

    let nuevaCantidad = prompt(
        "Editar cantidad",
        productos[index].cantidad
    );

    if(nuevoNombre != null && nuevaCantidad != null){

        productos[index].nombre = nuevoNombre;

        productos[index].cantidad = Number(nuevaCantidad);

        mostrarProductos();
    }
}

// ELIMINAR PRODUCTO

function eliminarProducto(index){

    productos.splice(index,1);

    mostrarProductos();
}

// REPORTES

function actualizarReportes(){

    document.getElementById("total-productos").textContent = productos.length;

    let total = 0;

    let bajos = 0;

    productos.forEach(producto=>{

        total += producto.cantidad;

        if(producto.cantidad <= 3){

            bajos++;
        }

    });

    document.getElementById("stock-total").textContent = total;

    document.getElementById("stock-bajo").textContent = bajos;

    let lista = document.getElementById("lista-reportes");

    lista.innerHTML = "";

    productos.forEach(producto=>{

        lista.innerHTML += `
        <li>
            ${producto.nombre} - Cantidad: ${producto.cantidad}
        </li>
        `;
    });
}

// USUARIOS

let usuarios = [

    {
        nombre:"Juan Pérez",
        correo:"juan@gmail.com"
    },

    {
        nombre:"Laura Gómez",
        correo:"laura@gmail.com"
    },

    {
        nombre:"Carlos Ruiz",
        correo:"carlos@gmail.com"
    }

];

mostrarUsuarios();

// GUARDAR USUARIO

function guardarUsuario(){

    let nombre =
    document.getElementById("usuario-nombre").value;

    let correo =
    document.getElementById("usuario-correo").value;

    if(nombre == "" || correo == ""){

        return;
    }

    usuarios.push({

        nombre:nombre,

        correo:correo

    });

    mostrarUsuarios();

    document.getElementById("usuario-nombre").value = "";

    document.getElementById("usuario-correo").value = "";
}

// MOSTRAR USUARIOS

function mostrarUsuarios(){

    let tabla =
    document.getElementById("tabla-usuarios");

    tabla.innerHTML = "";

    usuarios.forEach((usuario,index)=>{

        tabla.innerHTML += `
        <tr>

            <td>${usuario.nombre}</td>

            <td>${usuario.correo}</td>

            <td>
                <button class="btn-editar"
                onclick="editarUsuario(${index})">
                    Editar
                </button>
            </td>

            <td>
                <button class="btn-eliminar"
                onclick="eliminarUsuario(${index})">
                    Eliminar
                </button>
            </td>

        </tr>
        `;
    });
}

// EDITAR USUARIO

function editarUsuario(index){

    let nuevoNombre = prompt(
        "Editar nombre",
        usuarios[index].nombre
    );

    let nuevoCorreo = prompt(
        "Editar correo",
        usuarios[index].correo
    );

    if(nuevoNombre != null && nuevoCorreo != null){

        usuarios[index].nombre = nuevoNombre;

        usuarios[index].correo = nuevoCorreo;

        mostrarUsuarios();
    }
}

// ELIMINAR USUARIO

function eliminarUsuario(index){

    usuarios.splice(index,1);

    mostrarUsuarios();
}