//En construccion
function endesarrollo() {
  const botonesSoon = document.querySelectorAll('[data-soon="true"]');
  botonesSoon.forEach(boton => {
    boton.addEventListener('click', () => {
      alert('🚧 Esta área está en construcción');
    });
  });
}
endesarrollo();
//Adiciona cantidad en los items de gestion

const items = document.querySelectorAll('.item-producto-gestion');
items.forEach(item => {
  const btnMas = item.querySelector('button:last-child');
  const btnMenos = item.querySelector('button:first-child');
  const cantidadSpan = item.querySelector('.cantidad');
  const precioSpan = item.querySelector('.precio');

  let cantidad = parseInt(cantidadSpan.textContent);
  const precio = parseInt(precioSpan.textContent.replace(/\D/g, ''));

  btnMas.addEventListener('click', () => {
    cantidad++;
    cantidadSpan.textContent = cantidad;
    actualizarTotal();
  });

  btnMenos.addEventListener('click', () => {
    if (cantidad > 0) {
      cantidad--;
      cantidadSpan.textContent = cantidad;
      actualizarTotal();
    }
  });
});

//Calcula el total de los productos de gestion

function actualizarTotal() {
  let total = 0;
  document.querySelectorAll('.item-producto-gestion').forEach(item => {
    const cantidad = parseInt(item.querySelector('.cantidad').textContent);
    const precio = parseInt(item.querySelector('.precio').textContent.replace(/\D/g, ''));

    total += cantidad * precio;
  });

  document.querySelector('.total strong').textContent = `$${total.toLocaleString()}`;
}

// INVENTARIO MYSQL

const tablaProductos = document.getElementById("tablaProductos");

console.log("Tabla encontrada:", tablaProductos);

if (tablaProductos) {

  fetch("obtener_productos.php")
    .then(response => response.json())
    .then(productos => {

      tablaProductos.innerHTML = "";

      productos.forEach(producto => {

        let estado = "";
        let claseEstado = "";

        if (producto.stock_actual < 5) {
          estado = "Bajo";
          claseEstado = "estado-bajo";
        }
        else if (producto.stock_actual <= 15) {
          estado = "OK";
          claseEstado = "estado-ok";
        }
        else {
          estado = "Alto";
          claseEstado = "estado-alto";
        }

        tablaProductos.innerHTML += `
         <tr data-id="${producto.id_producto}">
            <td>${producto.nombre}</td>
            <td>${producto.stock_actual}</td>
            <td>Actual</td>
            <td class="${claseEstado}">
              ${estado}
            </td>
            <td>
              <button class="btn-pequeno">
                Ajustar
              </button>
              <input  
                type="number"
                class="esconderInput"
                value="${producto.stock_actual}">
            </td>
          </tr>
        `;
      });
      const botones = document.querySelectorAll('.btn-pequeno');

botones.forEach(boton => {

  boton.addEventListener('click', () => {

    const fila = boton.closest('tr');

    const input =
      fila.querySelector('input');

    input.style.display = "block";

    input.focus();

  });

  //Guardar en mysql
  const inputs =
  document.querySelectorAll('.esconderInput');

inputs.forEach(input => {

  input.addEventListener('keydown', (event) => {

    if(event.key === "Enter") {

      const fila =
        input.closest('tr');

      const idProducto =
        fila.dataset.id;

      fetch("actualizar_stock.php", {

        method: "POST",

        headers: {
          "Content-Type":
          "application/x-www-form-urlencoded"
        },

        body:
        `id_producto=${idProducto}&stock=${input.value}`

      })
      .then(response => response.text())
      .then(data => {

        console.log(data);

        location.reload();

      });

    }

  });

});

});

    })
    .catch(error => {
      console.error(error);
    });

}

// LOGIN MYSQL

const form = document.querySelector('.form-login');

if (form) {

  form.addEventListener('submit', async (event) => {

    event.preventDefault();

    const usuario = document.getElementById('usuario').value.trim();
    const contrasena = document.getElementById('contrasena').value.trim();

    if (usuario === "" || contrasena === "") {

      alert("⚠️ Debes completar usuario y contraseña");
      return;

    }

    try {

      const respuesta = await fetch("login.php", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          usuario,
          contrasena
        })

      });

      const datos = await respuesta.json();

      if (datos.success) {

        localStorage.setItem(
          "usuario",
          usuario
        );

        alert("✅ Login correcto");

        window.location.href = "dashboard.html";

      } else {

        alert("❌ Usuario o contraseña incorrectos");

      }

    } catch (error) {

      console.error(error);

      alert("Error al conectar con el servidor");

    }

  });

}

// nombre usuario

const bienvenida =
document.getElementById("bienvenida");

if (bienvenida) {

  const usuario =
  localStorage.getItem("usuario");

  if (usuario) {

    bienvenida.textContent =
    "Bienvenido " + usuario;

  }

}

// cerrar sesion
const btnLogout =
document.getElementById("btnLogout");

