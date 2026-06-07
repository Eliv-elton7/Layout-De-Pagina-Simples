import { AppLayout } from "./shared/layout/App.layout";
import { Home } from "./pages/Home";

export function App() {
  
  return (
    <AppLayout>
      <Home />
    </AppLayout>
  );
}

/* Com o miraje ele só vai para o ambiente de dessenvolvimento, mas não vai pra produção. 

Com o alt + seta pra cima ou pra baixo: ele move a linha que você está
*/