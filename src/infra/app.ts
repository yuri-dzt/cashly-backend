import "dotenv/config";
import http from "http";
import express from "express";
import { prisma } from "../shared/prisma/client";

import authRoutes from "./routes/auth";
import planRoutes from "./routes/plan";
import userRoutes from "./routes/user";
import clientRoutes from "./routes/client";
import productRoutes from "./routes/product";
import expenseRoutes from "./routes/expense";
import saleRoutes from "./routes/sale";
import revenueRoutes from "./routes/revenue";
import recurringExpenseRoutes from "./routes/recurring-expense";
import permissionRoutes from "./routes/permission";
import organizationRoutes from "./routes/organization";
import systemOperatorsRoutes from "./routes/system-operator";

const app = express();

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:3000").split(",");

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.header("Access-Control-Allow-Origin", origin);
  }
  res.header("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});
app.use(express.json({ limit: "2mb" }));

app.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
  } catch {
    return res.status(503).json({ status: "error", timestamp: new Date().toISOString() });
  }
});

app.use(authRoutes);
app.use(systemOperatorsRoutes);
app.use(planRoutes);
app.use(organizationRoutes);
app.use(userRoutes);
app.use(clientRoutes);
app.use(productRoutes);
app.use(expenseRoutes);
app.use(saleRoutes);
app.use(revenueRoutes);
app.use(recurringExpenseRoutes);
app.use(permissionRoutes);

const server = http.createServer(app);

export { server };
