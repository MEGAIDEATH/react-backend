const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const app = express();
const port = 3000;

app.use(express.json());

const sequelizer = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite'
});

const Todo = sequelizer.define('Todo', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: DataTypes.STRING,
    description: DataTypes.STRING,
    completed: { type: DataTypes.BOOLEAN, defaultValue: false }
});

sequelizer.sync();

const cors = require('cors');
app.use(cors());

app.get('/', async (req, res) => {
    const todos = await Todo.findAll();
    res.json(todos);
});

app.post('/', async (req, res) => {
    const newTodo = await Todo.create(req.body);
    res.json(newTodo);
});

app.put('/:id', async (req, res) => {
    const todo = await Todo.findByPk(req.params.id);
    if (todo) {
        await todo.update(req.body); 
        res.json(todo);
    } else {
        res.status(404).json({ error: 'Todo not found' });
    }
});

app.delete('/:id', async (req, res) => {
    const todo = await Todo.findByPk(req.params.id);
    if (todo) {
        await todo.destroy();
        res.json({ message: `Todo ${req.params.id} deleted` });
    } else {
        res.status(404).json({ error: 'Todo not found' });
    }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});