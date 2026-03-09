import { createServer } from "node:http";
import { loadEnvironment } from "@goalwealth/config";
import { routeRequest } from "./routes.js";

const environment = loadEnvironment();

const server = createServer(async (request, response) => {
  const result = await routeRequest(request.method ?? "GET", request.url ?? "/");

  response.writeHead(result.statusCode, {
    "content-type": "application/json; charset=utf-8"
  });
  response.end(JSON.stringify(result.body, null, 2));
});

server.listen(environment.apiPort, () => {
  console.log(`GoalWealth API listening on port ${environment.apiPort}`);
});
