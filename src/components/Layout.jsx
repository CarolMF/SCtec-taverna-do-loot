import { Outlet } from 'react-router-dom';                       
import { Header } from './Header.jsx';                           
import { Footer } from './Footer.jsx';                           
                                                                    
export function Layout() {                                       
    return (                                                     
        <div className="app-layout">                             
            <Header />                                           
            <main className="conteudo-principal">                
                <Outlet />                                       
            </main>                                              
            <Footer />                                           
        </div>                                                   
    );                                                           
}