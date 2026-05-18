import { useState } from "react";
import { InputAdd } from "./components/inputAdd";
import { TodoItem } from "./components/TodoItem";
import { List } from "./components/List";

export function App() {
  const [list, setList] = useState([
    { id: "1", label: "Fazer café", complete: false },
    { id: "2", label: "Fazer café", complete: false },
    { id: "3", label: "Fazer almoço", complete: false },
    { id: "4", label: "Fazer o jantar", complete: false },
  ]);

  const handleAdd = (value: string) => {
    setList([
      ...list,
      { id: (list.length + 1).toString(), complete: false, label: value },
    ]);
  };

  const handleRemove = (id: string) => {
    setList([...list.filter((item) => item.id !== id)]);
  };

  const handleComplete = (id: string) => {
    setList([
      ...list.map((item) => ({
        ...item,
        complete: item.id === id ? true : item.complete,
      })),
    ]);
  };

  return (
    <div>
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
    </div>
  );
}

/* Essa função do terminal npm add miragejs instala a lib mirage, ele fica na devDependencies do package.json, essa é um lib que op que colocarmos dentro, ele não pra nossa pasta de desenvolvimento, quer dizer que o que está nessa não vai ser mandado para o nosso projeto. Ela só vai estar no ambiente de dessenvolvimento, mas não vai pra produção. */