import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import Department from './src/models/Department.js';
import GeofenceLocation from './src/models/GeofenceLocation.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ats');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Department.deleteMany({});
    await GeofenceLocation.deleteMany({});
    console.log('Cleared existing data');

    // Create a default department
    const defaultDept = new Department({
      name: 'IT Department',
      description: 'Information Technology Department'
    });
    await defaultDept.save();
    console.log('Created default department:', defaultDept.name);

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 12);
    const adminUser = new User({
      name: 'Admin User',
      username: 'admin',
      email: 'admin@gmail.com',
      passwordHash: adminPassword,
      role: 'admin',
      department: defaultDept._id,
      salaryPerDay: 100
    });
    await adminUser.save();
    console.log('Created admin user:', adminUser.username);




    console.log('Database seeded successfully!');
    console.log('\nTest Credentials:');
    console.log('Admin - Username: admin, Password: admin123');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

seedDatabase();
