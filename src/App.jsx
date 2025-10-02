import React from "react";

const autos = [
  { nombre: "Toyota Corolla 2024", precio: "$350,000 MXN", tipo: "Sedán", status: "disponible", image: "https://s3-us-west-2.amazonaws.com/my-car-mexico/modelos/0fa156f4/1-(5).webp" },
  { nombre: "Honda Civic 2023", precio: "$420,000 MXN", tipo: "Sedán", status: "disponible", image: "https://images.hgmsites.net/med/2023-honda-civic-sdn_100862114_m.jpg" },
  { nombre: "Mazda CX-5 2024", precio: "$580,000 MXN", tipo: "SUV", status: "disponible", image: "https://www.mazda.mx/siteassets/mazda-mx/mycos-2025/mazda-cx-5/vlp/tarjetas/mazda-mexico-cx-5-vlp-versiones-s-grand-touring-v1.png" },
  { nombre: "Chevrolet Silverado 2023", precio: "$750,000 MXN", tipo: "Pick-Up", status: "disponible", image: "https://mundomotorescr.com/wp-content/uploads/2021/12/Chevrolet-Silverado-electrico-saldra-a-fines-del-2023.jpg" },
  { nombre: "Nissan Versa 2024", precio: "$310,000 MXN", tipo: "Sedán", status: "disponible", image: "https://www.nissantijuana.com.mx/static/agency-go-virtual/Nissan/Versa/2024/Exterior-4.jpg" },
  { nombre: "KIA Sportage 2024", precio: "$560,000 MXN", tipo: "SUV", status: "disponible", image: "https://www.nissantijuana.com.mx/static/agency-go-virtual/Nissan/Versa/2024/Exterior-4.jpg" },
];

function Navbar() {
  React.useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector(".navbar");
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top bg-transparent w-100"
      style={{ zIndex: 1000 }}>
      <div className="container-fluid">
        <div className="row w-100 align-items-center text-center">
          <div className="col-4 text-start">
            <ul className="navbar-nav d-flex flex-row">
              <li className="nav-item mx-2"><a className="nav-link active" href="/">Autos</a></li>
              <li className="nav-item mx-2"><a className="nav-link" href="/">Financiamiento</a></li>
              <li className="nav-item mx-2"><a className="nav-link" href="/">Promociones</a></li>
              <li className="nav-item mx-2"><a className="nav-link" href="/">Contacto</a></li>
            </ul>
          </div>
          <div className="col-4">
            <a className="navbar-brand fw-bold text-warning" href="/">
              Venta Autos
            </a>
          </div>
          <div className="col-4 text-end">
            <a href="/" className="text-white fs-4">
              <i className="bi bi-person-circle"></i>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Carousel() {
  return (
    <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src="https://norisk.mx/wp-content/uploads/2020/06/motores-Nissan-para-Nissan-Skyline.jpg" className="d-block w-100" alt="Auto 1" />
        </div>
        <div className="carousel-item">
          <img src="https://www.kia.com/content/dam/kwcms/mx/es/images/showroom/2024/sonet-2024-second/exterior/kia_showroom-big-image-sonet-1-w.jpg" className="d-block w-100" alt="Auto 2" />
        </div>
        <div className="carousel-item">
          <img src="https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/portable-navigation/vehiculos-selector/suvs/Traverse.jpg?imwidth=1200" className="d-block w-100" alt="Auto 3" />
        </div>
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

function AutoList() {
  return (
    <div className="row mt-4">
      {autos.map((auto, idx) => (
        <div className="col-md-4 mb-3" key={idx}>
          <div className="card h-100 shadow">
            <img src={auto.image} className="card-img-top"
              alt={auto.nombre} style={{ height: "250px", objectFit: "cover" }} />
            <div className="card-body">
              <h5 className="card-title">{auto.nombre}</h5>
              <p className="card-text"><strong>Precio:</strong> {auto.precio}</p>
              <p className="card-text"><strong>Tipo:</strong> {auto.tipo}</p>
              <a href="/" className="btn btn-warning w-100">Ver más</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function App() {
  return (
    <div>
      <Navbar />
      <Carousel />
      <div className="container mt-4">
        <h1 className="text-center">Bienvenido a Venta Autos</h1>
        <p className="text-center">Encuentra tu auto ideal con React y Bootstrap</p>
        <h2 className="mt-4">Autos Disponibles</h2>
        <AutoList />
      </div>
    </div>
  );
}

export default App;