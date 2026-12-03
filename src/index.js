import "./styles/index.css";
import withTitle from "./behaviors/withTitle.js";
import { withDescription } from "./behaviors/withDescription.js";
import { withPriority } from "./behaviors/withPriority.js";


/// Que puede hacer un to-do
// - Cambia un nombre / titulo
// - Guardar una descripción
// - Marcarse como completado o pendiente
// - Se puede priorizar y cambiar el nivel de prioridad
// - Tiene fecha limite y sabe si venció
// - Se asigna a un proyecto y cambia de proyecto


function Todo(title, description, done = false, dueDate = null) {
    this.title = title;
    this.description = description;
    this.priority = 'low';
    this.checklist = [];
    this.done = done;
    this.dueDate = dueDate;

    return Object.assign(
        this,
        withTitle(this),
        withDescription(this),
        withPriority(this),
    );
}


const task = new Todo('New task', 'This is a description of the task.');
console.log(task.getTitle());
console.log(task.description);
console.log(task.priority);