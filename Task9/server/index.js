const express = require("express");
const cors = require("cors");
const { ApolloServer } = require("apollo-server-express");

const typeDefs = require("./schema");
const resolvers = require("./resolvers");
const authMiddleware = require("./auth");

async function startServer() {
  const app = express();
  app.use(cors());

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => {
      const user = authMiddleware(req);
      return { user };
    }
  });

  await server.start();
  server.applyMiddleware({ app });

  app.listen(4000, () => {
    console.log(
      "GraphQL Server running at http://localhost:4000/graphql"
    );
  });
}

startServer();
