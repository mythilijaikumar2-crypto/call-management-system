const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");
const Team = require("./models/Team");
const Task = require("./models/Task");
const Discussion = require("./models/Discussion");

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await Team.deleteMany({});
    await Task.deleteMany({});
    await Discussion.deleteMany({});
    console.log("Cleared existing data");

    // Create Admin
    const admin = await User.create({
      name: "Admin User",
      email: "admin@cms.com",
      password: "admin123",
      phone: "9876543210",
      role: "admin",
    });
    console.log("Admin created: admin@cms.com / admin123");

    // Create Managers
    const manager1 = await User.create({
      name: "Rahul Sharma",
      email: "rahul@cms.com",
      password: "manager123",
      phone: "9876543211",
      role: "manager",
    });

    const manager2 = await User.create({
      name: "Priya Singh",
      email: "priya@cms.com",
      password: "manager123",
      phone: "9876543212",
      role: "manager",
    });
    console.log("Managers created");

    // Create Employees
    const emp1 = await User.create({
      name: "Amit Kumar",
      email: "amit@cms.com",
      password: "emp123",
      phone: "9876543213",
      role: "employee",
    });
    const emp2 = await User.create({
      name: "Sneha Patel",
      email: "sneha@cms.com",
      password: "emp123",
      phone: "9876543214",
      role: "employee",
    });
    const emp3 = await User.create({
      name: "Vikram Joshi",
      email: "vikram@cms.com",
      password: "emp123",
      phone: "9876543215",
      role: "employee",
    });
    const emp4 = await User.create({
      name: "Neha Gupta",
      email: "neha@cms.com",
      password: "emp123",
      phone: "9876543216",
      role: "employee",
    });
    const emp5 = await User.create({
      name: "Rohan Mehta",
      email: "rohan@cms.com",
      password: "emp123",
      phone: "9876543217",
      role: "employee",
    });
    const emp6 = await User.create({
      name: "Ananya Reddy",
      email: "ananya@cms.com",
      password: "emp123",
      phone: "9876543218",
      role: "employee",
    });
    console.log("Employees created");

    // Create Teams
    const team1 = await Team.create({
      name: "Sales Team Alpha",
      description: "Primary sales outreach team",
      manager: manager1._id,
      members: [emp1._id, emp2._id, emp3._id],
    });

    const team2 = await Team.create({
      name: "Sales Team Beta",
      description: "Secondary sales team for enterprise clients",
      manager: manager2._id,
      members: [emp4._id, emp5._id, emp6._id],
    });

    // Update users with team references
    await User.findByIdAndUpdate(manager1._id, { team: team1._id });
    await User.findByIdAndUpdate(manager2._id, { team: team2._id });
    await User.updateMany(
      { _id: { $in: [emp1._id, emp2._id, emp3._id] } },
      { team: team1._id },
    );
    await User.updateMany(
      { _id: { $in: [emp4._id, emp5._id, emp6._id] } },
      { team: team2._id },
    );
    console.log("Teams created");

    // Create Tasks
    const customers = [
      {
        name: "John Smith",
        phone: "1234567890",
        email: "john@example.com",
        address: "123 Main St, New York",
      },
      {
        name: "Sarah Johnson",
        phone: "1234567891",
        email: "sarah@example.com",
        address: "456 Oak Ave, Chicago",
      },
      {
        name: "Michael Brown",
        phone: "1234567892",
        email: "michael@example.com",
        address: "789 Pine Rd, Houston",
      },
      {
        name: "Emily Davis",
        phone: "1234567893",
        email: "emily@example.com",
        address: "321 Elm St, Phoenix",
      },
      {
        name: "David Wilson",
        phone: "1234567894",
        email: "david@example.com",
        address: "654 Maple Dr, Philadelphia",
      },
      {
        name: "Lisa Anderson",
        phone: "1234567895",
        email: "lisa@example.com",
        address: "987 Cedar Ln, San Antonio",
      },
      {
        name: "Robert Taylor",
        phone: "1234567896",
        email: "robert@example.com",
        address: "147 Birch Ct, San Diego",
      },
      {
        name: "Jennifer Thomas",
        phone: "1234567897",
        email: "jennifer@example.com",
        address: "258 Walnut Way, Dallas",
      },
      {
        name: "James Martinez",
        phone: "1234567898",
        email: "james@example.com",
        address: "369 Spruce Blvd, San Jose",
      },
      {
        name: "Amanda Garcia",
        phone: "1234567899",
        email: "amanda@example.com",
        address: "741 Redwood Pl, Austin",
      },
      {
        name: "Kevin Lee",
        phone: "1234567800",
        email: "kevin@example.com",
        address: "852 Sequoia St, Jacksonville",
      },
      {
        name: "Michelle Clark",
        phone: "1234567801",
        email: "michelle@example.com",
        address: "963 Cypress Ave, Columbus",
      },
    ];

    const allEmployees = [emp1, emp2, emp3, emp4, emp5, emp6];
    const statuses = ["Not Started", "In Progress", "Completed"];
    const priorities = ["low", "medium", "high", "urgent"];
    const results = [
      "Interested",
      "Not Interested",
      "Call Later",
      "No Response",
      "",
    ];

    for (let i = 0; i < customers.length; i++) {
      const emp = allEmployees[i % allEmployees.length];
      const status = statuses[i % statuses.length];
      const team = i < 6 ? team1._id : team2._id;
      await Task.create({
        title: `Contact ${customers[i].name} - Sales Call`,
        description: `Reach out to ${customers[i].name} regarding our product offerings. Follow up on their inquiry and present our solutions.`,
        assignedTo: emp._id,
        team,
        priority: priorities[i % priorities.length],
        deadline: new Date(Date.now() + (i + 1) * 86400000 * 2),
        status,
        customerResult: status === "Completed" ? results[i % 4] : "",
        customer: customers[i],
        createdBy: admin._id,
      });
    }
    console.log("Tasks created");

    // Create some discussions
    const tasks = await Task.find().limit(3);
    for (const task of tasks) {
      await Discussion.create({
        task: task._id,
        user: task.assignedTo,
        message: "I will start working on this customer call today.",
      });
      await Discussion.create({
        task: task._id,
        user: admin._id,
        message:
          "Great, please make sure to follow the script and report back.",
      });
    }
    console.log("Discussions created");

    console.log("\n✅ Seed completed successfully!");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("Login Credentials:");
    console.log("  Admin:    admin@cms.com / admin123");
    console.log("  Manager:  rahul@cms.com / manager123");
    console.log("  Manager:  priya@cms.com / manager123");
    console.log("  Employee: amit@cms.com  / emp123");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
};

seed();
