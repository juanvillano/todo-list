const withPriority = (item) => ({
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

export default withPriority;