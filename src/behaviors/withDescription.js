const withDescription = (item) => ({
    getDesc() {
        retun`${this.description} is the description.`;
    },
    setDesc(description) {
        this.description = description;
        return `The description set for this task is: ${this.description}`;
    }
});

export { withDescription };