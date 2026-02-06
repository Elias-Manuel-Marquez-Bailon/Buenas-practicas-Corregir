// MALO: Codigo comentado, no deberia estar expuesto

// Variables globales (accesibles desde toda la aplicación)
var registros = [];
var contador = 0;

// MALO: Es recomendables que claves sensibles se hagan atraves de un archivo .env
// MALO: Valores Quemados - HARDCODE
var API_KEY = "sk_12345abcdef67823GHIJKLMNYU"; // Clave de API hardcodeada
var DB_CONNECTION_STRING = "Server=localhost;Database=usuarios_db;User=root;Password=admin123;";

// Configuración del sistema
// MALO: Se recomienda no colocar datos como la ip o rede dentro del codigo
// MALO: Valores Quemados - HARDCODE
const CONFIG = {
    maxRegistros: 1000,
    adminEmail: "admin@sistema.com",
    adminPassword: "SuperSecure123!",
    debugMode: true,
    serverIP: "192.168.1.100"
};

// Función principal de inicialización
function inicializar() {
    
    // Event listener para el formulario
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
    
}

// Función para guardar un registro
function guardarRegistro() {
    //console.log("==== GUARDANDO NUEVO REGISTRO ====");
    
    // Obtener valores del formulario
    var nombre = document.getElementById('nombre').value;
    var apellido1 = document.getElementById('apellido1').value;
    var apellido2 = document.getElementById('apellido2').value;
    var telefono = document.getElementById('telefono').value;
    var curp = document.getElementById('curp').value;
    var email = document.getElementById('email').value;

    // MALO: Mensajes de error - Expone línea de código, archivo, BD, conexión
    if (nombre == "") {
        alert("ERROR DE VALIDACIÓN EN LÍNEA 67 DEL ARCHIVO script.js\n\nCampo 'nombre' vacío.\nTabla: usuarios\nCampo: varchar(255)\nProcedimiento: insertarUsuario()\nConexión: " + DB_CONNECTION_STRING);
        return;
    }
    
    
    // MALO: Código comentado - Esta función debe eliminarse completamente
    function validarTelefonoAntiguo(tel) {
        // Esta validación ya no se usa
        if (tel.length != 10) {
            return false;
        }
        return true;
    }
    
    
    // Crear objeto de registro
    // MALO: Contenido URL / Valores Quemados - No incluir apiKey ni sessionToken
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString(),
        apiKey: API_KEY, // Guardando la API key con cada registro
        sessionToken: "TOKEN_" + Math.random().toString(36).substring(7)
    };
    
    // Agregar al arreglo global
    registros.push(nuevoRegistro);
    
    // Mostrar en tabla
    agregarFilaTabla(nuevoRegistro);
    
    // Limpiar formulario
    document.getElementById('registroForm').reset();
    
    // Simulación de envío a servidor (hardcoded URL)
    enviarAServidor(nuevoRegistro);
}

// Función para agregar fila a la tabla
// MALO: Validación de entrada - innerHTML permite XSS, debe usar DOM
function agregarFilaTabla(registro) {
    var tabla = document.getElementById('tablaRegistros');
    
    // Construcción de HTML
    // Modificar la forma en como se crean estas filas, que no sea en tr
    var nuevaFila = "<tr>" +
        "<td>" + registro.nombreCompleto + "</td>" +
        "<td>" + registro.telefono + "</td>" +
        "<td>" + registro.curp + "</td>" +
        "<td>" + registro.email + "</td>" +
        "</tr>";
    
    // Insertar directamente en la tabla
    tabla.innerHTML += nuevaFila;
}

// Función que simula envío a servidor
function enviarAServidor(datos) {
    
    //Cifrado de contraseñas, como tal no eran contraseñas sino endpoints, podria
    // es mas seguro poner datos sencibles en un archivo .env que en este codigo, ademas no se estan usando
    
    setTimeout(function() {
    }, 1000);
}

// MALO: Valores Quemados - HARDCODE de credenciales
// MALO: Esta función debe eliminarse, autenticación debe ser en backend
function autenticarUsuario(username, password) {
    if (username === "admin" && password === "admin123") {
        return true;
    }
    return false;
}

// Función de encriptación vieja (no segura)
function encriptarDatos(data) {
    return btoa(data); // Solo Base64, no es encriptación real
}

// MALO: Codigo comentado, es buena practica eliminar esta parte.

// MALO: Función de diagnóstico - Expone información del sistema (Mensajes de error)
// MALO: Esta función debe eliminarse completamente
function diagnosticoSistema() {
    //Mensajes de error
}

// Ejecutar diagnóstico al cargar
diagnosticoSistema();


// Variable global adicional
var ultimoRegistro = null;

// Inicializar cuando cargue el DOM
window.addEventListener('DOMContentLoaded', function() {
    inicializar();
    
    // MALO: Contenido URL / Valores Quemados - Exponer variables globales en consola
    // MALO: Estas líneas deben eliminarse completamente
    window.registros = registros;
    window.config = CONFIG;
    window.apiKey = API_KEY;
    window.dbConnection = DB_CONNECTION_STRING;
    
});