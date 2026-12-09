import express from "express";
import cors from "cors";
import { employeeRoutes } from "./routes/employeeRoutes";
import { roleRoutes } from "./routes/roleRoutes";

const app = express();
const port = 3000;
const frontendOrigin = "http://localhost:5173";

app.use((request, response, next) => {
  const origin = request.get("Origin");

  if (origin && origin !== frontendOrigin) {
    response.status(403).json({
      message: "This origin is not allowed.",
    });
    return;
  }

  next();
});

app.use(
  cors({
    origin: frontendOrigin,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json());

app.use("/api/employees", employeeRoutes);
app.use("/api/roles", roleRoutes);

app.listen(port, "127.0.0.1", () => {
  console.log(`Backend running at http://localhost:${port}`);
});