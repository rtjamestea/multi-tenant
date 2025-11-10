
<!-- npm install sequelize pg pg-hstore
npx sequelize-cli init
npx sequelize-cli migration:generate --name create-applications
npx sequelize-cli db:migrate
npx sequelize-cli db:migrate:undo
npx sequelize-cli db:migrate:undo:all -->

<!-- To run a **Sequelize seeder**, use the Sequelize CLI command:

```sh
npx sequelize-cli db:seed:all
```

- This will execute all seeders in your seeders folder (or the path set in .sequelizerc).

**To undo the last seeder:**
```sh
npx sequelize-cli db:seed:undo
```

**To undo all seeders:**
```sh
npx sequelize-cli db:seed:undo:all
```

**To run a specific seeder:**
```sh
npx sequelize-cli db:seed --seed name-of-seeder-file.js
```

**Summary:**  
Use `npx sequelize-cli db:seed:all` to run all seeders.

When you use `belongsToMany` in Sequelize, several **auto-generated methods** are created for managing the many-to-many relationship. For your `User` and `Role` models, these include: -->

### For a `User` instance:
- **`getRoles()`** – Get all roles for this user.
- **`setRoles(roles)`** – Replace all roles for this user with the given roles.
- **`addRole(role)`** – Add a single role to this user.
- **`addRoles([role1, role2])`** – Add multiple roles to this user.
- **`removeRole(role)`** – Remove a single role from this user.
- **`removeRoles([role1, role2])`** – Remove multiple roles from this user.
- **`hasRole(role)`** – Check if this user has a specific role.
- **`hasRoles([role1, role2])`** – Check if this user has all specified roles.
- **`countRoles()`** – Count how many roles this user has.

### For a `Role` instance (reverse):
- **`getUsers()`**
- **`setUsers(users)`**
- **`addUser(user)`**
- **`addUsers([user1, user2])`**
- **`removeUser(user)`**
- **`removeUsers([user1, user2])`**
- **`hasUser(user)`**
- **`hasUsers([user1, user2])`**
- **`countUsers()`**

.getRoles({ where: { ... } }) lets you filter the related roles just like a normal Sequelize query.
const activeRoles = await user.getRoles({
  where: { status: 'active' }
});
**Summary:**  
These methods make it easy to manage and query the many-to-many relationship between users and roles in your application.