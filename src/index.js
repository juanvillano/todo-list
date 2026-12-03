/// Que puede hacer un to-do
// - Cambia un nombre / titulo
// - Guardar una descripción
// - Marcarse como completado o pendiente
// - Se puede priorizar y cambiar el nivel de prioridad
// - Tiene fecha limite y sabe si venció
// - Se asigna a un proyecto y cambia de proyecto
const configureTitle = (item) => ({
    getTitle() {
        console.log(`${this.title} es el titulo de esta tarea.`);
    },
    setTitle(title) {
        this.title = title;
        console.log(`Title was set to: ${this.title}`);
    },
    checkTitle() {
        if (!this.title) {
            throw new Error('This task must have a title.');
        }
    }
});

const configureDescription = (item) => ({
    getDesc() {
        console.log(`${this.description} is the description.`)
    },
    setDesc(description) {
        this.description = description;
        console.log(`The description set for this task is: ${this.description}`);
    }
});

const prioritize = (item) => ({
    getPriority() {
        console.log(`${this.priority}`)
    },
    setPriority(value) {
        const priotities = [
            'low', 'medium', 'high', 'urgent',
        ];

        if (value === '') {
            this.priority = 'low';
        } else {

            for (let i = 0; i < priotities.length; i++) {
                if (value == priotities[i]) {
                    this.priority = value;
                }
            }

            console.log(`Esta es la prioridad: ${this.priority}`);
        }

    }
});


function Todo(title, description, done = false, dueDate = null) {
    this.title = title;
    this.description = description;
    this.priority = 'low';
    this.checklist = [];
    // this.dueDate = dueDate;
    // this.notes = notes;


    return Object.assign(
        this,
        configureTitle(this),
        configureDescription(this),
        prioritize(this),
    )
}

