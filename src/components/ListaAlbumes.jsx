import AlbumCard from './AlbumCard';

function ListaAlbumes({ albumes, alSeleccionar }) {
  return (
    <div className="row g-4 justify-content-center">
      {albumes.map((album) => (
        <div key={album.id} className="col-12 col-md-4">
          <AlbumCard album={album} alSeleccionar={alSeleccionar} />
        </div>
      ))}
    </div>
  );
}

export default ListaAlbumes;