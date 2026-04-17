import React,{createContext,useState,useEffect} from "react";
import api from "../services/api";

export const SzavakContext = createContext();
export const SzavakProvider = ({children}) =>{
    const[tema, setTema] = useState([]);
    const[szavak,setSzavak] = useState([]);
    
    useEffect(() => {
        api.get('/tema').then(res => setTema(res.data));
        api.get('/szavak').then(res => setSzavak(res.data));
    }, []);

    return(
        <SzavakContext.Provider value={{
            tema,szavak
        }}>
            {children}
        </SzavakContext.Provider>
    )
}