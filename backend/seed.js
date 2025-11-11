const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const User = require("./models/user");
const Resource = require("./models/resource");

const seedDatabase = async () => {
  try {
    // Connect to database
    await mongoose.connect("mongodb://localhost:27017/LMS");
    console.log("Connected to database");

    // Clear existing data
    await User.deleteMany({});
    await Resource.deleteMany({});
    console.log("Cleared existing data");

    // Hash password for users
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("password123", salt);

    // Create demo users
    const users = [
      {
        username: "admin",
        email: "admin@lms.com",
        password: hashedPassword,
        role: "admin",
        level: "10",
        subject: "maths",
      },
      {
        username: "student1",
        email: "student1@lms.com",
        password: hashedPassword,
        role: "user",
        level: "9",
        subject: "maths",
      },
      {
        username: "student2",
        email: "student2@lms.com",
        password: hashedPassword,
        role: "user",
        level: "10",
        subject: "physics",
      },
      {
        username: "student3",
        email: "student3@lms.com",
        password: hashedPassword,
        role: "user",
        level: "11",
        subject: "chemistry",
      },
      {
        username: "student4",
        email: "student4@lms.com",
        password: hashedPassword,
        role: "user",
        level: "9",
        subject: "english",
      },
    ];

    const createdUsers = await User.insertMany(users);
    console.log(`Created ${createdUsers.length} users`);

    // Create demo resources
    const resources = [
      // Level 9 - Maths resources
      {
        title: "Algebra Basics",
        image: "https://via.placeholder.com/300x200?text=Algebra",
        link: "https://example.com/algebra-basics.pdf",
        description: "Introduction to algebra concepts and equations",
        level: "9",
        subject: "maths",
        category: "Document",
      },
      {
        title: "Geometry Tutorial",
        image: "https://via.placeholder.com/300x200?text=Geometry",
        link: "https://www.youtube.com/watch?v=example1",
        description: "Learn about triangles, circles, and shapes",
        level: "9",
        subject: "maths",
        category: "Video",
      },
      {
        title: "Math Formulas Reference",
        image: "https://via.placeholder.com/300x200?text=Formulas",
        link: "https://example.com/math-formulas.pdf",
        description: "Quick reference guide for common math formulas",
        level: "9",
        subject: "maths",
        category: "Document",
      },
      // Level 10 - Maths resources
      {
        title: "Calculus Fundamentals",
        image: "https://via.placeholder.com/300x200?text=Calculus",
        link: "https://example.com/calculus-fundamentals.pdf",
        description: "Introduction to differential and integral calculus",
        level: "10",
        subject: "maths",
        category: "Document",
      },
      {
        title: "Trigonometry Explained",
        image: "https://via.placeholder.com/300x200?text=Trigonometry",
        link: "https://www.youtube.com/watch?v=example2",
        description: "Understanding trigonometric functions and identities",
        level: "10",
        subject: "maths",
        category: "Video",
      },
      // Level 10 - Physics resources
      {
        title: "Mechanics and Motion",
        image: "https://via.placeholder.com/300x200?text=Mechanics",
        link: "https://example.com/mechanics.pdf",
        description: "Study of forces, motion, and energy",
        level: "10",
        subject: "physics",
        category: "Document",
      },
      {
        title: "Electricity and Magnetism",
        image: "https://via.placeholder.com/300x200?text=Electricity",
        link: "https://www.youtube.com/watch?v=example3",
        description: "Understanding electrical circuits and magnetic fields",
        level: "10",
        subject: "physics",
        category: "Video",
      },
      {
        title: "Physics Lab Experiments",
        image: "https://via.placeholder.com/300x200?text=Lab",
        link: "https://example.com/physics-lab.pdf",
        description: "Hands-on experiments and demonstrations",
        level: "10",
        subject: "physics",
        category: "Document",
      },
      // Level 11 - Chemistry resources
      {
        title: "Organic Chemistry Basics",
        image: "https://via.placeholder.com/300x200?text=Organic",
        link: "https://example.com/organic-chemistry.pdf",
        description: "Introduction to carbon compounds and reactions",
        level: "11",
        subject: "chemistry",
        category: "Document",
      },
      {
        title: "Chemical Bonding Explained",
        image: "https://via.placeholder.com/300x200?text=Bonding",
        link: "https://www.youtube.com/watch?v=example4",
        description: "Understanding ionic, covalent, and metallic bonds",
        level: "11",
        subject: "chemistry",
        category: "Video",
      },
      {
        title: "Periodic Table Guide",
        image: "https://via.placeholder.com/300x200?text=Periodic",
        link: "https://example.com/periodic-table.pdf",
        description: "Complete guide to the periodic table of elements",
        level: "11",
        subject: "chemistry",
        category: "Document",
      },
      // Level 9 - English resources
      {
        title: "Grammar Essentials",
        image: "https://via.placeholder.com/300x200?text=Grammar",
        link: "https://example.com/grammar-essentials.pdf",
        description: "Fundamental grammar rules and usage",
        level: "9",
        subject: "english",
        category: "Document",
      },
      {
        title: "Literature Analysis",
        image: "https://via.placeholder.com/300x200?text=Literature",
        link: "https://www.youtube.com/watch?v=example5",
        description: "How to analyze literary works and themes",
        level: "9",
        subject: "english",
        category: "Video",
      },
      {
        title: "Writing Skills",
        image: "https://via.placeholder.com/300x200?text=Writing",
        link: "https://example.com/writing-skills.pdf",
        description: "Tips for effective essay and creative writing",
        level: "9",
        subject: "english",
        category: "Document",
      },
    ];

    const createdResources = await Resource.insertMany(resources);
    console.log(`Created ${createdResources.length} resources`);

    console.log("\n✅ Seed data inserted successfully!");
    console.log("\nDemo users (password: password123):");
    console.log("  - admin: admin@lms.com (admin)");
    console.log("  - student1: student1@lms.com (level 9, maths)");
    console.log("  - student2: student2@lms.com (level 10, physics)");
    console.log("  - student3: student3@lms.com (level 11, chemistry)");
    console.log("  - student4: student4@lms.com (level 9, english)");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();

