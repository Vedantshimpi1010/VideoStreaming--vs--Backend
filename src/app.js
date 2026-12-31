import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));

// Middleware

app.use(express.json({ limit: "16kb" }));
/* url encoded middleware is used to parse incoming requests 
with urlencoded payloads. The extended option allows 
for rich objects and arrays to be encoded into the URL-encoded
 format, while the limit option restricts the size of the incoming
 request body to 16 kilobytes.*/
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());


// routes import
import userRouter from "./routes/user.routes.js"





// routes declaration
app.use("/api/v1/users", userRouter)


//  http://localhost:8000/api/v1/users/register










export { app };