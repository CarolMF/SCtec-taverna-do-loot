import { describe, it, expect } from 'vitest';                                 
    import validaCartao from '../pagamento.js';                                    
                                                                                   
    describe('validaCartao (Anti-Fraude da Taverna)', () => {                      
        it('deve aprovar cartões com 16 dígitos variados, mesmo com espaços ou traços (Caminho Feliz)', () => {                                           
            expect(validaCartao('1234 5678 9101 1121')).toBe(true);                
            expect(validaCartao('1234-5678-9101-1121')).toBe(true);                
            expect(validaCartao('9876543210987654')).toBe(true);                   
        });                                                                        
                                                                                   
        it('deve reprovar e identificar como tentativa de golpe se todos os 16 dígitos forem iguais (Caminho Triste)', () => {                            
            // Exemplo: 1111 1111 1111 1111                                        
            expect(validaCartao('1111 1111 1111 1111')).toBe(false);               
            expect(validaCartao('2222-2222-2222-2222')).toBe(false);               
            expect(validaCartao('9999999999999999')).toBe(false);                  
            expect(validaCartao('0000 0000 0000 0000')).toBe(false);               
        });                                                                        
    });