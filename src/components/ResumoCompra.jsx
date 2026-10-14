// Resumo do total da compra e botão de finalizar
import { formatarMoeda } from "../utils/formatarMoeda";
import BotaoPixel from "./BotaoPixel.jsx"

function ResumoCompra({total}) {
    return (
        <div className="resumo-compra">
            <h2>Resumo do Pedido</h2>
            <div className="resumo-linha">
                <span>Total: </span>
                <strong>{formatarMoeda(total)}</strong>
            </div>
            {/* Botão que acessa a rota de pagamento */}
            <BotaoPixel to='/pagamento' variant="ouro">
                CONTINUAR
            </BotaoPixel>
        </div>
    )
}

export default ResumoCompra;