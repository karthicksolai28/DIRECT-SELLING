import React, { useState } from 'react'
import { Container, Row, Col, Card, Button, Nav, Tab, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const user = {
    name: 'John Doe',
    type: 'farmer',
    email: 'john@example.com',
    phone: '+1 234 567 8900',
    location: 'Farm Valley, State'
  }

  const stats = {
    totalProducts: 12,
    activeOrders: 5,
    totalRevenue: 2500,
    customerRating: 4.8
  }

  const products = [
    { id: 1, name: 'Fresh Tomatoes', category: 'Vegetables', price: 2.50, stock: 50, status: 'Available' },
    { id: 2, name: 'Sweet Corn', category: 'Vegetables', price: 1.80, stock: 30, status: 'Available' },
    { id: 3, name: 'Fresh Apples', category: 'Fruits', price: 3.00, stock: 0, status: 'Out of Stock' },
    { id: 4, name: 'Organic Honey', category: 'Dairy', price: 8.00, stock: 15, status: 'Available' }
  ]

  const orders = [
    { id: 1, customer: 'Jane Smith', product: 'Fresh Tomatoes', quantity: 5, total: 12.50, status: 'Pending' },
    { id: 2, customer: 'Bob Johnson', product: 'Sweet Corn', quantity: 10, total: 18.00, status: 'Confirmed' },
    { id: 3, customer: 'Alice Brown', product: 'Organic Honey', quantity: 2, total: 16.00, status: 'Delivered' }
  ]

  return (
    <>
      <div className="dashboard-header">
        <Container>
          <Row className="align-items-center">
            <Col>
              <h1 className="mb-0">
                <i className="fas fa-tachometer-alt me-2"></i>
                Dashboard
              </h1>
              <p className="mb-0">Welcome back, {user.name}!</p>
            </Col>
            <Col className="text-end">
              <Button variant="light" className="me-2">
                <i className="fas fa-cog me-1"></i> Settings
              </Button>
              <Button variant="warning">
                <i className="fas fa-sign-out-alt me-1"></i> Logout
              </Button>
            </Col>
          </Row>
        </Container>
      </div>

      <Container className="py-4">
        <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
          <Row>
            <Col md={3}>
              <Nav variant="pills" className="flex-column">
                <Nav.Item>
                  <Nav.Link eventKey="overview">
                    <i className="fas fa-chart-line me-2"></i> Overview
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="products">
                    <i className="fas fa-box me-2"></i> My Products
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="orders">
                    <i className="fas fa-shopping-cart me-2"></i> Orders
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="profile">
                    <i className="fas fa-user me-2"></i> Profile
                  </Nav.Link>
                </Nav.Item>
              </Nav>
            </Col>

            <Col md={9}>
              <Tab.Content>
                <Tab.Pane eventKey="overview">
                  <h2 className="mb-4">Overview</h2>
                  
                  <div className="quick-stats">
                    <Card className="quick-stat-card">
                      <Card.Body>
                        <i className="fas fa-box fa-2x text-success mb-3"></i>
                        <h3>{stats.totalProducts}</h3>
                        <p className="text-muted">Total Products</p>
                      </Card.Body>
                    </Card>

                    <Card className="quick-stat-card">
                      <Card.Body>
                        <i className="fas fa-shopping-cart fa-2x text-info mb-3"></i>
                        <h3>{stats.activeOrders}</h3>
                        <p className="text-muted">Active Orders</p>
                      </Card.Body>
                    </Card>

                    <Card className="quick-stat-card">
                      <Card.Body>
                        <i className="fas fa-dollar-sign fa-2x text-warning mb-3"></i>
                        <h3>${stats.totalRevenue}</h3>
                        <p className="text-muted">Total Revenue</p>
                      </Card.Body>
                    </Card>

                    <Card className="quick-stat-card">
                      <Card.Body>
                        <i className="fas fa-star fa-2x text-primary mb-3"></i>
                        <h3>{stats.customerRating}</h3>
                        <p className="text-muted">Customer Rating</p>
                      </Card.Body>
                    </Card>
                  </div>

                  <Row>
                    <Col md={6}>
                      <Card className="mb-4">
                        <Card.Header>
                          <h5 className="mb-0">Recent Orders</h5>
                        </Card.Header>
                        <Card.Body>
                          {orders.slice(0, 3).map(order => (
                            <div key={order.id} className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                              <div>
                                <strong>{order.customer}</strong>
                                <br />
                                <small className="text-muted">{order.product}</small>
                              </div>
                              <div className="text-end">
                                <strong>${order.total}</strong>
                                <br />
                                <span className={`badge bg-${order.status === 'Delivered' ? 'success' : order.status === 'Confirmed' ? 'info' : 'warning'}`}>
                                  {order.status}
                                </span>
                              </div>
                            </div>
                          ))}
                        </Card.Body>
                      </Card>
                    </Col>

                    <Col md={6}>
                      <Card className="mb-4">
                        <Card.Header>
                          <h5 className="mb-0">Quick Actions</h5>
                        </Card.Header>
                        <Card.Body>
                          <div className="d-grid gap-2">
                            <Button variant="success">
                              <i className="fas fa-plus me-2"></i> Add New Product
                            </Button>
                            <Button variant="info">
                              <i className="fas fa-chart-bar me-2"></i> View Analytics
                            </Button>
                            <Button variant="warning">
                              <i className="fas fa-bullhorn me-2"></i> Promote Products
                            </Button>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>
                </Tab.Pane>

                <Tab.Pane eventKey="products">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="mb-0">My Products</h2>
                    <Button variant="success">
                      <i className="fas fa-plus me-2"></i> Add Product
                    </Button>
                  </div>

                  <Card>
                    <Card.Body>
                      <Table responsive>
                        <thead>
                          <tr>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.map(product => (
                            <tr key={product.id}>
                              <td>{product.name}</td>
                              <td>{product.category}</td>
                              <td>${product.price}</td>
                              <td>{product.stock}</td>
                              <td>
                                <span className={`badge bg-${product.status === 'Available' ? 'success' : 'danger'}`}>
                                  {product.status}
                                </span>
                              </td>
                              <td>
                                <Button variant="outline-primary" size="sm" className="me-2">
                                  <i className="fas fa-edit"></i>
                                </Button>
                                <Button variant="outline-danger" size="sm">
                                  <i className="fas fa-trash"></i>
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </Card.Body>
                  </Card>
                </Tab.Pane>

                <Tab.Pane eventKey="orders">
                  <h2 className="mb-4">Orders</h2>

                  <Card>
                    <Card.Body>
                      <Table responsive>
                        <thead>
                          <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders.map(order => (
                            <tr key={order.id}>
                              <td>#{order.id}</td>
                              <td>{order.customer}</td>
                              <td>{order.product}</td>
                              <td>{order.quantity}</td>
                              <td>${order.total}</td>
                              <td>
                                <span className={`badge bg-${order.status === 'Delivered' ? 'success' : order.status === 'Confirmed' ? 'info' : 'warning'}`}>
                                  {order.status}
                                </span>
                              </td>
                              <td>
                                <Button variant="outline-primary" size="sm" className="me-2">
                                  <i className="fas fa-eye"></i>
                                </Button>
                                <Button variant="outline-success" size="sm">
                                  <i className="fas fa-check"></i>
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </Card.Body>
                  </Card>
                </Tab.Pane>

                <Tab.Pane eventKey="profile">
                  <h2 className="mb-4">Profile Information</h2>

                  <Row>
                    <Col md={6}>
                      <Card>
                        <Card.Header>
                          <h5 className="mb-0">Personal Information</h5>
                        </Card.Header>
                        <Card.Body>
                          <Table borderless>
                            <tbody>
                              <tr>
                                <td><strong>Name:</strong></td>
                                <td>{user.name}</td>
                              </tr>
                              <tr>
                                <td><strong>Email:</strong></td>
                                <td>{user.email}</td>
                              </tr>
                              <tr>
                                <td><strong>Phone:</strong></td>
                                <td>{user.phone}</td>
                              </tr>
                              <tr>
                                <td><strong>Location:</strong></td>
                                <td>{user.location}</td>
                              </tr>
                              <tr>
                                <td><strong>Account Type:</strong></td>
                                <td>
                                  <span className="badge bg-success text-capitalize">
                                    {user.type}
                                  </span>
                                </td>
                              </tr>
                            </tbody>
                          </Table>
                          <Button variant="primary">
                            <i className="fas fa-edit me-2"></i> Edit Profile
                          </Button>
                        </Card.Body>
                      </Card>
                    </Col>

                    <Col md={6}>
                      <Card>
                        <Card.Header>
                          <h5 className="mb-0">Account Settings</h5>
                        </Card.Header>
                        <Card.Body>
                          <div className="d-grid gap-2">
                            <Button variant="outline-primary">
                              <i className="fas fa-key me-2"></i> Change Password
                            </Button>
                            <Button variant="outline-info">
                              <i className="fas fa-bell me-2"></i> Notification Settings
                            </Button>
                            <Button variant="outline-warning">
                              <i className="fas fa-shield-alt me-2"></i> Privacy Settings
                            </Button>
                            <Button variant="outline-danger">
                              <i className="fas fa-download me-2"></i> Download Data
                            </Button>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>
                </Tab.Pane>
              </Tab.Content>
            </Col>
          </Row>
        </Tab.Container>
      </Container>
    </>
  )
}

export default Dashboard
