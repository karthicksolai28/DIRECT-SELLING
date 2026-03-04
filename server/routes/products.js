const express = require('express')
const { body, validationResult } = require('express-validator')
const Product = require('../models/Product')
const auth = require('../middleware/auth')

const router = express.Router()

// Get all products (public route)
router.get('/', async (req, res) => {
  try {
    const {
      category,
      minPrice,
      maxPrice,
      search,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query

    // Build filter
    const filter = { isAvailable: true }
    
    if (category && category !== 'all') {
      filter.category = category
    }
    
    if (minPrice || maxPrice) {
      filter.price = {}
      if (minPrice) filter.price.$gte = parseFloat(minPrice)
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice)
    }
    
    if (search) {
      filter.$text = { $search: search }
    }

    // Build sort
    const sort = {}
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit)

    // Execute query
    const products = await Product.find(filter)
      .populate('farmer', 'name location farmName')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))

    const total = await Product.countDocuments(filter)

    res.json({
      products,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
        limit: parseInt(limit)
      }
    })
  } catch (error) {
    console.error('Get products error:', error)
    res.status(500).json({ message: 'Server error while fetching products' })
  }
})

// Get single product by ID (public route)
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('farmer', 'name location farmName phone rating')

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.json(product)
  } catch (error) {
    console.error('Get product error:', error)
    res.status(500).json({ message: 'Server error while fetching product' })
  }
})

// Create new product (farmer only)
router.post('/', auth, [
  body('name').trim().isLength({ min: 2 }).withMessage('Product name must be at least 2 characters long'),
  body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters long'),
  body('category').isIn(['vegetables', 'fruits', 'grains', 'dairy', 'herbs', 'other']).withMessage('Invalid category'),
  body('price').isNumeric().withMessage('Price must be a number').isFloat({ min: 0 }).withMessage('Price must be positive'),
  body('unit').isIn(['kg', 'g', 'lb', 'oz', 'piece', 'dozen', 'bunch', 'jar', 'bottle', 'bag']).withMessage('Invalid unit'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('harvestDate').isISO8601().withMessage('Invalid harvest date')
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    // Check if user is a farmer
    if (req.user.userType !== 'farmer') {
      return res.status(403).json({ message: 'Only farmers can create products' })
    }

    const productData = {
      ...req.body,
      farmer: req.user.userId
    }

    const product = new Product(productData)
    await product.save()

    const populatedProduct = await Product.findById(product._id)
      .populate('farmer', 'name location farmName')

    res.status(201).json({
      message: 'Product created successfully',
      product: populatedProduct
    })
  } catch (error) {
    console.error('Create product error:', error)
    res.status(500).json({ message: 'Server error while creating product' })
  }
})

// Update product (farmer only, owner check)
router.put('/:id', auth, [
  body('name').optional().trim().isLength({ min: 2 }).withMessage('Product name must be at least 2 characters long'),
  body('description').optional().trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters long'),
  body('price').optional().isNumeric().withMessage('Price must be a number').isFloat({ min: 0 }).withMessage('Price must be positive'),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock must be a non-negative integer')
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    // Check if user is the owner of the product
    if (product.farmer.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'You can only update your own products' })
    }

    // Update product
    Object.assign(product, req.body)
    await product.save()

    const updatedProduct = await Product.findById(product._id)
      .populate('farmer', 'name location farmName')

    res.json({
      message: 'Product updated successfully',
      product: updatedProduct
    })
  } catch (error) {
    console.error('Update product error:', error)
    res.status(500).json({ message: 'Server error while updating product' })
  }
})

// Delete product (farmer only, owner check)
router.delete('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    // Check if user is the owner of the product
    if (product.farmer.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'You can only delete your own products' })
    }

    await Product.findByIdAndDelete(req.params.id)

    res.json({ message: 'Product deleted successfully' })
  } catch (error) {
    console.error('Delete product error:', error)
    res.status(500).json({ message: 'Server error while deleting product' })
  }
})

// Get products for current farmer (farmer only)
router.get('/my/products', auth, async (req, res) => {
  try {
    if (req.user.userType !== 'farmer') {
      return res.status(403).json({ message: 'Only farmers can view their products' })
    }

    const { page = 1, limit = 10, status } = req.query

    const filter = { farmer: req.user.userId }
    
    if (status === 'available') {
      filter.isAvailable = true
    } else if (status === 'unavailable') {
      filter.isAvailable = false
    }

    const skip = (parseInt(page) - 1) * parseInt(limit)

    const products = await Product.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))

    const total = await Product.countDocuments(filter)

    res.json({
      products,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
        limit: parseInt(limit)
      }
    })
  } catch (error) {
    console.error('Get farmer products error:', error)
    res.status(500).json({ message: 'Server error while fetching farmer products' })
  }
})

module.exports = router
