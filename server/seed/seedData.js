const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Cloth = require('../models/Cloth');
const Booking = require('../models/Booking');

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('❌ MONGO_URI not found. Please create server/.env with your MongoDB connection string.');
  process.exit(1);
}

const clothesData = [
  {
    title: 'Ivory Silk Bridal Lehenga',
    description: 'A stunning ivory silk bridal lehenga with intricate gold zari embroidery. Perfect for wedding ceremonies and sangeet nights. Comes with matching dupatta and blouse.',
    category: 'wedding',
    size: 'M',
    pricePerDay: 1200,
    imageUrl: 'https://picsum.photos/seed/wedding1/600/800',
    brand: 'Manish Malhotra',
    color: 'Ivory Gold',
    material: 'Pure Silk',
  },
  {
    title: 'Blush Pink Floral Gown',
    description: 'An ethereal blush pink floor-length gown with delicate floral appliqué. Ideal for cocktail parties, receptions, and formal dinners.',
    category: 'party',
    size: 'S',
    pricePerDay: 650,
    imageUrl: 'https://picsum.photos/seed/party1/600/800',
    brand: 'Sabyasachi',
    color: 'Blush Pink',
    material: 'Georgette',
  },
  {
    title: 'Royal Blue Anarkali Suit',
    description: 'A majestic royal blue anarkali with mirror work and stone embellishments. Perfect for festive occasions and cultural events.',
    category: 'ethnic',
    size: 'L',
    pricePerDay: 480,
    imageUrl: 'https://picsum.photos/seed/ethnic1/600/800',
    brand: 'Ritu Kumar',
    color: 'Royal Blue',
    material: 'Chanderi Silk',
  },
  {
    title: 'Emerald Green Wrap Dress',
    description: 'A versatile emerald green wrap dress that transitions seamlessly from day to evening. Flattering silhouette with V-neck design.',
    category: 'casual',
    size: 'M',
    pricePerDay: 220,
    imageUrl: 'https://picsum.photos/seed/casual1/600/800',
    brand: 'Zara Studio',
    color: 'Emerald Green',
    material: 'Crepe',
  },
  {
    title: 'Red Banarasi Saree',
    description: 'A traditional red Banarasi silk saree with gold brocade border and pallu. Timeless elegance for pujas, festivals, and traditional ceremonies.',
    category: 'festive',
    size: 'XL',
    pricePerDay: 750,
    imageUrl: 'https://picsum.photos/seed/festive1/600/800',
    brand: 'Taneira',
    color: 'Ruby Red',
    material: 'Banarasi Silk',
  },
  {
    title: 'Midnight Black Sequin Gown',
    description: 'A showstopping midnight black sequin gown with a thigh-high slit and off-shoulder neckline. Perfect for galas, award nights, and black-tie events.',
    category: 'designer',
    size: 'S',
    pricePerDay: 1800,
    imageUrl: 'https://picsum.photos/seed/designer1/600/800',
    brand: 'Tarun Tahiliani',
    color: 'Midnight Black',
    material: 'Sequin Fabric',
  },
  {
    title: 'Champagne Off-Shoulder Gown',
    description: 'An elegant champagne off-shoulder ball gown with layered organza skirt. The perfect choice for sangeet or bachelorette parties.',
    category: 'wedding',
    size: 'S',
    pricePerDay: 950,
    imageUrl: 'https://picsum.photos/seed/wedding2/600/800',
    brand: 'Anita Dongre',
    color: 'Champagne',
    material: 'Organza',
  },
  {
    title: 'Coral Cocktail Dress',
    description: 'A vibrant coral knee-length cocktail dress with ruched detailing and side cut-outs. Eye-catching and modern for any party.',
    category: 'party',
    size: 'XS',
    pricePerDay: 420,
    imageUrl: 'https://picsum.photos/seed/party2/600/800',
    brand: 'H&M Conscious',
    color: 'Coral',
    material: 'Satin',
  },
  {
    title: 'Mint Green Palazzo Kurta Set',
    description: 'A breezy mint green kurta with palazzo pants and embroidered yoke. Comfortable yet festive for daytime events and family gatherings.',
    category: 'ethnic',
    size: 'L',
    pricePerDay: 320,
    imageUrl: 'https://picsum.photos/seed/ethnic2/600/800',
    brand: 'W for Woman',
    color: 'Mint Green',
    material: 'Rayon',
  },
  {
    title: 'Denim Co-ord Set',
    description: 'A trendy oversized denim jacket and mini skirt co-ord set. Casual streetwear perfect for brunches and weekend outings.',
    category: 'casual',
    size: 'M',
    pricePerDay: 180,
    imageUrl: 'https://picsum.photos/seed/casual2/600/800',
    brand: 'Roadster',
    color: 'Medium Wash Blue',
    material: 'Denim',
  },
  {
    title: 'Mustard Yellow Sharara Set',
    description: 'A festive mustard yellow sharara with heavy embroidery and a matching kameez. Ideal for Diwali, Navratri, and family functions.',
    category: 'festive',
    size: 'S',
    pricePerDay: 560,
    imageUrl: 'https://picsum.photos/seed/festive2/600/800',
    brand: 'Biba',
    color: 'Mustard Yellow',
    material: 'Net Fabric',
  },
  {
    title: 'Pearl White Pant Suit',
    description: 'A sophisticated pearl white double-breasted pant suit with wide-leg trousers. Power dressing for corporate events, launches, and premium occasions.',
    category: 'designer',
    size: 'M',
    pricePerDay: 1100,
    imageUrl: 'https://picsum.photos/seed/designer2/600/800',
    brand: 'Rohit Bal',
    color: 'Pearl White',
    material: 'Italian Crepe',
  },
  {
    title: 'Mauve Floral Midi Dress',
    description: 'A romantic mauve floral midi dress with puff sleeves and a cinched waist. Perfect for garden parties, picnics, and outdoor events.',
    category: 'casual',
    size: 'XS',
    pricePerDay: 250,
    imageUrl: 'https://picsum.photos/seed/casual3/600/800',
    brand: 'Shein',
    color: 'Mauve',
    material: 'Chiffon',
  },
  {
    title: 'Gold Tissue Saree',
    description: 'A luminous gold tissue saree with woven floral motifs throughout. A showstopper for weddings, receptions, and puja ceremonies.',
    category: 'festive',
    size: 'XXL',
    pricePerDay: 890,
    imageUrl: 'https://picsum.photos/seed/festive3/600/800',
    brand: 'Nalli Silks',
    color: 'Gold',
    material: 'Tissue Silk',
  },
  {
    title: 'Navy Blue Velvet Gown',
    description: 'A regal navy blue velvet floor-length gown with a plunging back and statement sleeves. The ultimate look for winter galas.',
    category: 'designer',
    size: 'L',
    pricePerDay: 2200,
    imageUrl: 'https://picsum.photos/seed/designer3/600/800',
    brand: 'Gaurav Gupta',
    color: 'Navy Blue',
    material: 'Velvet',
  },
  {
    title: 'Terracotta Block Print Kurti',
    description: 'A handcrafted terracotta block-print A-line kurti with tie-dye dupatta. Bohemian spirit meets traditional artistry.',
    category: 'ethnic',
    size: 'XL',
    pricePerDay: 200,
    imageUrl: 'https://picsum.photos/seed/ethnic3/600/800',
    brand: 'Fab India',
    color: 'Terracotta',
    material: 'Cotton',
  },
  {
    title: 'Silver Strappy Jumpsuit',
    description: 'A sleek silver strappy jumpsuit with wide-leg trousers and a plunging neckline. Dance the night away in style.',
    category: 'party',
    size: 'M',
    pricePerDay: 540,
    imageUrl: 'https://picsum.photos/seed/party3/600/800',
    brand: 'Zara',
    color: 'Silver',
    material: 'Metallic Lycra',
  },
  {
    title: 'Crimson Bridal Sharara',
    description: 'A traditional crimson bridal sharara set with heavy zardozi embroidery, kundan work, and a matching double dupatta. Heirloom-quality piece.',
    category: 'wedding',
    size: 'L',
    pricePerDay: 2500,
    imageUrl: 'https://picsum.photos/seed/wedding3/600/800',
    brand: 'Rimple & Harpreet',
    color: 'Crimson Red',
    material: 'Pure Dupion Silk',
  },
];

