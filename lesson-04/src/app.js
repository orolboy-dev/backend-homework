import express from 'express';
import { requestContext, requireJson, validatePreview } from './middleware.js';

const app = express();
const PORT = 3001;

app.use(requestContext);
app.use(express.json());

app.post('/api/previews', requireJson, validatePreview, (req, res) => {
  return res.status(200).json({
    message: 'Preview created',
    preview: res.locals.preview
  });
});

app.listen(PORT, () => {
  console.log(`Server ishladi: http://localhost:${PORT}`);
});
