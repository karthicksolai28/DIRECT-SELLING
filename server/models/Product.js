const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['vegetables', 'fruits', 'grains', 'dairy', 'herbs', 'other']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  unit: {
    type: String,
    required: [true, 'Unit is required'],
    enum: ['kg', 'g', 'lb', 'oz', 'piece', 'dozen', 'bunch', 'jar', 'bottle', 'bag']
  },
  stock: {
    type: Number,
    required: [true, 'Stock is required'],
    min: [0, 'Stock cannot be negative']
  },
  minOrder: {
    type: Number,
    default: 1,
    min: [1, 'Minimum order must be at least 1']
  },
  images: [{
    type: String,
    default: ''
  }],
  farmer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Farmer is required']
  },
  isOrganic: {
    type: Boolean,
    default: false
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  harvestDate: {
    type: Date,
    required: [true, 'Harvest date is required']
  },
  expiryDate: {
    type: Date
  },
  tags: [{
    type: String,
    trim: true
  }],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  soldCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
})

// Index for search functionality
productSchema.index({ name: 'text', description: 'text', tags: 'text' })
productSchema.index({ category: 1, isAvailable: 1 })
productSchema.index({ farmer: 1 })
productSchema.index({ price: 1 })

// Virtual for checking if product is in stock
productSchema.virtual('isInStock').get(function() {
  return this.stock > 0 && this.isAvailable
})

// Virtual for formatted price
productSchema.virtual('formattedPrice').get(function() {
  return `$${this.price.toFixed(2)}`
})

module.exports = mongoose.model('Product', productSchema)