async function seedDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Cloth.deleteMany({});
    await Booking.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin',
      email: 'admin@thriftyy.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log('👑 Admin user created:', adminUser.email);

    // Create test user
    const testUser = await User.create({
      name: 'Jane Doe',
      email: 'user@thriftyy.com',
      password: 'user123',
      role: 'user',
    });
    console.log('👤 Test user created:', testUser.email);

    // Seed clothes
    const clothes = await Cloth.insertMany(clothesData);
    console.log(`👗 Seeded ${clothes.length} clothing items`);

    // Create a sample booking
    const { differenceInDays } = require('date-fns');
    const start = new Date();
    start.setDate(start.getDate() + 5);
    const end = new Date(start);
    end.setDate(end.getDate() + 3);

    await Booking.create({
      userId: testUser._id,
      clothId: clothes[0]._id,
      startDate: start,
      endDate: end,
      totalPrice: differenceInDays(end, start) * clothes[0].pricePerDay,
      status: 'booked',
    });
    console.log('📅 Sample booking created');

    console.log('\n🎉 Database seeded successfully!\n');
    console.log('==================================');
    console.log('  Admin: admin@thriftyy.com / admin123');
    console.log('  User:  user@thriftyy.com  / user123');
    console.log('==================================\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
}

seedDB();
