class TodoService {
    constructor(models) {
        this.models = models;
    }

    async getTodos() {
        try {
            const todos = await this.models.todos.find().sort({ createdAt: -1 });
            return todos;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    async getTodo(id) {
        try {
            const todo = await this.models.todos.findById(id);
            return todo;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    async createTodo(body) {
        try {
            const newTodo = new this.models.todos(body);
            const todo = await newTodo.save();
            return todo;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    async deleteTodo(id) {
        try {
            const deletedTodo = await this.models.todos.findByIdAndDelete(id);
            return deletedTodo;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    async updateTodo(id, body) {
        try {
            const updatedTodo = await this.models.todos.findByIdAndUpdate(
                id,
                body,
                { new: true, runValidators: true }
            );
            return updatedTodo;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    async toggleTodoComplete(id) {
        try {
            const todo = await this.models.todos.findById(id);
            const updatedTodo = await this.models.todos.findByIdAndUpdate(
                id,
                { completed: !todo.completed },
                { new: true }
            );
            return updatedTodo;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }
}

module.exports = TodoService;