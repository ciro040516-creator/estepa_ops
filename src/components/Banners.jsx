
import { Container, Row, Col } from 'react-bootstrap';
import '../App.css';

const Banner = () => {
  const metricas = [
    { numero: '+10', texto: 'AÑOS DE EXPERIENCIA' },
    { numero: '+500', texto: 'EQUIPOS INTERVENIDOS' },
    { numero: '24/7', texto: 'RESPUESTA TÉNICA' },
    { numero: '100%', texto: 'TRAZABILIDAD' }
  ];

  return (
    <section className="banner-metricas">
      <Container>
        <Row className="text-center g-3">
          {metricas.map((item, index) => (
            <Col key={index} xs={6} md={3}>
              <h6 className="fw-bold fs-6">{item.numero}</h6>
              <p className="text-light fs-6">{item.texto}</p>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Banner;