import express from "express"
import cors from "cors"

const app = express()

// CORS configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));

// JSON middleware
app.use(express.json({
    limit: "10kb"
}));

// URL encoded middleware
app.use(express.urlencoded({
    extended: true,
    limit: "10kb"
}));

// Static files middleware
app.use(express.static("public"));

export { app }