const mongoose = require('mongoose');

const clothSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['wedding', 'party', 'ethnic', 'casual', 'festive', 'designer'],
    },
    size: {
      type: String,
      required: [true, 'Size is required'],
      enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    },
    pricePerDay: {
      type: Number,
      required: [true, 'Price per day is required'],
      min: [1, 'Price must be at least 1'],
    },
    availability: {
      type: Boolean,
      default: true,
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    brand: {
      type: String,
      default: '',
    },
    color: {
      type: String,
      default: '',
    },
    material: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

// Text index for search
clothSchema.index({ title: 'text', description: 'text', brand: 'text' });

module.exports = mongoose.model('Cloth', clothSchema);
