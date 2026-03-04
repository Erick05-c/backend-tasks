const fs = require('fs');
const path = require('path');
const { title } = require('process');
const { json } = require('stream/consumers');

const taskFile = path.join(__dirname, '..', 'data', 'tasks.txt');
const readTask = () => {
    try {
        if (!fs.existsSync(taskFile)) {
            return [];
        }
        const data = fs.readFileSync(taskFile, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const saveTask = (tasks) => {
    fs.writeFileSync(taskFile, JSON.stringify(tasks, null, 2));
};

exports.createTask = (req, res) => {
    const newTask = {
        id: Date.now(),
        title: req.body.title,
        completed: false
    }

    const tasks = readTask();
    tasks.push(newTask);
    saveTask(tasks);
    res.json(newTask);
}

exports.getTasks = (req, res) => {
    const task = readTask();
    res.json(task);
}

exports.deleteTask = (req, res) => {
    let tasks = readTask();
    const id = parseInt(req.body.id);

    tasks = tasks.filter(task => task.id !== id);
    saveTask(tasks);

    res.json({ message: 'Tarea eliminada con éxito' });
};


exports.updateTask = (req, res) => {
    let tasks = readTask();
    const id = parseInt(req.body.id);

    if (!id) {
        return res.status(400).json({ message: 'ID requerido' });
    }

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({ message: 'Tarea no encontrada' });
    }

    if (req.body.title !== undefined) {
        tasks[taskIndex].title = req.body.title;
    }

    if (req.body.completed !== undefined) {
        tasks[taskIndex].completed = req.body.completed;
    }

    saveTask(tasks);

    res.json({message: 'Tarea actualizada con éxito'});
};