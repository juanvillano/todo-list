const withTitle = (item) => ({
    getTitle() {
        return this.title;
    },
    setTitle(title) {
        this.title = title;
        return this.title;
    },
    checkTitle() {
        if (!this.title) {
            throw new Error('This task must have a title.');
        }
    },
});

export default withTitle;