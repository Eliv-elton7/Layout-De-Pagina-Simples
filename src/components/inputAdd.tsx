/*Esse arquivo vai ser responsável por encapsular o nosso componente de input junto com o botão de adicionar.*/

import { useState } from "react";

interface InputAddProps {
    onAdd(value: string): void;
}
export const InputAdd = (props: InputAddProps) => {
  const [value, setValue] = useState('');

  const handleAdd = () => {
    props.onAdd(value);
    setValue(''); 
  }

  return (
    <div>
      <input 
        value={value} 
        onChange={(e) => setValue(e.target.value)} 
      />

      <button onClick={handleAdd}>
        Adicionar
      </button>
    </div>
  );
};

/* Tudo no React é compoente, uma página é um compoente, uma aplicação é um compoente, dentro dele tudo é compoente, é compoentizar. */