if (btnLogout) {

  btnLogout.addEventListener(
    "click",
    () => {

      localStorage.clear();

      window.location.href =
      "index.html";

    }
  );

}

//divicion
if (
  document.getElementById('totalAsignado') &&
  document.getElementById('totalEquipo') &&
  document.getElementById('faltante')
) {

document.addEventListener('DOMContentLoaded', () => {

  const productos = document.querySelectorAll('.producto-item');
  const jugadores = document.querySelectorAll('.jugador');

  const totalAsignadoEl = document.getElementById('totalAsignado');
  const totalEquipoEl = document.getElementById('totalEquipo');
  const faltanteEl = document.getElementById('faltante');

  let jugadorActual = null;
  let totalEquipo = 0;

  const jugadoresData = {
    A: { productos: {} },
    B: { productos: {} },
    C: { productos: {} },
    D: { productos: {} }
  };
  

  //  calcula total del equipo
  productos.forEach(producto => {
    const precio = parseInt(producto.dataset.precio);
    const cantidad = parseInt(producto.querySelector('.cantidad').textContent);

    totalEquipo += precio * cantidad;

    // asignar max dinámico al input
    const input = producto.querySelector('.cantidad-input');
    if (input) {
      input.max = cantidad;
    }
  });

 if (totalEquipoEl) {
  totalEquipoEl.textContent = `$${totalEquipo}`;
}

if (faltanteEl) {
  faltanteEl.textContent = `$${totalEquipo}`;
}
  

  //  seleccionar jugador
  jugadores.forEach(btn => {
    btn.addEventListener('click', () => {
      jugadorActual = btn.textContent;

      jugadores.forEach(j => j.classList.remove('activo'));
      btn.classList.add('activo');

      actualizarTotales();
      cargarValoresInputs(); 
    });
  });

  // asignar productos 
 productos.forEach(producto => {
  const input = producto.querySelector('.cantidad-input');

  input.addEventListener('change', () => {
    if (!jugadorActual) {
      alert("Selecciona un jugador primero");
      input.value = 0;
      return;
    }

    const nombreProducto = producto.querySelector('label').textContent;
    const maxDisponible = parseInt(producto.querySelector('.cantidad').textContent);

    const valorAnterior = jugadoresData[jugadorActual].productos[nombreProducto] || 0;
    const nuevoValor = parseInt(input.value);


    const usadoPorOtros = calcularCantidadUsada(nombreProducto) - valorAnterior;

    if (nuevoValor + usadoPorOtros > maxDisponible) {
      alert("No hay suficientes unidades disponibles");
      input.value = valorAnterior;
      return;
    }


    jugadoresData[jugadorActual].productos[nombreProducto] = nuevoValor;

    actualizarTotales();
  });
});

  //  recalcular total del jugador actual
  function calcularTotalJugador(jugador) {
    let total = 0;

    productos.forEach(producto => {
      const nombre = producto.querySelector('label').textContent;
      const precio = parseInt(producto.dataset.precio);

      const cantidad = jugadoresData[jugador].productos[nombre] || 0;

      total += cantidad * precio;
    });

    return total;
  }

  //  actualizar UI
function actualizarTotales() {
  if (!jugadorActual) return;

  const totalJugador = calcularTotalJugador(jugadorActual);
  const totalAsignadoGlobal = calcularTotalAsignadoGlobal();

  totalAsignadoEl.textContent = `$${totalJugador}`;
  faltanteEl.textContent = `$${totalEquipo - totalAsignadoGlobal}`;
}

  // cargar valores al cambiar de jugador
  function cargarValoresInputs() {
    productos.forEach(producto => {
      const input = producto.querySelector('.cantidad-input');
      const nombre = producto.querySelector('label').textContent;

      const valor = jugadoresData[jugadorActual]?.productos[nombre] || 0;

      input.value = valor;
    });
  }

//falta por pagar
function calcularTotalAsignadoGlobal() {
  let total = 0;

  Object.keys(jugadoresData).forEach(jugador => {
    total += calcularTotalJugador(jugador);
  });

  return total;
}

//resta cantidad de productos
function calcularCantidadUsada(nombreProducto) {
  let total = 0;

  Object.keys(jugadoresData).forEach(jugador => {
    total += jugadoresData[jugador].productos[nombreProducto] || 0;
  });

  return total;
}
}); 

}

//Agregar producto inventario
const btnAgregarProducto =
document.getElementById("btnAgregarProducto");

if (btnAgregarProducto) {

  btnAgregarProducto.addEventListener("click", async () => {

    const nombre =
      prompt("Nombre del producto:");

    if (!nombre) return;

    const precio =
      prompt("Precio:");

    if (!precio) return;

    const stock =
      prompt("Stock inicial:");

    if (!stock) return;

    try {

      const respuesta =
      await fetch("agregar_producto.php", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          nombre,
          precio,
          stock
        })

      });

      const datos =
      await respuesta.json();

      if (datos.success) {

        alert("✅ Producto agregado");

        location.reload();

      } else {

        alert("❌ Error al agregar");

      }

    } catch (error) {

      console.error(error);

      alert("Error de conexión");

    }

  });

}

