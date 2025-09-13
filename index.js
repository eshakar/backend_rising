// You are tasked with building a simple RESTful APl using Node.js and Express to manage a list
// of books. The API should have a single endpoint to retrieve all books. The response should be
// in JSON format and include the book title, author, and publication year. Assume you have a
// MongoDB database set up with a collection called "books" containing the required data.
// Write the necessary code to create this API endpoint using Node js and Express.
// Please provide the exact code for the route handler function that retrieves all books from the
// database and returns them in the desired format.

const express = require('express');
const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const connectDB = require('./config/db.js');
// const rout = require('./routes/bookRoutes.js')


// const app = express();
// dotenv.config();

// const port = process.env.PORT || 3001;

// app.use('/api', rout)

// connectDB();

// app.listen(port, () => {
//     console.log('Server is running on port', port)
// })

const app = express();
app.use(express.json());

// 🔗 Connect to MongoDB (replace with your URI)
mongoose.connect("mongodb+srv://eshakar001_db_user:IgzCg5r9wHthE4YJ@cluster0.r6cjmkd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Define Schema
const DataSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String,
  createdAt: { type: Date, default: Date.now }
});
const DataModel = mongoose.model("Data", DataSchema);

// API Endpoint
app.post("/api/save", async (req, res) => {
  try {
    const newData = new DataModel(req.body);
    await newData.save();
    res.json({ status: "success", message: "Data saved to MongoDB" });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));