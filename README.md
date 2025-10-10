🛍️ Proyecto Final React - E-commerce
📘 Descripción

Aplicación web tipo e-commerce desarrollada en React como entrega final del curso.
Permite visualizar productos, filtrarlos por categoría, ver el detalle de cada uno, agregarlos al carrito y completar la compra mediante un formulario conectado con Firebase Firestore.

🚀 Funcionalidades

Listado dinámico de productos desde Firestore (items)

Filtro por categorías

Detalle de producto con selector de cantidad

Carrito global con Context API (agregar, eliminar, vaciar)

Checkout con validación de datos y registro de órdenes (orders)

Navegación SPA con React Router

Estilos con React Bootstrap

Render condicional de loaders y mensajes vacíos

🧩 Tecnologías utilizadas

React + Vite

React Router DOM

React Bootstrap

Firebase / Firestore

Context API

🗂️ Estructura principal

src/
├─ components/
│ ├─ Navbar.jsx
│ ├─ ItemListContainer.jsx
│ ├─ ItemList.jsx
│ ├─ ItemDetailContainer.jsx
│ ├─ ItemDetail.jsx
│ ├─ ItemCount.jsx
│ ├─ CartWidget.jsx
│ ├─ CartModal.jsx
│ ├─ CheckoutForm.jsx
│ └─ ErrorBoundary.jsx
├─ pages/
│ ├─ Cart.jsx
│ └─ Checkout.jsx
├─ contexts/CartContext.jsx
├─ lib/api.js
├─ firebase/config.js
├─ firebase/db.js
└─ App.jsx

☁️ Base de datos Firestore

Colección items: productos del catálogo

Colección orders: órdenes generadas por los usuarios

Ejemplo de documento en items:
{
name: "PlayStation 5",
category: "consola",
description: "Consola de nueva generación",
price: 450000,
image: "https://link-a-la-imagen.jpg
",
stock: 10
}

👨‍💻 Autor

Jesús Vargas Sánchez
Proyecto final - Curso de React JS - Comision 94235