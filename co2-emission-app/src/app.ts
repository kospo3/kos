import express from 'express';
import { Calculator } from './components/Calculator';

const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON requests
app.use(express.json());

// Create an instance of the Calculator
const calculator = new Calculator();

// Define routes
app.post('/calculate-emissions', (req, res) => {
    const inputData = req.body;
    const emissions = calculator.calculateEmissions(inputData);
    res.json({ emissions });
});

// Start the server
app.listen(port, () => {
    console.log(`CO2 Emission App is running on http://localhost:${port}`);
});