import express from 'express';

const app = express();
const port = Number(process.env.PORT || 4000);

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: '@rds/api' });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.info(`@rds/api scaffold listening on port ${port}`);
  });
}

export default app;
