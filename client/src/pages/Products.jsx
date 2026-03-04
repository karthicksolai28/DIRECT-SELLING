import React, { useState, useEffect } from 'react'
import { Container, Row, Col, Card, Button, Form, InputGroup } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Products = () => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', 'vegetables', 'fruits', 'grains', 'dairy', 'herbs']

  const sampleProducts = [
    {
      id: 1,
      name: 'Fresh Tomatoes',
      category: 'vegetables',
      price: 2.50,
      unit: 'kg',
      farmer: 'John Smith',
      location: '10 miles away',
      image: 'https://via.placeholder.com/300x200/28a745/ffffff?text=Tomatoes',
      description: 'Organic vine-ripened tomatoes, grown without pesticides'
    },
    {
      id: 2,
      name: 'Sweet Corn',
      category: 'vegetables',
      price: 1.80,
      unit: 'dozen',
      farmer: 'Mary Johnson',
      location: '5 miles away',
      image: 'https://via.placeholder.com/300x200/ffc107/ffffff?text=Corn',
      description: 'Sweet yellow corn, picked fresh daily'
    },
    {
      id: 3,
      name: 'Fresh Apples',
      category: 'fruits',
      price: 3.00,
      unit: 'kg',
      farmer: 'Robert Brown',
      location: '8 miles away',
      image: 'https://via.placeholder.com/300x200/dc3545/ffffff?text=Apples',
      description: 'Crisp and sweet apples from our orchard'
    },
    {
      id: 4,
      name: 'Organic Honey',
      category: 'dairy',
      price: 8.00,
      unit: 'jar',
      farmer: 'Sarah Wilson',
      location: '12 miles away',
      image: 'https://via.placeholder.com/300x200/fd7e14/ffffff?text=Honey',
      description: 'Pure raw honey from local bees'
    },
    {
      id: 5,
      name: 'Fresh Basil',
      category: 'herbs',
      price: 2.00,
      unit: 'bunch',
      farmer: 'Mike Davis',
      location: '3 miles away',
      image: 'https://via.placeholder.com/300x200/17a2b8/ffffff?text=Basil',
      description: 'Aromatic fresh basil, perfect for cooking'
    },
    {
      id: 6,
      name: 'Brown Rice',
      category: 'grains',
      price: 4.50,
      unit: 'kg',
      farmer: 'Lisa Anderson',
      location: '15 miles away',
      image: 'https://via.placeholder.com/300x200/6f42c1/ffffff?text=Rice',
      description: 'Premium quality brown rice, organically grown'
    }
  ]

  useEffect(() => {
    setProducts(sampleProducts)
    setFilteredProducts(sampleProducts)
  }, [])

  useEffect(() => {
    let filtered = products

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredProducts(filtered)
  }, [searchTerm, selectedCategory, products])

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">
        <i className="fas fa-shopping-basket me-2"></i>
        Fresh Farm Products
      </h1>

      {/* Search and Filter */}
      <Row className="mb-4">
        <Col md={6}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="outline-secondary">
              <i className="fas fa-search"></i>
            </Button>
          </InputGroup>
        </Col>
        <Col md={6}>
          <Form.Select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {/* Products Grid */}
      <Row>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <Col md={4} className="mb-4" key={product.id}>
              <Card className="product-card shadow-sm h-100">
                <Card.Img variant="top" src={product.image} className="product-image" />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fw-bold">{product.name}</Card.Title>
                  <Card.Text className="text-muted small mb-2">
                    <i className="fas fa-user me-1"></i> {product.farmer}
                  </Card.Text>
                  <Card.Text className="text-muted small mb-2">
                    <i className="fas fa-map-marker-alt me-1"></i> {product.location}
                  </Card.Text>
                  <Card.Text className="flex-grow-1">{product.description}</Card.Text>
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <div className="price-tag">
                      ${product.price}/{product.unit}
                    </div>
                    <Button variant="success" size="sm">
                      <i className="fas fa-cart-plus me-1"></i> Add to Cart
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col className="text-center py-5">
            <i className="fas fa-search fa-3x text-muted mb-3"></i>
            <h4>No products found</h4>
            <p className="text-muted">Try adjusting your search or filter criteria</p>
          </Col>
        )}
      </Row>

      {/* Farmer CTA */}
      <Row className="mt-5">
        <Col className="text-center">
          <Card className="bg-light border-0">
            <Card.Body className="p-4">
              <h3 className="mb-3">Are you a farmer?</h3>
              <p className="text-muted mb-4">
                Join our platform and sell your products directly to consumers
              </p>
              <Button as={Link} to="/register" variant="success" size="lg">
                <i className="fas fa-tractor me-2"></i>
                Start Selling
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Products
