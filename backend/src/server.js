import express from "express"
import dotenv from 'dotenv'
import morgan from 'morgan'
import path from 'path'
const app = express();
dotenv.config()

import authRoutes from './routes/authRoutes.js'

const __dirname = path.resolve();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/dist')))

if (process.env.NODE_ENV === 'development') {
  console.log(`Mode: development`);
  app.use(morgan('dev'))
}
if (process.env.NODE_ENV === 'production') {
  console.log(`Mode: production`);
}

app.use('/api/auth', authRoutes);

app.get('/{*anything}', (req, res) => {
  console.log(req.params.anything);
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
})



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});