import dadosLocais from "../../db.json";                                       
                                                                                
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";      
                                                                                
// Em produção (Netlify/Vercel), import.meta.env.PROD é true.                             
const USAR_DADOS_LOCAIS = import.meta.env.PROD;                                
                                                                                
export async function buscarProdutos() {                                                      
    if (USAR_DADOS_LOCAIS) {                                                   
        return dadosLocais.produtos;                                           
    }                                                                          
                                                                                
    // Se estiver em desenvolvimento, usa a API (com fallback de segurança) 
    try {                                                                      
        const resposta = await fetch(`${BASE_URL}/produtos`);                  
        if (!resposta.ok) {                                                    
            throw new Error(`Erro na requisição: ${resposta.status}`);         
        }                                                                      
        return await resposta.json();                                          
    } catch (erro) {                                                           
        console.warn("API json-server indisponível. Usando dados locais como fallback:", erro);                                                     
        return dadosLocais.produtos;                                           
    }                                                                          
}                                                                              
                                                                                
export async function buscarProdutoPorId(id) {                                 
    if (USAR_DADOS_LOCAIS) {                                                   
        const produto = dadosLocais.produtos.find((p) => String(p.id) ===      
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
        return await resposta.json();                                          
    } catch (erro) {                                                           
        console.warn(`API json-server indisponível para o item ${id}. Usando   
        fallback:`, erro);                                                     
        const produto = dadosLocais.produtos.find((p) => String(p.id) ===      
        String(id));                                                           
        return produto || null;                                                
    }                                                                          
}