import express from 'express'
import connectToDatabase from './db.js'

const app = express()
const port = 3000
let db;

app.use(express.json())

app.listen(port, async () => {
    db = await connectToDatabase('todo-project-db')
    console.log(`todo app backend server started at port ${port}`)
})

app.get('/test', (req, res) => {
    res.send('API is up!!')
})

app.post('/create-todo', async (req, res) => {
    try {
        let body = req.body;
        await db.collection('todo').insertOne(body);
        res.status(201).json({ msg: "todo inserted successfully" })
    } catch (error) {
        res.status(500).json({ msg: "internal server occur" })
    }
})

app.get('/read-todos', async (req, res) => {
    try {
        let todoList = await db.collection('todo').find().toArray();
        res.status(200).json(todoList)
    } catch (error) {
        res.status(500).json({ msg: "internal server occur" })
    }
})
app.patch('/update-todo/:id', async (req, res) => {
    try {
        let todoId = req.params.id;
        let body = req.body;
        await db.collection('todo').updateOne({ _id: new MongoClient.ObjectId(todoId) }, { $set: body });
        res.status(200).json({ msg: "todo updated successfully" })
    } catch (error) {
        res.status(500).json({ msg: "internal server occur" })
    }
})
app.delete('/delete-todo/:id', async (req, res) => {
    try {
        let todoId = req.params.id;
        await db.collection('todo').deleteOne({ _id: new MongoClient.ObjectId(todoId) });
        res.status(200).json({ msg: "todo deleted successfully" })
    } catch (error) {
        res.status(500).json({ msg: "internal server occur" })
    }
})

import { MongoClient } from 'mongodb';
