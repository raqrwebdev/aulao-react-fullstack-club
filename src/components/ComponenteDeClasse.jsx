import React from "react";

class ComponenteDeClasse extends React.Component {
    // Props e States, vc recebe no construtor.
    constructor(props) {
        super(props);

        // vc usa States assim. Não dá para usar Hooks nesse tipo de Componente, está em desuso.
        this.state = {
            message: "Hello World",
        };
    }

    // Funciona igual o UseEffect aqui dentro.
    componentDidMount() {
        console.log(
            "É executado quando o usuário acessa o sistema pela primeira vez."
        );
    }

    render() {
        return (
            <div>
                <h1>Componente de Classe</h1>
                <p>{this.state.message}</p>
            </div>
        );
    }
}

export default ComponenteDeClasse;
