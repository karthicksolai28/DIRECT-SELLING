const express = require('express')
const { body, validationResult } = require('express-validator')
const Order = require('../models/Order')
const Product = require('../models/Product')
const auth = require('../middleware/auth')

const router = express.Router()

// Create new order (consumer only)
router.post('/', auth, [
  body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item'),
  body('items.*.product').isMongoId().withMessage('Invalid product ID'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('deliveryAddress.street').notEmpty().withMessage('Street address is required'),
  body('deliveryAddress.city').notEmpty().withMessage('City is required'),
  body('deliveryAddress.state').notEmpty().withMessage('State is required'),
  body('deliveryAddress.zipCode').notEmpty().withMessage('Zip code is required'),
  body('paymentMethod').isIn(['cash', 'card', 'online']).withMessage('Invalid payment method')
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    // Check if user is a consumer
    if (req.user.userType !== 'consumer') {
      return res.status(403).json({ message: 'Only consumers can create orders' })
    }

    const { items, deliveryAddress, paymentMethod, deliveryDate, deliveryTime, notes } = req.body

    // Validate products and calculate totals
    let totalAmount = 0
    const processedItems = []
    let farmerId = null

    for (const item of items) {
      const product = await Product.findById(item.product)
      
      if (!product) {
        return res.status(404).json({ message: `Product ${item.product} not found` })
      }

      if (!product.isAvailable || product.stock < item.quantity) {
        return res.status(400).json({ message: `Product ${product.name} is not available or insufficient stock` })
      }

      // Check if all items are from the same farmer
      if (farmerId && farmerId.toString() !== product.farmer.toString()) {
        return res.status(400).json({ message: 'All items must be from the same farmer' })
      }
      farmerId = product.farmer

      const itemTotal = product.price * item.quantity
      totalAmount += itemTotal

      processedItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
        total: itemTotal
      })

      // Update product stock
      product.stock -= item.quantity
      product.soldCount += item.quantity
      await product.save()
    }

    // Create order
    const orderData = {
      consumer: req.user.userId,
      farmer: farmerId,
      items: processedItems,
      totalAmount,
      deliveryAddress,
      paymentMethod,
      deliveryDate,
      deliveryTime,
      notes
    }

    const order = new Order(orderData)
    await order.save()

    // Populate order details
    const populatedOrder = await Order.findById(order._id)
      .populate('consumer', 'name email phone')
      .populate('farmer', 'name email phone farmName')
      .populate('items.product', 'name price unit images')

    res.status(201).json({
      message: 'Order created successfully',
      order: populatedOrder
    })
  } catch (error) {
    console.error('Create order error:', error)
    res.status(500).json({ message: 'Server error while creating order' })
  }
})

// Get orders for current user (both farmers and consumers)
router.get('/my', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query
    const skip = (parseInt(page) - 1) * parseInt(limit)

    let filter
    if (req.user.userType === 'consumer') {
      filter = { consumer: req.user.userId }
    } else if (req.user.userType === 'farmer') {
      filter = { farmer: req.user.userId }
    } else {
      return res.status(403).json({ message: 'Invalid user type' })
    }

    if (status && status !== 'all') {
      filter.status = status
    }

    const orders = await Order.find(filter)
      .populate('consumer', 'name email phone')
      .populate('farmer', 'name farmName phone')
      .populate('items.product', 'name images unit')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))

    const total = await Order.countDocuments(filter)

    res.json({
      orders,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
        limit: parseInt(limit)
      }
    })
  } catch (error) {
    console.error('Get orders error:', error)
    res.status(500).json({ message: 'Server error while fetching orders' })
  }
})

// Get single order by ID (for order owner)
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('consumer', 'name email phone')
      .populate('farmer', 'name farmName phone')
      .populate('items.product', 'name description images unit')

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    // Check if user is the consumer or farmer of this order
    if (order.consumer._id.toString() !== req.user.userId && 
        order.farmer._id.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' })
    }

    res.json(order)
  } catch (error) {
    console.error('Get order error:', error)
    res.status(500).json({ message: 'Server error while fetching order' })
  }
})

// Update order status (farmer only)
router.put('/:id/status', auth, [
  body('status').isIn(['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled']).withMessage('Invalid status')
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    // Check if user is the farmer of this order
    if (order.farmer.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Only the farmer can update order status' })
    }

    const { status } = req.body
    order.status = status

    if (status === 'cancelled') {
      // Restore product stock
      for (const item of order.items) {
        const product = await Product.findById(item.product)
        if (product) {
          product.stock += item.quantity
          product.soldCount -= item.quantity
          await product.save()
        }
      }
    }

    await order.save()

    const updatedOrder = await Order.findById(order._id)
      .populate('consumer', 'name email phone')
      .populate('farmer', 'name farmName phone')
      .populate('items.product', 'name images unit')

    res.json({
      message: 'Order status updated successfully',
      order: updatedOrder
    })
  } catch (error) {
    console.error('Update order status error:', error)
    res.status(500).json({ message: 'Server error while updating order status' })
  }
})

// Add review and rating (both consumer and farmer)
router.post('/:id/review', auth, [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('review').optional().trim().isLength({ max: 500 }).withMessage('Review cannot exceed 500 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    if (order.status !== 'delivered') {
      return res.status(400).json({ message: 'Can only review delivered orders' })
    }

    const { rating, review } = req.body

    if (req.user.userType === 'consumer') {
      order.consumerRating = rating
      order.consumerReview = review
    } else if (req.user.userType === 'farmer') {
      order.farmerRating = rating
      order.farmerReview = review
    } else {
      return res.status(403).json({ message: 'Invalid user type' })
    }

    await order.save()

    res.json({
      message: 'Review added successfully',
      order
    })
  } catch (error) {
    console.error('Add review error:', error)
    res.status(500).json({ message: 'Server error while adding review' })
  }
})

module.exports = router
