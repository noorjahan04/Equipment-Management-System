// Seed script for initial data
const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

async function seed() {
  const uri = 'mongodb://localhost:27017';
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('equipment-management');

    // Clear existing data
    await db.collection('users').deleteMany({});
    await db.collection('equipmenttypes').deleteMany({});
    await db.collection('equipment').deleteMany({});
    await db.collection('maintenancelogs').deleteMany({});

    // Create test user
    const hashedPassword = await bcrypt.hash('password123', 10);
    const user = await db.collection('users').insertOne({
      name: 'Test User',
      email: 'test@example.com',
      password: hashedPassword,
      createdAt: new Date(),
    });

    // Create equipment types
    const types = await db.collection('equipmenttypes').insertMany([
      { name: 'HVAC', description: 'Heating, Ventilation, and Air Conditioning' },
      { name: 'Electrical', description: 'Electrical equipment and panels' },
      { name: 'Plumbing', description: 'Plumbing fixtures and pipes' },
      { name: 'Safety', description: 'Safety and security equipment' },
      { name: 'IT', description: 'Information Technology equipment' },
    ]);

    // Get type IDs
    const hvacType = await db.collection('equipmenttypes').findOne({ name: 'HVAC' });
    const electricalType = await db.collection('equipmenttypes').findOne({ name: 'Electrical' });

    // Create sample equipment
    const equipment = await db.collection('equipment').insertMany([
      {
        name: 'Air Conditioner - Unit A',
        type: hvacType._id,
        status: 'Active',
        lastCleanedDate: new Date('2024-01-15'),
        createdBy: user.insertedId,
        createdAt: new Date(),
      },
      {
        name: 'Electrical Panel - Main',
        type: electricalType._id,
        status: 'Under Maintenance',
        lastCleanedDate: new Date('2024-02-01'),
        createdBy: user.insertedId,
        createdAt: new Date(),
      },
    ]);

    // Create maintenance logs
    const equipment1 = await db.collection('equipment').findOne({ name: 'Air Conditioner - Unit A' });
    await db.collection('maintenancelogs').insertMany([
      {
        equipment: equipment1._id,
        maintenanceDate: new Date('2024-01-15'),
        notes: 'Routine maintenance and filter cleaning',
        performedBy: 'John Smith',
        createdBy: user.insertedId,
        createdAt: new Date(),
      },
      {
        equipment: equipment1._id,
        maintenanceDate: new Date('2023-12-15'),
        notes: 'Annual inspection',
        performedBy: 'Jane Doe',
        createdBy: user.insertedId,
        createdAt: new Date(),
      },
    ]);

    console.log('Seed data inserted successfully');
    console.log('Test user credentials:');
    console.log('Email: test@example.com');
    console.log('Password: password123');

  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    await client.close();
  }
}

seed();