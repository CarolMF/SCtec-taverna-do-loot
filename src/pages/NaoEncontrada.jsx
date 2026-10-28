import { Link } from 'react-router-dom';

function NaoEncontrada() {
    return (
        <section className="pagina-nao-encontrada">
            <h1>404 - Caminho Inexistente</h1>
            <p>Você se perdeu nas masmorras!</p>
            <Link to="/produtos" className="nav-link">       
                Voltar ao Catálogo                                     
            </Link>
        </section>
    )
}

export default NaoEncontrada;