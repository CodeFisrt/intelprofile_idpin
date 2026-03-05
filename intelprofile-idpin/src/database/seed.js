/**
 * Seed user_types and roles. Run after migrations.
 * Usage: node src/database/seed.js
 */
const path = require('path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });
const { sequelize, UserType, Role } = require('./models');

const userTypes = [
  { id: '10000000-0000-0000-0000-000000000001', name: 'IDPIN_SUPER_ADMIN', description: 'Platform super admin' },
  { id: '10000000-0000-0000-0000-000000000002', name: 'COMPANY', description: 'Company user' },
  { id: '10000000-0000-0000-0000-000000000003', name: 'BVA', description: 'BVA agency user' },
  { id: '10000000-0000-0000-0000-000000000004', name: 'RA', description: 'RA agency user' },
  { id: '10000000-0000-0000-0000-000000000005', name: 'CANDIDATE', description: 'Candidate' },
];

const roles = [
  { id: '20000000-0000-0000-0000-000000000001', name: 'IDPIN_SUPER_ADMIN', description: 'Platform super admin' },
  { id: '20000000-0000-0000-0000-000000000002', name: 'COMPANY_SUPER_ADMIN', description: 'Company super admin' },
  { id: '20000000-0000-0000-0000-000000000003', name: 'COMPANY_STAFF', description: 'Company staff' },
  { id: '20000000-0000-0000-0000-000000000004', name: 'CREATOR', description: 'Creator' },
  { id: '20000000-0000-0000-0000-000000000005', name: 'APPROVER', description: 'Approver' },
  { id: '20000000-0000-0000-0000-000000000006', name: 'VIEWER', description: 'Viewer' },
  { id: '20000000-0000-0000-0000-000000000007', name: 'BVA_SUPER_ADMIN', description: 'BVA super admin' },
  { id: '20000000-0000-0000-0000-000000000008', name: 'BVA_STAFF', description: 'BVA staff' },
  { id: '20000000-0000-0000-0000-000000000009', name: 'RA_SUPER_ADMIN', description: 'RA super admin' },
  { id: '20000000-0000-0000-0000-00000000000a', name: 'RA_STAFF', description: 'RA staff' },
  { id: '20000000-0000-0000-0000-00000000000b', name: 'CANDIDATE', description: 'Candidate' },
];

async function seed() {
  try {
    await sequelize.authenticate();
    for (const row of userTypes) {
      await UserType.findOrCreate({ where: { id: row.id }, defaults: row });
    }
    for (const row of roles) {
      await Role.findOrCreate({ where: { id: row.id }, defaults: row });
    }
    console.log('Seed completed: user_types and roles.');
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

seed();
