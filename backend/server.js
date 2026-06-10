import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db.js';
import patientRoutes from './routes/patient.routes.js';
import testRoutes from "./routes/test.routes.js";
import doctorRoutes from "./routes/doctor.routes.js";
import labTestRoutes from "./routes/labtest.routes.js";
import homeRoutes from "./controllers/home.controller.js";
import authRoutes from "./routes/auth.js";
import cookieParser from 'cookie-parser';
import opdRoutes from "./routes/opd.routes.js";

const app = express();

dotenv.config();
app.use(express.json());
app.use(cookieParser()); 

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173', // Update with your frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use('/api/home', homeRoutes);
app.use('/api/patients', patientRoutes);
app.use("/api/tests", testRoutes);
app.use('/api/', doctorRoutes);
app.use("/api/labtests", labTestRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/opds", opdRoutes);

console.log(process.env.MONDO_URI);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  connectDB();
  console.log('Server is running on http://localhost:' + PORT);
}); 


app.use((err, req, res, next) => {
  console.error(err.stack); // Log the error
  res.status(500).json({
    success: false,
    message: "Server Error",
    error: err.message // Send error details as JSON
  });
});