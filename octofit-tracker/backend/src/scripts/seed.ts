import mongoose from 'mongoose';
import { Activity, LeaderboardEntry, Team, User, Workout } from '../models';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');
    console.log('Seed the octofit_db database with test data');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const users = await User.insertMany([
      {
        name: 'Ava Chen',
        email: 'ava@example.com',
        role: 'captain',
        fitnessLevel: 'advanced',
        goals: ['Run a half marathon', 'Improve mobility'],
        teamName: 'Momentum Squad',
      },
      {
        name: 'Noah Patel',
        email: 'noah@example.com',
        role: 'member',
        fitnessLevel: 'intermediate',
        goals: ['Build strength', 'Increase step count'],
        teamName: 'Momentum Squad',
      },
      {
        name: 'Mina Alvarez',
        email: 'mina@example.com',
        role: 'member',
        fitnessLevel: 'beginner',
        goals: ['Stay consistent', 'Improve endurance'],
        teamName: 'Peak Performers',
      },
    ]);

    await Team.insertMany([
      {
        name: 'Momentum Squad',
        description: 'A high-energy team focused on endurance and accountability.',
        focus: 'endurance',
        members: users.slice(0, 2).map((user) => user.name),
        goal: 'Complete 300 collective miles this month',
      },
      {
        name: 'Peak Performers',
        description: 'A strength-focused group that values steady progression.',
        focus: 'strength',
        members: [users[2].name],
        goal: 'Hit 20 strength sessions this quarter',
      },
    ]);

    await Activity.insertMany([
      {
        userName: users[0].name,
        type: 'run',
        durationMinutes: 35,
        distanceKm: 5.6,
        calories: 420,
      },
      {
        userName: users[1].name,
        type: 'strength',
        durationMinutes: 45,
        distanceKm: 0,
        calories: 320,
      },
      {
        userName: users[2].name,
        type: 'cycling',
        durationMinutes: 50,
        distanceKm: 18,
        calories: 510,
      },
    ]);

    await LeaderboardEntry.insertMany([
      { name: 'Ava Chen', score: 980, streak: 12, highlight: 'Top weekly mileage' },
      { name: 'Noah Patel', score: 912, streak: 8, highlight: 'Perfect consistency' },
      { name: 'Mina Alvarez', score: 885, streak: 5, highlight: 'Rising momentum' },
    ]);

    await Workout.insertMany([
      {
        title: 'Cardio Burst',
        category: 'cardio',
        durationMinutes: 25,
        difficulty: 'intermediate',
        equipment: ['jump rope'],
        focus: 'endurance',
      },
      {
        title: 'Core Strength',
        category: 'strength',
        durationMinutes: 30,
        difficulty: 'beginner',
        equipment: ['mat'],
        focus: 'mobility',
      },
      {
        title: 'Power Intervals',
        category: 'cardio',
        durationMinutes: 20,
        difficulty: 'advanced',
        equipment: ['bench'],
        focus: 'speed',
      },
    ]);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
