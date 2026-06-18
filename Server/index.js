const express = require('express');
const app = express();
const cors = require('cors');

app.use(express.json());
app.use(cors());

// Simple request logger to help debug 4xx/5xx responses
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

const db = require('./models')

const postRouter = require('./routes/posts')
app.use("/posts",postRouter);

const commentsRouter = require('./routes/comments')
app.use("/comments",commentsRouter);

const usersRouter = require('./routes/users')
app.use("/auth",usersRouter);

const likesRouter = require('./routes/Likes')
app.use("/likes",likesRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Server is running' })
})

// Global error handler — logs error and returns JSON for easier client debug
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err && err.stack ? err.stack : err);
  res.status(err && err.status ? err.status : 500).json({ error: err && err.message ? err.message : 'Internal server error' });
});

db.sequelize.sync({ alter: true }).then(() => {
  app.listen(3001, () => {
    console.log('Server is running on port 3001');
  });
});
