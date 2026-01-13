const jwt = require("jsonwebtoken");

const users = [
  { id: "1", name: "Alice", email: "alice@test.com" },
  { id: "2", name: "Bob", email: "bob@test.com" }
];

const resolvers = {
  Query: {
    users: () => users,

    user: (_, { id }) => {
      return users.find(user => user.id === id);
    },

    me: (_, __, context) => {
      if (!context.user) {
        throw new Error("Not authenticated");
      }
      return users.find(u => u.email === context.user.email);
    }
  },

  Mutation: {
    addUser: (_, { name, email }) => {
      const newUser = {
        id: String(users.length + 1),
        name,
        email
      };
      users.push(newUser);
      return newUser;
    },

    login: (_, { email }) => {
      const token = jwt.sign(
        { email },
        "SECRET_KEY",
        { expiresIn: "1h" }
      );
      return token;
    }
  }
};

module.exports = resolvers;
