import { useState, useEffect } from 'react';
import Header from './components/Header';
import ListaAlbumes from './components/ListaAlbumes';
import DetalleAlbum from './components/DetalleAlbum';
import Footer from './components/Footer';

// src/App.jsx

const infoAlbumes = [
  {
    id: 1,
    nombre: "Vida",
    año: "2010",
    genero: "Rap Consciente",
    imagen: "/img/vida.jpg", // <-- Ruta local limpia
    descripcion: "Es el primer álbum de estudio oficial como solista. Consagró su estilo existencialista centrado en la naturaleza humana, la búsqueda de la felicidad, el desamor y profundas reflexiones sociales.",
    detalles: [
      "Grabado de manera independiente en Maracay, Venezuela.",
      "Líricas enfocadas en la luz, la esperanza y el cuestionamiento ético.",
      "Contiene himnos generacionales de la cultura Hip Hop latina."
    ],
    tracks: "Pensando en ti, ¿Y la felicidad qué?, Perdiendo el tiempo"
  },
  {
    id: 2,
    nombre: "Muerte",
    año: "2012",
    genero: "Hardcore / Dark Rap",
    imagen: "/img/muerte.jpg",
    descripcion: "La contraparte conceptual directa de 'Vida'. Se caracteriza por una atmósfera sombría, beats crudos, historias trágicas y un fuerte descargo de rabia y desilusión hacia la traición y la sociedad.",
    detalles: [
      "Considerado unánimemente una obra cumbre de la historia del rap en español.",
      "Explora temas tabú como la venganza, el infierno personal y el destino.",
      "Marcó el pico de su complejidad poética y uso de metáforas oscuras."
    ],
    tracks: "C'est la mort, Jeremías 17:5, Es épico, Maquiavélico"
  },
  {
    id: 3,
    nombre: "Apa & Can",
    año: "2013",
    genero: "Boom Bap Clásico",
    imagen: "/img/apaycan.jpg", 
    descripcion: "Un proyecto colaborativo de primer nivel junto al rapero Apache. Diseñado para rescatar los ritmos puros del Hip Hop tradicional, combinando la agilidad verbal y la crítica social de ambos artistas.",
    detalles: [
      "Unió a dos de las mayores potencias del rap venezolano de la época.",
      "Destaca por un sonido dinámico, ritmos bailables pero con letras pesadas.",
      "Acompañado de videos musicales icónicos grabados en comunidades locales."
    ],
    tracks: "Ready, Stop, Stupid Love Story, Level"
  }
];

function App() {
  const [albumSeleccionado, setAlbumSeleccionado] = useState(() => {
    const guardado = localStorage.getItem('ultimoAlbum');
    return guardado ? JSON.parse(guardado) : infoAlbumes[0];
  });

  useEffect(() => {
    if (albumSeleccionado) {
      localStorage.setItem('ultimoAlbum', JSON.stringify(albumSeleccionado));
    }
  }, [albumSeleccionado]);

  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      <Header />
      <main className="container my-5 flex-grow-1">
        <h2 className="text-center mb-4 text-dark fw-bold">Discografía Esencial</h2>
        <ListaAlbumes albumes={infoAlbumes} alSeleccionar={setAlbumSeleccionado} />
        <hr className="my-5" />
        {albumSeleccionado && <DetalleAlbum album={albumSeleccionado} />}
      </main>
      <Footer />
    </div>
  );
}

export default App;