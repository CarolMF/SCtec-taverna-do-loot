import { useState, useMemo, useEffect, useCallback } from 'react';
import { CarrinhoContext } from './CarrinhoContext.js';
import { validarQuantidade } from '../utils/carrinho.js';
import Snackbar from '@mui/material/Snackbar';                                 
import Alert from '@mui/material/Alert';

export function CarrinhoProvider({ children }) {
    const STORAGE_KEY = '@taverna-do-loot:carrinho';              
    const [itens, setItens] = useState(() => {                                 
        try {                                                                  
            const dadosSalvos = localStorage.getItem(STORAGE_KEY);             
            return dadosSalvos ? JSON.parse(dadosSalvos) : [];                 
        } catch (erro) {                                                       
            console.error("Erro ao carregar carrinho do localStorage:", erro); 
            return [];                                                         
        }                                                                      
    });

    // Estado para o Toaster/Aviso                                             
    const [aviso, setAviso] = useState({                                       
        aberto: false,                                                         
        mensagem: '',                                                          
        severidade: 'warning', // 'warning', 'info', 'error', 'success'        
    });                                                                        
                                                                                
    const exibirAviso = useCallback((mensagem, severidade = 'warning') => {    
        setAviso({ aberto: true, mensagem, severidade });                      
    }, []);                                                                    
                                                                                
    const fecharAviso = (event, reason) => {                                   
        if (reason === 'clickaway') return; // Evita fechar se clicar fora sem querer                                                                 
        setAviso((prev) => ({ ...prev, aberto: false }));                      
    };
        
    useEffect(() => {                                                          
            try {                                                                  
                localStorage.setItem(STORAGE_KEY, JSON.stringify(itens));          
            } catch (erro) {                                                       
                console.error("Erro ao salvar carrinho no localStorage:", erro);   
            }                                                                      
        }, [itens]);    
                                                                
    function adicionarItem(produto) {                                            
                                          
        setItens((itensAtuais) => {                                              
            const itemExistente = itensAtuais.find((item) => item.id ===         
            produto.id);                                                         
            const quantidadeAtual = itemExistente ? itemExistente.quantidade : 0;
            const quantidadeDesejada = quantidadeAtual + 1;                      
                                                                                     
            const validacao = validarQuantidade(quantidadeDesejada,              
            produto.estoque);                                                    
                                                                                                                       
            if (validacao.atingiuLimite && validacao.motivo === "esgotado") {    
                exibirAviso("Este item está esgotado no estoque da Taverna!");         
                return itensAtuais; // Não altera nada no carrinho               
            }                                                                    
                                                                                                  
            if (validacao.atingiuLimite && validacao.motivo === "maximo") {      
                exibirAviso(`Limite de estoque atingido! Temos apenas                  
                ${produto.estoque} unidades disponíveis deste item na Taverna.`);           
                return itensAtuais; // Já estava no máximo, não soma mais nada   
            }                                                                    
                                                                                                      
            if (itemExistente) {                                                 
                return itensAtuais.map((item) =>                                 
                    item.id === produto.id                                       
                        ? { ...item, quantidade: validacao.quantidade }          
                        : item                                                   
                );                                                               
            }                                                                    
                                                                                       
            return [...itensAtuais, { ...produto, quantidade:                    
            validacao.quantidade }];                                             
        });                                                                      
    }

    function alterarQuantidade(id, novaQuantidade) {
        setItens((itensAtuais) => {
            const produto = itensAtuais.find((item) =>      
                item.id === id);
            if (!produto) return itensAtuais;

            const validacao = validarQuantidade(novaQuantidade,              
            produto.estoque);

            if (validacao.atingiuLimite && validacao.motivo === "maximo") {      
                exibirAviso(`Limite de estoque atingido! Temos apenas                  
                ${produto.estoque} unidades disponíveis deste item na Taverna.`);           
                return itensAtuais; 
            } 
             
            if (validacao.atingiuLimite && validacao.motivo === "minimo") {      
                exibirAviso(`Quantidade mínima atingida.`);           
                return itensAtuais;  
            }

            return itensAtuais.map((item) => item.id === id ? 
            { ...item, quantidade: validacao.quantidade } : item                                                               
            );

        });
        
    }
    function removerItem(id) {
        setItens((itensAtuais) => itensAtuais.filter((item) => 
            item.id !== id)
        );
    }
    const limparCarrinho = useCallback(() => {                                     
        setItens([]);                                                              
    }, []);

    // Cálculos com useMemo:                             
    const quantidadeTotal = useMemo(() => {
        return itens.reduce((acumulador, item) => acumulador + item.quantidade, 0) 
    }, [itens]);
                                    
    const valorTotal = useMemo(() => {
        return itens.reduce((acumulador, item) => 
            acumulador + (item.preco * item.quantidade), 0);
    }, [itens]);                                          
                                                                
    return (                                                  
        <CarrinhoContext.Provider value={{ 
            itens,
            adicionarItem,                                                           
            alterarQuantidade,                                                       
            removerItem,                                                             
            limparCarrinho,                                                          
            quantidadeTotal,                                                         
            valorTotal
            }}>                              
            {children}

             {/* Toaster do Material UI estilizado no tema da Taverna */}       
            <Snackbar                                                          
                open={aviso.aberto}                                            
                autoHideDuration={3500}                                        
                onClose={fecharAviso}                                          
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}        
                sx={{ marginTop: '70px' }} // Posiciona logo abaixo do Header  
                fixo                                                           
            >                                                                  
                <Alert                                                         
                    onClose={fecharAviso}                                      
                    severity={aviso.severidade}                                
                    sx={{                                                      
                        fontFamily: 'inherit',                                 
                        backgroundColor: '#2b1d0c',                            
                        color: 'var(--cor-pergaminho)',                        
                        border: '2px solid #8b5a2b',                           
                        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.8)',            
                        fontWeight: 'bold',                                    
                        fontSize: '0.85rem',                                   
                        '& .MuiAlert-icon': {                                  
                            color: 'var(--cor-ouro)',                          
                        },                                                     
                    }}                                                         
                >                                                              
                    {aviso.mensagem}                                           
                </Alert>                                                       
            </Snackbar>                                       
        </CarrinhoContext.Provider>                           
    );                                                        
}