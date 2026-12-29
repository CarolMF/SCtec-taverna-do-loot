import dadosLocais from "../../db.json";                                       
                                                                                
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";      
                                                                                
// Em produção (Netlify/Vercel), import.meta.env.PROD é true.                             
const USAR_DADOS_LOCAIS = import.meta.env.PROD;                                
                                                                                
// No db.json, o caminho da imagem é um texto ("/images/items/item_1.webp"), que o Vite
// não ajusta. Aqui ele ganha o subcaminho do site (ver `base` em vite.config.js).
function comImagemNoSite(produto) {
    return { ...produto, imagem: import.meta.env.BASE_URL + produto.imagem.replace(/^\//, "") };
}

const produtosLocais = dadosLocais.produtos.map(comImagemNoSite);

export async function buscarProdutos() {                                                      
    if (USAR_DADOS_LOCAIS) {                                                   
        return produtosLocais;
    }                                                                          
                                                                                
    // Se estiver em desenvolvimento, usa a API (com fallback de segurança) 
    try {                                                                      
        const resposta = await fetch(`${BASE_URL}/produtos`);                  
        if (!resposta.ok) {                                                    
            throw new Error(`Erro na requisição: ${resposta.status}`);         
        }                                                                      
        const produtos = await resposta.json();
        return produtos.map(comImagemNoSite);
    } catch (erro) {                                                           
        console.warn("API json-server indisponível. Usando dados locais como fallback:", erro);                                                     
        return produtosLocais;
    }                                                                          
}                                                                              
                                                                                
export async function buscarProdutoPorId(id) {                                 
    if (USAR_DADOS_LOCAIS) {                                                   
        const produto = produtosLocais.find((p) => String(p.id) ===
        String(id));                                                           
        return produto || null;                                                
    }                                                                          
                                                                                
    try {                                                                      
        const resposta = await fetch(`${BASE_URL}/produtos/${id}`);            
        if (!resposta.ok) {                                                    
            if (resposta.status === 404) {                                     
                return null;                                                   
            }                                                                  
            throw new Error(`Erro na requisição: ${resposta.status}`);         
        }                                                                      
        return comImagemNoSite(await resposta.json());
    } catch (erro) {                                                           
        console.warn(`API json-server indisponível para o item ${id}. Usando   
        fallback:`, erro);                                                     
        const produto = produtosLocais.find((p) => String(p.id) ===
        String(id));                                                           
        return produto || null;                                                
    }                                                                          
}