import express, { json, urlencoded } from 'express';
const app = express();

import {loggerMiddleware} from '../middleware/index.js';
import routes from '../routes/index.js'

//middleware/
app.use(json());
// para formatar os dados do formulario
app.use(urlencoded({extended: true}));

app.use('/api', routes)

app.use(loggerMiddleware)

export default app;