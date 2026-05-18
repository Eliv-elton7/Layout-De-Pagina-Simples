/* Aqui estmamos criando um componente de lista*/

export const List = ({ children }: React.PropsWithChildren) => {

    return (
        <ol>
            {children}
        </ol>
    )
}

/*
export const List = ({ children }: React.PropsWithChildren<>) => {

Dentro disso aqui PropsWithChildren<> Você pode passar qualquer coisa, você pode usar um number, assim ficando <number>.

Você pode passara também <{ teste: string}>, se você passar assim, o seu código ficara desse geito: 

export const List = ({ children, teste }: React.PropsWithChildren<{ teste: string }>) =>

Esse caso ensinado a cima é u jeito de se fazer pra você usar de última forma, porque a melhor opção mesmo é usar interface mesmo.

    return (
        <ol>
            {children}
        </ol>
    )
}
 */