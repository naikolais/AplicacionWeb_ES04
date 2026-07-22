function Header() {
  return (
    <header className="bg-dark text-white text-center py-5 shadow-sm" style={{
      backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("https://images.genius.com/83592182283e3ff1f9e29a997a3a60a0.1000x1000x1.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div className="container py-4">
        <h1 className="display-4 fw-bold text-uppercase tracking-wider">El Canserbero</h1>
        <p className="lead fs-5 text-muted-light">Homenaje a la lírica y el legado de Tyrone González</p>
      </div>
    </header>
  );
}

export default Header;