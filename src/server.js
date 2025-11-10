// src/server.js
const bcrypt = require("bcrypt");
require("dotenv").config();
const app = require("./app");
//const { Role, User, sequelize } = require("./models");

// async function seedRolesAndAdmin() {
//   const [adminRole] = await Role.findOrCreate({ where: { name: "admin" } });
//   const [userRole] = await Role.findOrCreate({ where: { name: "user" } });

//   const [admin] = await User.findOrCreate({
//     where: { email: "admin@example.com" },
//     defaults: { password_hash: await bcrypt.hash("Admin@123", 12) }
//   });

//   await admin.setRoles([adminRole]); // assign only admin
// }

(async () => {
 try {
    // await sequelize.sync();  // { alter: true } in production should use migrations
    // await seedRolesAndAdmin();
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log(`Listening at http://localhost:${port}`));
  } catch (err) {
    console.error("Startup error:", err);
    process.exit(1);
  }
})();
