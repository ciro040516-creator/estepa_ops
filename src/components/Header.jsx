import Image from 'react-bootstrap/Image';
import LogoEops from '../assets/LogoEops.png';
import '../App.css';

function Header() {
  return (
      <div className='d-flex justify-content-between align-items-center header'>
    <Image 
    src={LogoEops}
    alt='LogoEops' 
    className='logo' />
          <nav className="d-flex justify-content-end nav-header">
            <a href="#home">Inicio</a>
            <a href="#whoweare">Quienes Somos</a>
            <a href="#engineering">Ingenieria</a>
            <a href="#service">Servicios</a>
            <a href="#operations">Operaciones</a>
            <a href="#contact">Contacto</a>
          </nav>
      </div>
  );
}

export default Header;