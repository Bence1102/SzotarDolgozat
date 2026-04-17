import React,{useState,useContext, useEffect} from "react";
import { SzavakContext } from "../context/SzavakContext";

export default function SzavakKartya({adat}){
    const{setVisszajelzes} = useContext(SzavakContext);
    const[valaszottszoveg,setvalasztottszoveg] = useState(null);
    const[aktiv, setAktiv]= useState(true);
    useEffect(() =>{
        setAktiv(true);
        setvalasztottszoveg(null);
    },[adat])
    const ellenorzes=(vkey)=>{
        if(!aktiv) return;
        setAktiv(false);
        setvalasztottszoveg(vkey);
        if(vkey === adat.helyes){
            setVisszajelzes(true);
        }
    };
    return(
        <div>
            <div className="szavak-header">{adat.temanev}</div>
            <div className="szavak-grid">
                {['Angol','Magyar'].map(v=>(
                    <button key={v} 
                    disabled={!aktiv} 
                    onClick={() => ellenorzes(v)} 
                    className={`valasz-gomb 
                        ${!aktiv && v=== adat.helyes ? 'helyes':""}
                        ${!aktiv && valaszottszoveg === v && v !== adat.helyes ? 'hibas':""}`}
                    >
                    {adat[v]}
                    </button>
                ))}
            </div>
        </div>
    )
}