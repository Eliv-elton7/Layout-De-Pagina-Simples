/* Uma pasta mocks no React serve para armazenar dados fictícios ou simulações de serviços (como APIs). Ela é usada principalmente para acelerar o desenvolvimento, criar protótipos de interfaces sem depender do backend e garantir testes isolados e confiáveis.

In React, a mocks folder is used to store dummy data or simulations of services (such as APIs). It's primarily used to speed up development, create interface prototypes without relying on the backend, and ensure isolated and reliable testing.
*/
 
/* Um arquivo .ts é um arquivo de código-fonte escrito em TypeScript. Ele serve para adicionar uma camada de segurança e organização ao JavaScript, permitindo definir "tipos" de dados (como textos ou números). Isso ajuda a encontrar e corrigir erros antes mesmo do programa rodar.

A .ts file is a source code file written in TypeScript. It serves to add a layer of security and organization to JavaScript, allowing you to define data "types" (such as text or numbers). This helps to find and correct errors even before the program runs.
*/


import { createServer, Model } from "miragejs";

createServer({
    models: {
        todos: Model,
    },
    routes() {
        this.namespace = 'api';

        this.get('/todos', () => {
            return [
                { id: '1', label: 'Todo 1', complete: true }
            ]
        });
    },
})