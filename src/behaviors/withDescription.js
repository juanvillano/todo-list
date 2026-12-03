const withDescription = (item) => ({
    getDesc() {
        console.log(`${this.description} is the description.`)
    },
    setDesc(description) {
        this.description = description;
        console.log(`The description set for this task is: ${this.description}`);
    }
});

export default withDescription;