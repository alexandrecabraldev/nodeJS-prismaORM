import express from 'express';
import { router } from './routes/clientes_routers.js';

const app = express();
const PORT = 3001;

app.use(express.json());

app.use('/clientes', router);


app.listen(PORT, () => {
    console.log(`Aplicação executando na porta ${PORT}`);
});
