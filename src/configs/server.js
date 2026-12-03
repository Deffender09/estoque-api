import express, { json, urlencoded } from 'express';
const app = express();

import {loggerMiddleware} from '../middleware/index.js';
import routes from '../routes/index.js'

app.use('/api', routes)

//middleware/
app.use(json());
// para formatar os dados do formulario
app.use(urlencoded({extended: true}));

app.use(loggerMiddleware)

export default app;