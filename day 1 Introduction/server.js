import http from "http";

const server = http.createServer((req, res) => {
  // Set response headers
  res.setHeader("Content-Type", "application/json");

  // Handle the home route
  if (req.url === "/" && req.method === "GET") {
    res.statusCode = 200;
    res.end(
      JSON.stringify({
        success: true,
        message: "Welcome to my first Node.js server!",
        developer: "Lal Chand Meghwal",
      })
    );
    return;
  }

  // Handle the about route
  if (req.url === "/about" && req.method === "GET") {
    res.statusCode = 200;
    res.end(
      JSON.stringify({
        success: true,
        message: "This is a basic HTTP server built with Node.js.",
        topics: ["http module", "request", "response", "routes"],
      })
    );
    return;
  }

  // Handle unknown routes
  res.statusCode = 404;
  res.end(
    JSON.stringify({
      success: false,
      message: "Route not found",
    })
  );
});

const PORT = 5000;

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
