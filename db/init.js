// MongoDB initialization script
db = db.getSiblingDB('equipment-management');

// Create collections
db.createCollection('users');
db.createCollection('equipmenttypes');
db.createCollection('equipment');
db.createCollection('maintenancelogs');

// Create indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.equipmenttypes.createIndex({ name: 1 }, { unique: true });
db.equipment.createIndex({ name: 'text' });
db.equipment.createIndex({ createdBy: 1 });
db.equipment.createIndex({ status: 1 });
db.maintenancelogs.createIndex({ equipment: 1 });
db.maintenancelogs.createIndex({ maintenanceDate: -1 });

console.log('Database initialized successfully');