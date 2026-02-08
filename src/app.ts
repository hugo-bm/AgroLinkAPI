import express from 'express';

import helmet from 'helmet';
import 'express-async-errors';



export const app = express();

app.use(helmet());
app.use(express.json());
