import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'

const Footer = () => {
  return (
    <footer className="mt-5">
      <Container>
        <Row>
          <Col md={4} className="mb-4">
            <h5 className="text-white mb-3">
              <i className="fas fa-leaf me-2"></i>FarmDirect
            </h5>
            <p className="text-white-50">
              Connecting farmers directly with consumers for fresh, organic produce and sustainable agriculture.
            </p>
            <div className="social-icons">
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" aria-label="LinkedIn">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </Col>
          
          <Col md={4} className="mb-4">
            <h5 className="text-white mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/" className="text-white-50 text-decoration-none">
                  <i className="fas fa-home me-2"></i> Home
                </a>
              </li>
              <li className="mb-2">
                <a href="/products" className="text-white-50 text-decoration-none">
                  <i className="fas fa-shopping-basket me-2"></i> Products
                </a>
              </li>
              <li className="mb-2">
                <a href="/dashboard" className="text-white-50 text-decoration-none">
                  <i className="fas fa-tachometer-alt me-2"></i> Dashboard
                </a>
              </li>
              <li className="mb-2">
                <a href="/about" className="text-white-50 text-decoration-none">
                  <i className="fas fa-info-circle me-2"></i> About Us
                </a>
              </li>
            </ul>
          </Col>
          
          <Col md={4} className="mb-4">
            <h5 className="text-white mb-3">Contact Info</h5>
            <ul className="list-unstyled text-white-50">
              <li className="mb-2">
                <i className="fas fa-map-marker-alt me-2"></i>
                123 Farm Road, Countryside, State 12345
              </li>
              <li className="mb-2">
                <i className="fas fa-phone me-2"></i>
                +1 (555) 123-4567
              </li>
              <li className="mb-2">
                <i className="fas fa-envelope me-2"></i>
                info@farmdirect.com
              </li>
              <li className="mb-2">
                <i className="fas fa-clock me-2"></i>
                Mon-Sat: 9AM-6PM
              </li>
            </ul>
          </Col>
        </Row>
        
        <hr className="bg-white-50" />
        
        <Row>
          <Col className="text-center">
            <p className="text-white-50 mb-0">
              &copy; 2024 FarmDirect. All rights reserved. | 
              <a href="#" className="text-white-50 text-decoration-none ms-1">Privacy Policy</a> | 
              <a href="#" className="text-white-50 text-decoration-none ms-1">Terms of Service</a>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
