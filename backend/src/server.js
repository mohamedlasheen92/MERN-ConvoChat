import express from "express"
import morgan from 'morgan'
import path from 'path'
const app = express();

import authRoutes from './routes/authRoutes.js'
import messageRoutes from './routes/messageRoutes.js'
import { dbConnection } from "./utils/db.js";
import cookieParser from 'cookie-parser'
import ENV from "./utils/env.js";

const __dirname = path.resolve();



app.use(express.json());
app.use(cookieParser())
app.use(express.static(path.join(__dirname, '../client/dist')))

if (ENV.NODE_ENV === 'development') {
  console.log(`Mode: development`);
  app.use(morgan('dev'))
}
if (ENV.NODE_ENV === 'production') {
  console.log(`Mode: production`);
}

app.use('/api/auth', authRoutes);
app.use('/api/messages', messageRoutes);

app.get('/{*anything}', (req, res) => {
  console.log(req.params.anything);
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
})



const PORT = ENV.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
  dbConnection();
});