// Aqui vamos criar a nossa barra de pesquisa.

// Aqui é o layout da nossa aplicação, quer dizer que aqui dentro vamos renderizar as coisa que vão aparecer sempre dentro nos nosso app.
import './App.layout.css';

export const AppLayout = ({ children }: React.PropsWithChildren) => {
  return (
    <div className='layout-base'>
      <div className='layout-header'>
        <a>Página Inicial</a>
        <a>Usuários</a>
      </div>
      <div className='children'>
        {children}
      </div>
    </div>
  );
};

/* Pra copia de três que você selecionar, basta usar o atalho ctrl + D. 
Esse comando, quando você coloca o cursor no inicil da palavra e aperta 
ele faz em efeito cascata e seleciona tudo relaciona a palavra que você selecionou.*/