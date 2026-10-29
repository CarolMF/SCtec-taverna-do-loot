import { describe, it, expect } from 'vitest';                                 
import { filtrarProdutos } from '../busca.js';                                 
                                                                                
describe('filtrarProdutos', () => {                                            
    // Lista simulada para os testes                                           
    const produtosMock = [                                                     
        { id: '1', nome: 'Espada Longa de Aço Élfico' },                       
        { id: '2', nome: 'Escudo de Carvalho com Forja Anã' },                 
        { id: '3', nome: 'Poção de Cura Maior' },                              
    ];                                                                         
                                                                                
    it('deve encontrar produtos por correspondência de texto sem diferenciar maiúsculas de minúsculas (Caminho Feliz)', () => {                         
        const resultado = filtrarProdutos(produtosMock, 'espada');             
        expect(resultado).toHaveLength(1);                                     
        expect(resultado[0].nome).toBe('Espada Longa de Aço Élfico');          
                                                                                
        const resultadoMaiusculo = filtrarProdutos(produtosMock, 'POÇÃO');     
        expect(resultadoMaiusculo).toHaveLength(1);                            
        expect(resultadoMaiusculo[0].nome).toBe('Poção de Cura Maior');        
    });                                                                        
                                                                                
    it('deve retornar array vazio caso nenhum produto corresponda ao termo (Caminho Triste)', () => {                                                 
        const resultado = filtrarProdutos(produtosMock, 'pistola laser');      
        expect(resultado).toEqual([]);                                         
    });                                                                        
                                                                                
    it('deve retornar a lista completa quando o termo de busca for vazio ou apenas espaços (Caminho Triste/Borda)', () => {                            
        const resultadoVazio = filtrarProdutos(produtosMock, '');              
        expect(resultadoVazio).toEqual(produtosMock);                          
                                                                                
        const resultadoEspacos = filtrarProdutos(produtosMock, '   ');         
        expect(resultadoEspacos).toEqual(produtosMock);                        
    });                                                                        
                                                                                
    it('deve retornar array vazio se a lista de produtos fornecida não for um array (Caminho Triste/Borda)', () => {                                     
        expect(filtrarProdutos(null, 'espada')).toEqual([]);                   
        expect(filtrarProdutos(undefined, 'espada')).toEqual([]);              
    });                                                                        
});