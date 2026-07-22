function DetalleAlbum({ album }) {
  return (
    <section className="bg-white p-4 p-md-5 rounded-4 shadow border-0">
      <div className="row align-items-center">
        <div className="col-12 col-md-4 text-center mb-4 mb-md-0">
          <img 
            src={album.imagen} 
            alt={album.nombre} 
            className="img-fluid rounded-3 shadow-lg" 
            style={{ maxHeight: '320px', width: '100%', objectFit: 'cover' }}
          />
        </div>
        <div className="col-12 col-md-8">
          <div className="d-flex align-items-center gap-2 mb-2">
            <span className="badge bg-danger text-uppercase px-3 py-1.5">{album.genero}</span>
            <span className="text-muted small">Lanzamiento: {album.año}</span>
          </div>
          
          <h3 className="fw-extrabold text-dark mb-3">Álbum Analizado: {album.nombre}</h3>
          
          <p className="text-secondary fs-6 lh-relaxed mb-4">
            {album.descripcion}
          </p>
          
          <h5 className="fw-bold text-dark mb-2 fs-6 text-uppercase tracking-wide">Puntos Clave del Legado:</h5>
          <ul className="text-secondary ps-3 mb-4">
            {album.detalles.map((detalle, index) => (
              <li key={index} className="mb-1.5">{detalle}</li>
            ))}
          </ul>
          
          <div className="p-3 bg-light rounded-3 border-start border-danger border-4">
            <h6 className="fw-bold text-dark mb-1 small text-uppercase">Canciones Imprescindibles:</h6>
            <p className="mb-0 text-muted fst-italic small">{album.tracks}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DetalleAlbum;