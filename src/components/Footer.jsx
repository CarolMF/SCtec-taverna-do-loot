import styles from './Footer.module.css';                                      
                                                                                
export function Footer() {                                                     
    return (                                                                   
        <footer className={styles.rodapeTaverna}>                              
            <p className={styles.texto}>Taverna do Loot © - Equipando          
            aventureiros desde 2026</p>                                        
        </footer>                                                              
    );                                                                         
}                                                                              
                                                                                
export default Footer;