//obtener productos para gestion
const listaProductosGestion =
document.getElementById("listaProductosGestion");

if (listaProductosGestion) {

  fetch("obtener_productos.php")
    .then(response => response.json())
    .then(productos => {

      listaProductosGestion.innerHTML = "";

      productos.forEach(producto => {

        listaProductosGestion.innerHTML += `
          <div
            class="item-producto-gestion"
            data-id="${producto.id_producto}"
            data-precio="${producto.precio}">

            <span>${producto.nombre}</span>

            <div class="controles-cantidad">

              <button class="btnMenos">-</button>

              <span class="cantidad">0</span>

              <button class="btnMas">+</button>

            </div>

            <span class="precio">
              $${producto.precio}
            </span>

          </div>
        `;

      });

      activarBotonesGestion();

    });

}

//botones gestion actualizados
function activarBotonesGestion() {

  const items =
  document.querySelectorAll(".item-producto-gestion");

  items.forEach(item => {

    const btnMas =
    item.querySelector(".btnMas");

    const btnMenos =
    item.querySelector(".btnMenos");

    const cantidad =
    item.querySelector(".cantidad");

    btnMas.addEventListener("click", () => {

      cantidad.textContent =
      parseInt(cantidad.textContent) + 1;

      actualizarTotalGestion();

    });

    btnMenos.addEventListener("click", () => {

      const actual =
      parseInt(cantidad.textContent);

      if (actual > 0) {

        cantidad.textContent =
        actual - 1;

        actualizarTotalGestion();

      }

    });

  });


}

//actualiza productos gestion
function actualizarTotalGestion() {

  let total = 0;

  document
    .querySelectorAll(".item-producto-gestion")
    .forEach(item => {

      const cantidad =
      parseInt(
        item.querySelector(".cantidad")
        .textContent
      );

      const precio =
      parseFloat(
        item.dataset.precio
      );

      total += cantidad * precio;

    });

  document.querySelector(
    ".total strong"
  ).textContent =
  `$${total.toLocaleString()}`;

}

//guardar consumos de gestion en mysql
const btnGuardarConsumo =
document.getElementById(
  "btnGuardarConsumo"
);

if (btnGuardarConsumo) {

  btnGuardarConsumo
  .addEventListener("click",
  async () => {

    const productos = [];

    document
      .querySelectorAll(
        ".item-producto-gestion"
      )
      .forEach(item => {

        const cantidad =
        parseInt(
          item.querySelector(
            ".cantidad"
          ).textContent
        );

        if (cantidad > 0) {

          productos.push({

            id:
            item.dataset.id,

            precio:
            parseFloat(
              item.dataset.precio
            ),

            cantidad

          });

        }

      });

    if (
      productos.length === 0
    ) {

      alert(
        "Selecciona productos"
      );

      return;

    }

    try {

      const respuesta =
      await fetch(
        "guardar_consumo.php",
        {
          method: "POST",

          headers: {
            "Content-Type":
            "application/json"
          },

          body:
          JSON.stringify({
            productos
          })
        }
      );

      const datos =
      await respuesta.json();

      alert(
        datos.mensaje
      );

      location.reload();

    } catch(error) {

      console.error(error);

      alert(
        "Error de conexión"
      );

    }

  });

}

//consultar prodcutos de mysql


const listaConsumos =
document.getElementById("listaConsumos");

if (listaConsumos) {

  fetch("obtener_consumos.php")
    .then(response => response.json())
    .then(datos => {

      document.getElementById(
        "totalConsumos"
      ).textContent =
      `$${Number(datos.total)
      .toLocaleString()}`;

      listaConsumos.innerHTML = "";

      datos.productos.forEach(producto => {

        listaConsumos.innerHTML += `
          <div class="item-producto">

            <span class="cantidad">
              ${producto.cantidad}
            </span>

            <span>
              ${producto.nombre}
            </span>

            <span class="precio">
              $${Number(producto.subtotal)
              .toLocaleString()}
            </span>

          </div>
        `;

      });

    })
    .catch(error => {
      console.error(error);
    });

}

// actualiza total en gestion 
const totalGestion =
document.getElementById("totalGestion");

if (totalGestion) {

  fetch("obtener_total.php")
    .then(r => r.json())
    .then(datos => {

      totalGestion.textContent =
      "$" + datos.total;

    });

}

//obtener ventas
const tablaVentas =
document.getElementById("tablaVentas");

if (tablaVentas) {

  fetch("obtener_ventas.php")
    .then(r => r.json())
    .then(ventas => {

      ventas.forEach(venta => {

        tablaVentas.innerHTML += `
        <tr>
          <td>${venta.id_venta}</td>
          <td>${venta.fecha}</td>
          <td>$${venta.total}</td>
        </tr>
        `;

      });

    });

}
