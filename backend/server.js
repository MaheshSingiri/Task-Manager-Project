const express = require('express');
const cors = require('cors');
const tasksRouter = require('./src/routes/tasks.router');
const insightsRouter = require('./src/routes/insights.router');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/tasks', tasksRouter);
app.use('/insights', insightsRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Task Tracker API is running' });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
