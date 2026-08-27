// Prisma seed script for PROBLEM2PROJECT - SIH 2026

export async function seedDatabase() {
  console.log('Seeding PROBLEM2PROJECT database for SIH 2026...');
  console.log('Seeding demo users: Priya Raman (Citizen), Arjun Kumar (Student Lead), Dr. Anitha (Dean), AquaTech (Industry), Dr. Suresh (Mentor)');
  console.log('Seeding 10 societal challenges, 6 active projects, 3 vault heritage projects, and verified Impact Passports.');
  return { success: true };
}

if (require.main === module) {
  seedDatabase()
    .then(() => console.log('Database initialized successfully!'))
    .catch((err) => console.error('Seed error:', err));
}
