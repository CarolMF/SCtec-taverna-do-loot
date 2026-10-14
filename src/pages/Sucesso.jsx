// Confirmação da compra
import BotaoPixel from '../components/BotaoPixel';
import sucessoImg from '../assets/img/ui/sucess.png'

function Sucesso() {
    return (
        <main className='pagina-resultado pagina-sucesso'>
            <img src={sucessoImg} alt='Sucesso' className='img-resultado' />
            <div className='texto-resultado'>
                <h1>Compra Aprovada!</h1>
                <p>Agradecemos por sua compra na Taverna do Loot.</p>
                <p>Seus itens foram adquiridos com sucesso e em breve estarão a caminho.</p>
                <p>Boas aventuras!</p>
                
                <BotaoPixel to="/" variant="ouro">                                                                                
                VOLTAR AO CARRINHO                                                                                                         
                </BotaoPixel>
            </div>
        </main>
    );
}

export default Sucesso;