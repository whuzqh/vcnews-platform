const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;
const authRouter = require('./routes/auth');
const apiRouter = require('./routes/api');

app.use(cors());
app.use(express.json());

// API路由
app.use('/api/auth', authRouter);
app.use('/api', apiRouter);

app.get('/', (req, res) => {
  res.send('VCNews Platform 后端服务');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});