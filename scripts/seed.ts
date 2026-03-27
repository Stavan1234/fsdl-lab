import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Outbreak from '../models/Outbreak';
import Resource from '../models/Resource';
import Hospital from '../models/Hospital';

dotenv.config({ path: '.env.local' });

async function seed() {
  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    console.error('❌ MONGODB_URI is not defined in .env.local');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Outbreak.deleteMany({});
    await Resource.deleteMany({});
    await Hospital.deleteMany({});
    console.log('Cleared existing data');

    // Outbreaks data
    const outbreaks = [
      { areaName: 'Jule Solapur', riskLevel: 'High', cases: 47, trend: 'up', lastUpdated: new Date(Date.now() - 2 * 60 * 60 * 1000) },
      { areaName: 'Ashok Chowk', riskLevel: 'Medium', cases: 23, trend: 'stable', lastUpdated: new Date(Date.now() - 4 * 60 * 60 * 1000) },
      { areaName: 'Gurudwara Chowk', riskLevel: 'High', cases: 35, trend: 'up', lastUpdated: new Date(Date.now() - 1 * 60 * 60 * 1000) },
      { areaName: 'Ramkrishna Nagar', riskLevel: 'Low', cases: 8, trend: 'down', lastUpdated: new Date(Date.now() - 6 * 60 * 60 * 1000) },
      { areaName: 'Ganesh Chowk', riskLevel: 'Medium', cases: 16, trend: 'stable', lastUpdated: new Date(Date.now() - 3 * 60 * 60 * 1000) },
      { areaName: 'Shivaji Nagar', riskLevel: 'Low', cases: 5, trend: 'down', lastUpdated: new Date(Date.now() - 5 * 60 * 60 * 1000) },
    ];
    await Outbreak.insertMany(outbreaks);
    console.log('✅ Outbreaks seeded');

    // Resources data
    const resources = [
      { name: 'Ventilators', total: 156, available: 45, status: 'Available', critical: false },
      { name: 'ICU Beds', total: 342, available: 89, status: 'Available', critical: false },
      { name: 'Oxygen Cylinders', total: 1240, available: 340, status: 'Available', critical: false },
      { name: 'Testing Kits', total: 5890, available: 890, status: 'Low Stock', critical: true },
      { name: 'N95 Masks', total: 12400, available: 3400, status: 'Available', critical: false },
      { name: 'Ventilator Supplies', total: 450, available: 78, status: 'Critical', critical: true },
    ];
    await Resource.insertMany(resources);
    console.log('✅ Resources seeded');

    // Hospitals data
    const hospitals = [
      { name: 'Solapur Civil Hospital', district: 'Central Solapur', beds: 420, occupancy: 75, phone: '+91 2171-234567', website: 'www.solpurcivilhospital.gov.in', specialties: ['General', 'ICU', 'Trauma', 'Pediatrics'], rating: 4.5 },
      { name: 'Aditya Birla Hospital', district: 'Solapur', beds: 180, occupancy: 62, phone: '+91 2172-112233', website: 'www.adityabirlahospital.com', specialties: ['Cardiology', 'Orthopedics', 'General Surgery'], rating: 4.8 },
      { name: 'Ujjwala Hospital', district: 'East Solapur', beds: 95, occupancy: 58, phone: '+91 2173-445566', website: 'www.ujjwalahospital.in', specialties: ['Maternity', 'Pediatrics', 'General'], rating: 4.3 },
      { name: 'Dr. Prabhakar Kore Hospital', district: 'Solapur', beds: 310, occupancy: 81, phone: '+91 2174-778899', website: 'www.pkhorehospital.in', specialties: ['General', 'Neurology', 'Nephrology', 'ICU'], rating: 4.6 },
      { name: 'Sunshine Hospital', district: 'North Solapur', beds: 150, occupancy: 45, phone: '+91 2175-990011', website: 'www.sunshinehospital.com', specialties: ['General', 'ENT', 'Dermatology'], rating: 4.2 },
      { name: 'Vishwanath Multispecialty Hospital', district: 'South Solapur', beds: 200, occupancy: 68, phone: '+91 2176-223344', website: 'www.vishwanathhosp.com', specialties: ['General', 'Orthopedics', 'Gastroenterology'], rating: 4.4 },
    ];
    await Hospital.insertMany(hospitals);
    console.log('✅ Hospitals seeded');

    console.log('🎉 Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
}

seed();