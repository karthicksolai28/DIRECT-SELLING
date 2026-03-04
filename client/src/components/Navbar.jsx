import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Navbar as BSNavbar, Nav, Container, Button, Dropdown } from 'react-bootstrap'

const Navbar = () => {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('token')
    navigate('/')
  }

  return (
    <BSNavbar bg="success" variant="dark" expand="lg" sticky="top" className="shadow">
      <Container>
        <BSNavbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <i className="fas fa-leaf me-2"></i>
          FarmDirect
        </BSNavbar.Brand>
        
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/" className="text-white">
              <i className="fas fa-home me-1"></i> Home
            </Nav.Link>
            <Nav.Link as={Link} to="/products" className="text-white">
              <i className="fas fa-shopping-basket me-1"></i> Products
            </Nav.Link>
            
            {user ? (
              <Dropdown align="end">
                <Dropdown.Toggle variant="light" id="user-dropdown">
                  <i className="fas fa-user me-1"></i> {user.name}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item as={Link} to="/dashboard">
                    <i className="fas fa-tachometer-alt me-2"></i> Dashboard
                  </Dropdown.Item>
                  <Dropdown.Item onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt me-2"></i> Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <>
                <Button 
                  as={Link} 
                  to="/login" 
                  variant="outline-light" 
                  className="me-2"
                >
                  <i className="fas fa-sign-in-alt me-1"></i> Login
                </Button>
                <Button 
                  as={Link} 
                  to="/register" 
                  variant="warning"
                >
                  <i className="fas fa-user-plus me-1"></i> Register
                </Button>
              </>
            )}
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  )
}

export default Navbar
