const express = require('express')
const User = require('../models/User')
const Product = require('../models/Product')
const Order = require('../models/Order')
const auth = require('../middleware/auth')

const router = express.Router()

// Get user statistics (protected route)
router.get('/stats', auth, async (req, res) => {
  try {
    const userId = req.user.userId
    const userType = req.user.userType

    let stats = {}

    if (userType === 'farmer') {
      // Farmer statistics
      const totalProducts = await Product.countDocuments({ farmer: userId })
      const availableProducts = await Product.countDocuments({ 
        farmer: userId, 
        isAvailable: true 
      })
      
      const orders = await Order.find({ farmer: userId })
      const totalOrders = orders.length
      const pendingOrders = orders.filter(order => order.status === 'pending').length
      const completedOrders = orders.filter(order => order.status === 'delivered').length
      
      const totalRevenue = orders
        .filter(order => order.status === 'delivered')
        .reduce((sum, order) => sum + order.totalAmount, 0)

      // Calculate average rating
      const ordersWithRatings = orders.filter(order => order.consumerRating)
      const avgRating = ordersWithRatings.length > 0 
        ? ordersWithRatings.reduce((sum, order) => sum + order.consumerRating, 0) / ordersWithRatings.length
        : 0

      stats = {
        totalProducts,
        availableProducts,
        totalOrders,
        pendingOrders,
        completedOrders,
        totalRevenue,
        avgRating: avgRating.toFixed(1)
      }
    } else if (userType === 'consumer') {
      // Consumer statistics
      const orders = await Order.find({ consumer: userId })
      const totalOrders = orders.length
      const pendingOrders = orders.filter(order => order.status === 'pending').length
      const completedOrders = orders.filter(order => order.status === 'delivered').length
      
      const totalSpent = orders
        .filter(order => order.status === 'delivered')
        .reduce((sum, order) => sum + order.totalAmount, 0)

      stats = {
        totalOrders,
        pendingOrders,
        completedOrders,
        totalSpent
      }
    }

    res.json({ stats })
  } catch (error) {
    console.error('Get user stats error:', error)
    res.status(500).json({ message: 'Server error while fetching user statistics' })
  }
})

// Get all farmers (public route)
router.get('/farmers', async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query
    const skip = (parseInt(page) - 1) * parseInt(limit)

    const filter = { userType: 'farmer' }
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { farmName: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ]
    }

    const farmers = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))

    const total = await User.countDocuments(filter)

    res.json({
      farmers,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
        limit: parseInt(limit)
      }
    })
  } catch (error) {
    console.error('Get farmers error:', error)
    res.status(500).json({ message: 'Server error while fetching farmers' })
  }
})

// Get farmer profile with products
router.get('/farmers/:id', async (req, res) => {
  try {
    const farmer = await User.findById(req.params.id)
      .select('-password')

    if (!farmer || farmer.userType !== 'farmer') {
      return res.status(404).json({ message: 'Farmer not found' })
    }

    const products = await Product.find({ 
      farmer: req.params.id, 
      isAvailable: true 
    })
    .select('name price category unit stock images rating')
    .sort({ createdAt: -1 })
    .limit(10)

    res.json({
      farmer,
      products
    })
  } catch (error) {
    console.error('Get farmer profile error:', error)
    res.status(500).json({ message: 'Server error while fetching farmer profile' })
  }
})

// Update user rating (internal use)
router.put('/:id/rating', auth, async (req, res) => {
  try {
    const { rating } = req.body
    
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' })
    }

    const user = await User.findById(req.params.id)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Update rating (simple average)
    user.totalReviews += 1
    user.rating = ((user.rating * (user.totalReviews - 1)) + rating) / user.totalReviews

    await user.save()

    res.json({
      message: 'Rating updated successfully',
      rating: user.rating,
      totalReviews: user.totalReviews
    })
  } catch (error) {
    console.error('Update rating error:', error)
    res.status(500).json({ message: 'Server error while updating rating' })
  }
})

module.exports = router
