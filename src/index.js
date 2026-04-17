import express from 'express';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API funcionando');
});

app.post('/users', async (req, res) => {
  try {
    const { nome, telefone } = req.body;

    if (!nome || !telefone) {
      return res.status(400).json({ erro: 'nome e telefone são obrigatórios' });
    }

    const user = await prisma.user.create({
      data: { nome, telefone }
    });

    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: 'erro ao criar usuário' });
  }
});

app.get('/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: 'erro ao buscar usuários' });
  }
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});