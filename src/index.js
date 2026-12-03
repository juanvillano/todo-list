/// Que puede hacer un to-do
// - Cambia un nombre / titulo
// - Guardar una descripción
// - Marcarse como completado o pendiente
// - Se puede priorizar y cambiar el nivel de prioridad
// - Tiene fecha limite y sabe si venció
// - Se asigna a un proyecto y cambia de proyecto

import withTitle from "./behaviors/withTitle";
import withDescription from "./behaviors/withDescription";
import withPriority from "./behaviors/withPriority";


function Todo(title, description, done = false, dueDate = null) {
    this.title = title;
    this.description = description;
    this.priority = 'low';
    this.checklist = [];
    // this.dueDate = dueDate;
    // this.notes = notes;

    return Object.assign(
        this,
        withTitle(this),
        withDescription(this),
        withPriority(this),
    )
}

