/* Aqui vamos criar a nossa homepage. Uma página simples com um título e um formulário para adicionar itens. */
import { useState, useEffect } from "react";
import { InputAdd } from "../components/inputAdd";
import { TodoItem } from "../components/TodoItem";
import { List } from "../components/List";
import { TodoAPI, type ITodo } from "../shared/services/api/TodoAPI";
import { PageLayout } from "../shared/layout/page-layout/PageLayout";

export function Home() {
  const [list, setList] = useState<ITodo[]>([]);

  useEffect(() => {
    TodoAPI.getAll().then((data) => setList(data));
  }, []);

  const handleAdd = (value: string) => {
    TodoAPI.create({ label: value, complete: false }).then((data) =>
      setList([...list, data]),
    );
  };

  const handleRemove = (id: string) => {
    TodoAPI.deleteById(id).then(() => {
      setList([...list.filter((item) => item.id !== id)]);
    });
  };

  const handleComplete = (id: string) => {
    TodoAPI.updateById(id, { complete: true }).then(() => {
      setList([
        ...list.map((item) => ({
          ...item,
          complete: item.id === id ? true : item.complete,
        })),
      ]);
    });
  };

  return (
    <PageLayout title="Página Inicial">
      <InputAdd onAdd={handleAdd} />

      <List>
        {list.map((listItem) => (
          <TodoItem
            key={listItem.id}
            id={listItem.id}
            label={listItem.label}
            complete={listItem.complete}
            onRemove={() => handleRemove(listItem.id)}
            onComplete={() => handleComplete(listItem.id)}
          />
        ))}
      </List>
    </PageLayout>
  );
}

/* Com o miraje ele só vai para o ambiente de dessenvolvimento, mas não vai pra produção. */
//Esse é um conceito de página, ou seja, um componente que representa uma página da nossa aplicação. Por no react tudo é um componente. Um componente pode ser usado como uma página.
