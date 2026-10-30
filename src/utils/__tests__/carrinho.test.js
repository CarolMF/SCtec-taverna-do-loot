import { describe, it, expect } from 'vitest';                                 
import { validarQuantidade } from '../carrinho.js';                            
                                                                                
describe('validarQuantidade', () => {                                          
    it('deve aprovar a quantidade quando ela estiver dentro dos limites de estoque (Caminho Feliz)', () => {                                          
        const resultado = validarQuantidade(3, 5);                             
        expect(resultado).toEqual({                                            
            quantidade: 3,                                                     
            atingiuLimite: false,                                              
            motivo: null,                                                      
        });                                                                    
    });                                                                        
                                                                                
    it('deve barrar com status "esgotado" caso o estoque seja 0 ou negativo (Caminho Triste)', () => {                                                 
        const resultado = validarQuantidade(1, 0);                             
        expect(resultado).toEqual({                                            
            quantidade: 0,                                                     
            atingiuLimite: true,                                               
            motivo: 'esgotado',                                                
        });                                                                    
    });                                                                        
                                                                                
    it('deve travar a quantidade no estoque máximo se o usuário pedir mais do que o disponível (Caminho Triste)', () => {                                
        const resultado = validarQuantidade(10, 5);                            
        expect(resultado).toEqual({                                            
            quantidade: 5,                                                     
            atingiuLimite: true,                                               
            motivo: 'maximo',                                                  
        });                                                                    
    });                                                                        
                                                                                
    it('deve travar no mínimo de 1 unidade caso a quantidade solicitada seja menor que 1 (Caminho Triste/Borda)', () => {                               
        const resultadoZero = validarQuantidade(0, 5);                         
        expect(resultadoZero).toEqual({                                        
            quantidade: 1,                                                     
            atingiuLimite: true,                                               
            motivo: 'minimo',                                                  
        });                                                                    
                                                                                
        const resultadoNegativo = validarQuantidade(-3, 5);                    
        expect(resultadoNegativo).toEqual({                                    
            quantidade: 1,                                                     
            atingiuLimite: true,                                               
            motivo: 'minimo',                                                  
        });                                                                    
    });                                                                        
});