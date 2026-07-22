import { useState } from 'react';

function AlbumCard({ album, alSeleccionar }) {
  // Estado local para capturar si el mouse está encima o no
  const [isHovered, setIsHovered] = useState(false);

  // Estilos dinámicos para el efecto de movimiento
  const cardStyle = {
    transform: isHovered ? 'translateY(-10px) scale(1.03)' : 'translateY(0) scale(1)',
    boxShadow: isHovered ? '0 12px 24px rgba(0,0,0,0.2)' : '0 4px 6px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease-in-out',
    cursor: 'pointer'
  };

  return (
    <div 
      className="card h-100 border-0 rounded-3 overflow-hidden" 
      style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ height: '260px', overflow: 'hidden' }}>
        <img 
          src={album.imagen} 
          className="w-100 h-100" 
          alt={album.nombre} 
          style={{ 
            objectFit: 'cover',
            transform: isHovered ? 'scale(1.08)' : 'scale(1)',
            transition: 'transform 0.5s ease'
          }}
        />
      </div>
      <div className="card-body d-flex flex-column text-center bg-white">
        <h5 className="card-title fw-bold text-dark mb-1">{album.nombre}</h5>
        <span className="badge bg-dark mx-auto mb-3 px-3 py-2 rounded-pill small">Año: {album.año}</span>
        <button 
          className="btn btn-outline-dark mt-auto w-100 text-uppercase fw-semibold btn-sm tracking-wide"
          onClick={() => alSeleccionar(album)}
        >
          Más información
        </button>
      </div>
    </div>
  );
}

export default AlbumCard;