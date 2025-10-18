import { create, type StateCreator } from 'zustand'
import type { iTodoStoreActionsType, iTodoStoreStateType } from './todo-store.types';

const initialState : iTodoStoreStateType = {
    todos: []
}

const todoStore : StateCreator<iTodoStoreActionsType> = (set) => ({
    ...initialState,

    getTodos: () => {
        let todosList: iTodoStoreStateType['todos'] = [];
        set((state) => {
            todosList = state.todos;
            return state;
        });
        return todosList;
    },
    addTodos: (todo) => set(
        (state) => (
            { todos: [...state.todos, todo] }
        )
    ),
    editTodo: (id, completed) => set(
        (state) => ({
            todos: state.todos.map((todo) =>
                todo.id === id ? { ...todo, completed } : todo
            )
        })
    ),
    deleteTodo: (id) => set(
        (state) => ({
            todos: state.todos.filter((todo) => todo.id !== id)
        })
    ),
    setComplete: (id) => set(
        (state) => ({
            todos: state.todos.map((todo) =>
                todo.id === id ? { ...todo, completed: true } : todo
            )
        })
    ),
    setIncomplete: (id) => set(
        (state) => ({
            todos: state.todos.map((todo) =>
                todo.id === id ? { ...todo, completed: false } : todo
            )
        })
    ),
})

export const useTodoStore = create()(todoStore)