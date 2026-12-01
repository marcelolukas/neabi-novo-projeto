import express from "express";

import {initSchema } from './database/schema.js';
initSchema();
console.log('Schema carregado com sucesso')

const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req,res) => {
    res.send('Bem vindo ao Acervo NEABI');
})
app.listen(port, () =>{
    console.log('Servidor Acervo NEABI em execução');
});

