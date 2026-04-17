import React, {useContext} from "react";
import { SzavakContext } from "../context/SzavakContext";
import SzavakKartya from "../components/SzavakKartya";


export default function FoPages () {
    const {tema,szavak,szures,loading} = useContext(SzavakContext);
    
    return(
        <div className="container">
            <header>
                <h1>Feladatok</h1>
            </header>
            <div className="szuro-resz">
                <label>Válasz témát</label>
                <select onChange= {(e) => szures(e.target.value)}>
                    <option value="0">Összes téma</option>
                    {tema.map(k =>(
                        <option key={k.id} value={k.id}>{k.temanev}</option>
                    ))}
                </select>
            </div>
            {loading ? <p>Betöltés..</p>:(
                <div className="szavak-lista">
                    {szavak.map(t =><SzavakKartya key={t.id} adat={t}/>)}
                </div>
            )}
        </div>
    );
};
