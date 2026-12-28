import '../App.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from './Form';
import { FaCheck } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";

function Main() {

const handleSubmit = (e) => {
  e.preventDefault();
  alert("Formulario enviado");
};

   return (
      <>

         <Container fluid>
            <Row id='home'>
               <Col md={5} className='textContainer'>
                  <h1>SOLUCIONES INTEGRALES PARA GRANDES DESAFIOS</h1>
                  <div className='text-center'>
                     <p className='containerMini'><FaCheck />Asesoramiento Técnico</p>
                     <p className='containerMini'><FaCheck />Soporte Especializado</p>
                     <p className='containerMini'><FaCheck />Respuesta Especializada</p>
                  </div>
               </Col>
               <Col md={7} className='text-end pe-0'>
                  <img src='/ImgMuestra1.jpg' alt='ImgMuestra1' className='Img1 img-fluid mt-3 mt-md-5' />
               </Col>
            </Row>
         </Container>

         <Container fluid>
            <Row id='whoweare'>
               <Col xs={12} lg={6} className='textContainer'>
                  <h3>Quienes Somos</h3>
                  <p>ESTEPA OPS está integrada por profesionales con más de 10 años de
                     experiencia en el sector industrial, consolidándose como un socio
                     estratégico para industrias, mineras y petroleras.</p>
                  <p>Contamos con la capacidad técnica, la experiencia y los recursos
                     necesarios para el desarrollo, fabricación, reparación y
                     mantenimiento de equipamiento industriales,
                     garantizando altos estándares de calidad, seguridad y confiabilidad.</p>
                  <p>Nuestro compromiso es brindar soluciones innovadoras y eficientes
                     que contribuyan al correcto funcionamiento de los servicios
                     y a la mejora continua de la industria.</p>
               </Col>
               <Col xs={12} lg={6} className="d-flex justify-content-center align-items-center">
                  <img src="./ImgMuestra2.jpg" alt="ImgMuestra2" className='img-fluid rounded' />
               </Col>
            </Row>
         </Container>



         <Container fluid>
            <Row id='engineering'>
               <Col xs={12} lg={7} className='textContainer'>
                  <h3>Ingenieria </h3>
               </Col>
               <Col xs={12} lg={5}>
                  <img src="#" alt="" />
               </Col>
            </Row>
         </Container>

         <Container fluid>
            <Row id='service'>
               <Col xs={12} lg={7} className='textContainer'><h3>Servicios</h3></Col>
               <Col xs={12} lg={5}>
                  <img src="#" alt="" />
               </Col>
            </Row>
         </Container>


         <Container fluid>
            <Row id='operations'>
               <Col xs={12} lg={7} className='textContainer'>
                  <h3>Operaciones</h3>
               </Col>
               <Col xs={12} lg={5}>
                  <img src="#" alt="" />
               </Col>
            </Row>
         </Container>

         <Container fluid>
            <Row id='contact'>
               <Col xs={12} lg={7} className='textContainer'>
                  <h3>Contacto</h3>
                  <p>Estamos para ayudarte: info@estepaops.com</p>

               <Form/>

               </Col>
               <Col xs={12} lg={5} className='d-flex flex-column justify-content-center align-items-center textSecond'>
                  <div className='text-start'>
                     <h4>Bariloche</h4>
                     <p>Tiscornia 1625,</p>
                     <p>Barrio Lera</p>
                     <p>Ver ubicación</p>
                     <p>+54 9 11 3305-0305</p>
                  </div>
               </Col>

               <Col className='d-flex justify-content-center align-items-center iconColor'>

                  <a href="https://wa.me/5491133050305?text=urlencodedtext" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
                  <FaFacebook />
                  <FaEnvelope />
                  <FaInstagram />
               </Col>
            </Row>
         </Container>

      </>
   );
}

export default Main;

