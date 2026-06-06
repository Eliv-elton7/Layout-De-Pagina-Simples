/*  Aqui foi pra importar o axios na sua aplicação, o axios é uma lib de requisições HTTP

Here's how to import axios into your application. Axios is an HTTP request library;.

*/
import axios from 'axios';

const axiosInstance = axios.create();

export interface ITodo {
    id: string;
    label: string;
    complete: boolean;
}

interface ITodoWithoutId {
    label: string;
    complete: boolean;
}  

export const TodoAPI = {
    async getAll() {
        const response = await axiosInstance.get('/api/todos');
        
        return response.data.todos as ITodo[];
    },
    async create(data: ITodoWithoutId) {
        const response = await axiosInstance.post('/api/todos', data);
        
        return response.data.todos as ITodo;
    },
    async updateById(id: string, data: Partial<ITodoWithoutId>) {
        await axiosInstance.put(`/api/todos/${id}`, data);
        
        return;
    },
    async deleteById(id: string) {
        await axiosInstance.delete(`/api/todos/${id}`);
        
        return;
    },
};

/*
Pra instalar o axios no seu projeto basta usar a função npm install axios.
*/