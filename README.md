# Desafío 1: Introducción a JavaScript - Tarjeta Dinámica de Producto 💻🛒

Este proyecto corresponde al primer desafío del **Módulo 3** del bootcamp de **Desarrollo Front-End**. El objetivo fundamental de este trabajo práctico fue realizar una primera aproximación al uso de **JavaScript** para manipular elementos del Modelo de Objetos del Documento (DOM) y responder a eventos generados por el usuario.

## 🔗 Revisa aquí

https://ciga25.github.io/m3d1_introjavascript/

## 🎯 Objetivos del Desafío
* **Interacción con el DOM:** Utilizar selectores de JavaScript (`document.querySelector`) para capturar y modificar elementos HTML en tiempo real.
* **Control de Eventos:** Implementar funciones vinculadas a eventos de clic (`onclick`) en botones de la interfaz.
* **Lógica de Programación Básica:** Realizar operaciones aritméticas sencillas (sumas, restas y multiplicaciones) para calcular dinámicamente cantidades y totales a pagar.
* **Sincronización de Datos:** Asegurar que los cambios en el estado de la aplicación (cantidad elegida) se reflejen de inmediato en la UI.

## 🛠️ Tecnologías Utilizadas
* **HTML5:** Marcado semántico para la tarjeta del producto, botones de control e indicadores de precio y total.
* **CSS3:** Estructuración visual mediante Flexbox para el centrado global y el estilo minimalista de la tarjeta.
* **JavaScript:** Lógica encargada de la interactividad de la página.

## 🌟 Características Técnicas e Implementación

### 1. Inicialización Dinámica del Precio
En lugar de escribir el precio directamente en el código HTML, el valor base se define en una constante de JavaScript y se inyecta dinámicamente al cargar el sitio utilizando la propiedad `.innerHTML`:

    const precio = 690000;
    const valor = document.querySelector(".precio-inicial");
    valor.innerHTML = precio;

### 2. Incremento de Cantidad y Recálculo (`sumar()`)
Función que captura el valor numérico actual del contenedor de cantidad, le adiciona una unidad y realiza la multiplicación con el precio base para actualizar de forma simultánea el campo del "Total a pagar".

### 3. Decremento de Cantidad y Recálculo (`restar()`)
Función que realiza el proceso inverso a la suma, descontando una unidad a la cantidad actual y actualizando el monto total en base al nuevo volumen de productos seleccionado.

## 📂 Estructura del Proyecto
```
.
├── index.html          # Estructura base del documento que renderiza la tarjeta del producto (Laptop profesional), los botones interactivos (`+` / `-`) y los contenedores de datos.
└── assets/
    ├── css/
    │   └── styles.css  # Estilos visuales de la interfaz con diseño minimalista oscuro.
    └── js/ 
        └── main.js     # Archivo con la lógica de control, variables y funciones aritméticas del desafío.
        
```

## 🚀 Vista Previa de Uso
1. Abre el archivo `index.html` en cualquier navegador web.
2. Al presionar el botón `+`, verás cómo el contador de cantidad sube y el "Total a pagar" se actualiza automáticamente multiplicando el precio base.
3. Al presionar el botón `-`, la cantidad y el total disminuirán proporcionalmente.

---
*Este proyecto forma parte del proceso de aprendizaje práctico del bootcamp de Desarrollo Front-End - 2026.*