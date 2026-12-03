const withTitle = (item) => ({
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

export default withTitle;