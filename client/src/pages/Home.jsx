import React from 'react'
import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row className="justify-content-center text-center">
            <Col md={10}>
              <h1 className="display-4 fw-bold mb-4">
                <i className="fas fa-leaf me-3"></i>
                FarmDirect
              </h1>
              <p className="lead mb-4">
                Connecting Farmers Directly with Consumers for Fresh, Organic Produce
              </p>
              <p className="mb-5">
                Skip the middleman, get better prices for farmers and fresher products for consumers
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Button as={Link} to="/register" size="lg" className="btn-farmer px-4">
                  <i className="fas fa-user-tie me-2"></i> Join as Farmer
                </Button>
                <Button as={Link} to="/register" size="lg" className="btn-consumer px-4">
                  <i className="fas fa-shopping-cart me-2"></i> Shop as Consumer
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <h2 className="text-center mb-5">Why Choose FarmDirect?</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="feature-card h-100 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div className="feature-icon">
                    <i className="fas fa-handshake"></i>
                  </div>
                  <Card.Title className="fw-bold">Direct Connection</Card.Title>
                  <Card.Text>
                    Connect directly with local farmers, eliminating middlemen and ensuring fair prices for everyone.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4} className="mb-4">
              <Card className="feature-card h-100 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div className="feature-icon">
                    <i className="fas fa-leaf"></i>
                  </div>
                  <Card.Title className="fw-bold">Fresh & Organic</Card.Title>
                  <Card.Text>
                    Get farm-fresh produce delivered directly from the source, ensuring maximum freshness and quality.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4} className="mb-4">
              <Card className="feature-card h-100 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div className="feature-icon">
                    <i className="fas fa-dollar-sign"></i>
                  </div>
                  <Card.Title className="fw-bold">Fair Prices</Card.Title>
                  <Card.Text>
                    Farmers get better prices for their produce while consumers enjoy competitive retail prices.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <Container>
          <Row>
            <Col md={3} className="mb-4">
              <div className="stat-card">
                <div className="stat-number">500+</div>
                <div className="stat-text">Local Farmers</div>
              </div>
            </Col>
            <Col md={3} className="mb-4">
              <div className="stat-card">
                <div className="stat-number">10,000+</div>
                <div className="stat-text">Happy Customers</div>
              </div>
            </Col>
            <Col md={3} className="mb-4">
              <div className="stat-card">
                <div className="stat-number">50+</div>
                <div className="stat-text">Product Categories</div>
              </div>
            </Col>
            <Col md={3} className="mb-4">
              <div className="stat-card">
                <div className="stat-number">100%</div>
                <div className="stat-text">Fresh Guarantee</div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* How It Works Section */}
      <section className="py-5">
        <Container>
          <h2 className="text-center mb-5">How It Works</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="text-center h-100 border-0">
                <Card.Body>
                  <div className="mb-3">
                    <i className="fas fa-user-plus fa-3x text-success"></i>
                  </div>
                  <Card.Title className="fw-bold">1. Register</Card.Title>
                  <Card.Text>
                    Sign up as a farmer or consumer. It's quick, easy, and completely free.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4} className="mb-4">
              <Card className="text-center h-100 border-0">
                <Card.Body>
                  <div className="mb-3">
                    <i className="fas fa-shopping-basket fa-3x text-info"></i>
                  </div>
                  <Card.Title className="fw-bold">2. Browse & List</Card.Title>
                  <Card.Text>
                    Farmers list their products, consumers browse and find the best local produce.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4} className="mb-4">
              <Card className="text-center h-100 border-0">
                <Card.Body>
                  <div className="mb-3">
                    <i className="fas fa-truck fa-3x text-warning"></i>
                  </div>
                  <Card.Title className="fw-bold">3. Connect & Trade</Card.Title>
                  <Card.Text>
                    Direct communication between farmers and consumers for seamless transactions.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="justify-content-center text-center">
            <Col md={8}>
              <h2 className="mb-4">Ready to Join the Farm-to-Table Revolution?</h2>
              <p className="lead mb-4">
                Start connecting with local farmers and consumers today!
              </p>
              <Button as={Link} to="/register" size="lg" className="btn-farmer">
                Get Started Now <i className="fas fa-arrow-right ms-2"></i>
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Home
