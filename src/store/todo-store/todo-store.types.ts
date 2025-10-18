import type { iTodo } from '../../shared/types/index';

interface iTodoStoreStateType {
    todos: iTodo[];
}

interface iTodoStoreActionsType {
    todos: iTodo[];
    getTodos: () => iTodo[];
    addTodos: (todo: iTodo) => void;
    editTodo: (id: number, completed: boolean) => void;
    deleteTodo: (id: number) => void;
    setComplete: (id: number) => void;
    setIncomplete: (id: number) => void;
}

interface iTodoStore extends iTodoStoreStateType, iTodoStoreActionsType {}

export type { iTodoStore, iTodoStoreStateType, iTodoStoreActionsType }  