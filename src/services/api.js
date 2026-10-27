import dadosLocais from "../../db.json"

// Apenas usa a API caso esteja em ambiente de desenvolvimento
const BASE_URL = import.meta.env.VITE_API_URL ||              
                "http://localhost:3001";
const USAR_API = import.meta.env.VITE_USE_API === "true" || 
                import.meta.env.DEV;

export async function buscarProdutos() {
    if (!USAR_API) {
        return dadosLocais.produtos;
    }
    try {
        const resposta = await fetch(`${BASE_URL}/produtos`);
        if (!resposta.ok) {
            throw new Error(`Erro na requisição: ${resposta.status}`);
        }
        
        const dados = await resposta.json();
        return dados;
    } catch (erro) {
        console.error("Falha ao buscar produtos na API: ", erro);
        throw erro;
    }
}

export async function buscarProdutoPorId(id) {
    if (!USAR_API) {
        const produto = dadosLocais.produtos.find(p => String(p.id) === String(id))
        return produto || null;
    }
    try {
        const resposta = await fetch(`${BASE_URL}/produtos/${id}`);
        if (!resposta.ok) {
            if (resposta.status === 404) {
                // Retorna nulo para ser tratado posteriormente como item não encontrado.
                return null;
            }
            // Se não for 404, lança um erro genérico.
            throw new Error(`Erro na requisição: ${resposta.status}`);
        }
        
        const dados = await resposta.json();
        return dados;
    } catch (erro) {
        console.error(`Falha ao buscar produto ${id} na API da Taverna: ${erro}`);
        throw erro;
    }
}