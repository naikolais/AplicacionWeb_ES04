# 🎵 Aplicación Web SPA - Canserbero (Discografía Esencial)

Esta es una Single Page Application (SPA) desarrollada con **React**, **Vite** y **Bootstrap**, enfocada en la discografía del exponente del rap latinoamericano **Canserbero** (Tyrone González).

El proyecto permite explorar sus álbumes icónicos (*Vida*, *Muerte*, *Apa & Can*), consultar detalles de cada obra sin recargar la página y mantener la última selección guardada en el navegador mediante `localStorage`.

---

## 🛠️ Tecnologías Utilizadas

* **React 19** - Librería para la interfaz de usuario.
* **Vite 8** - Entorno de desarrollo rápido.
* **Bootstrap 5.3** - Framework CSS para diseño responsivo.
* **JavaScript (ES6+)** - Lógica y persistencia de datos.

---

## 📂 Estructura del Proyecto

```text
AplicacionWeb_ES04/
├── public/
│   └── img/                 # Imágenes locales de los álbumes
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Banner e identidad principal
│   │   ├── ListaAlbumes.jsx # Renderiza la grilla de tarjetas
│   │   ├── AlbumCard.jsx    # Tarjeta interactiva por álbum
│   │   ├── DetalleAlbum.jsx # Vista inferior con detalle extendido
│   │   └── Footer.jsx       # Lista de integrantes del grupo
│   ├── App.jsx              # Estado global y localStorage
│   ├── main.jsx             # Punto de entrada de React e importación de Bootstrap
│   └── index.css            # Estilos globales
└── package.json             # Dependencias del proyecto