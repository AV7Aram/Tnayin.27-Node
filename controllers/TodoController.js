class TodoController {
    async getTodos(req, res) {
        try {
            const todos = await req.app.locals.services.todos.getTodos();
            res.render('index', {
                title: 'Todo List',
                todos,
                success: req.query.success,
                error: req.query.error
            });
        } catch (error) {
            console.log(error);
        }
    }

    async getTodo(req, res) {
        try {
            const { id } = req.params;
            const todo = await req.app.locals.services.todos.getTodo(id);
            if (!todo) {
                return res.redirect('?error=Todo not found');
            }
            res.render('show', { title: 'Todo Details', todo });
        } catch (error) {
            console.log(error);
        }
    }

    async showCreateForm(req, res) {
        res.render('create', { title: 'Create New Todo' });
    }

    async createTodo(req, res) {
        try {
            await req.app.locals.services.todos.createTodo(req.body);
            res.redirect('/');
        } catch (error) {
            console.log(error);
        }
    }

    async showEditForm(req, res) {
        try {
            const { id } = req.params;
            const todo = await req.app.locals.services.todos.getTodo(id);
            if (!todo) {
                return res.redirect('?error=Todo not found');
            }
            res.render('edit', { title: 'Edit Todo', todo });
        } catch (error) {
            console.log(error);
        }
    }

    async updateTodo(req, res) {
        try {
            const { id } = req.params;
            await req.app.locals.services.todos.updateTodo(id, req.body);
            res.redirect('/');
        } catch (error) {
            console.log(error);
        }
    }

    async deleteTodo(req, res) {
        try {
            const { id } = req.params;
            await req.app.locals.services.todos.deleteTodo(id);
            res.redirect('/');
        } catch (error) {
            console.log(error);
        }
    }

    async toggleComplete(req, res) {
        try {
            const { id } = req.params;
            await req.app.locals.services.todos.toggleTodoComplete(id);
            res.redirect('/');
        } catch (error) {
            console.log(error);
        }
    }
}

module.exports = TodoController;