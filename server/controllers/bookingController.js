const Booking = require('../models/Booking');
const Cloth = require('../models/Cloth');
const { differenceInDays } = require('date-fns');

// @desc    Create a new booking with overlap prevention
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    const { clothId, startDate, endDate } = req.body;

    if (!clothId || !startDate || !endDate) {
      return res.status(400).json({ message: 'Please provide clothId, startDate, and endDate' });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start >= end) {
      return res.status(400).json({ message: 'End date must be after start date' });
    }

    if (start < new Date()) {
      return res.status(400).json({ message: 'Start date cannot be in the past' });
    }

    // Check cloth exists
    const cloth = await Cloth.findById(clothId);
    if (!cloth) return res.status(404).json({ message: 'Clothing item not found' });
    if (!cloth.availability) return res.status(409).json({ message: 'This item is not available for rent' });

    // Overlap prevention logic
    const overlap = await Booking.findOne({
      clothId,
      status: { $ne: 'cancelled' },
      $or: [{ startDate: { $lte: end }, endDate: { $gte: start } }],
    });

    if (overlap) {
      return res.status(409).json({
        message: 'This item is already booked for the selected dates. Please choose different dates.',
        conflictDates: { start: overlap.startDate, end: overlap.endDate },
      });
    }

    // Calculate total price
    const days = Math.max(1, differenceInDays(end, start));
    const totalPrice = days * cloth.pricePerDay;

    const booking = await Booking.create({
      userId: req.user._id,
      clothId,
      startDate: start,
      endDate: end,
      totalPrice,
    });

    await booking.populate(['userId', 'clothId']);

    res.status(201).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all bookings (admin) or user's bookings
// @route   GET /api/bookings
// @access  Private
const getBookings = async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { userId: req.user._id };
    const bookings = await Booking.find(query)
      .populate('userId', 'name email')
      .populate('clothId', 'title imageUrl pricePerDay category')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('userId', 'name email')
      .populate('clothId');

    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    // Only allow owner or admin
    if (booking.userId._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id
// @access  Private
const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    // Check authorization
    const isOwner = booking.userId.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Users can only cancel; admins can set any status
    if (!isAdmin && req.body.status && req.body.status !== 'cancelled') {
      return res.status(403).json({ message: 'Users can only cancel bookings' });
    }

    const updated = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, notes: req.body.notes },
      { new: true, runValidators: true }
    ).populate(['userId', 'clothId']);

    res.json({ success: true, booking: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete booking (admin only)
// @route   DELETE /api/bookings/:id
// @access  Admin
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json({ success: true, message: 'Booking deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getBookings, getBookingById, updateBooking, deleteBooking };
