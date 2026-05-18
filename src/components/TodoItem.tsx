/*Aqui é pra componentizar os nossos itens que é das nossas ol da list map item, quer dizer que vamos componentizar os nossos itens do list item.*/

interface ITodoItemProps {
    id: string;
    label: string;
    complete: boolean;

    onRemove(): void;
    onComplete(): void;
}
export const TodoItem = ({ id, label, complete, onRemove, onComplete }: ITodoItemProps) => {
  return (
    <li key={id}>
      {label}

      {complete ? "Concluido" : ""}

      <button onClick={onComplete}>
        Concluir
      </button>
      <button onClick={onRemove}>
        Remover
      </button>
    </li>
  );
};
/* Shift + alt + i pra mudar tudo ao mesmo tempo. */