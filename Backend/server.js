const app = require('./src/app');
const connectDB = require('./src/config/database');
const EquipmentType = require('./src/models/EquipmentType');

// Connect to database
connectDB();

// Create default equipment types if none exist
const seedEquipmentTypes = async () => {
  try {
    const count = await EquipmentType.countDocuments();
    if (count === 0) {
      await EquipmentType.insertMany([
        { name: 'HVAC', description: 'Heating, Ventilation, and Air Conditioning' },
        { name: 'Electrical', description: 'Electrical equipment and panels' },
        { name: 'Plumbing', description: 'Plumbing fixtures and pipes' },
        { name: 'Safety', description: 'Safety and security equipment' },
        { name: 'IT', description: 'Information Technology equipment' },
        { name: 'Medical', description: 'Medical and healthcare equipment' },
        { name: 'Kitchen', description: 'Kitchen and catering equipment' },
        { name: 'Office', description: 'Office equipment and furniture' },
      ]);
      console.log('Default equipment types created');
    }
  } catch (error) {
    console.error('Error seeding equipment types:', error);
  }
};

seedEquipmentTypes();

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});