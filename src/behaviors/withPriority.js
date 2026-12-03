const withPriority = (item) => ({
    getPriority() {
        return this.priority;
    },
    setPriority(value) {
        const priorities = [
            'low', 'medium', 'high', 'urgent',
        ];

        if (value === '') {
            this.priority = 'low';
        } else {

            if (priorities.includes(value)) {
                this.priority = value;
            }

            return `Esta es la prioridad: ${this.priority}`;
        }

    }
});

export { withPriority };