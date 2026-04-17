import React,{useContext} from "react";
import { SzavakContext } from "../context/SzavakContext";
import SzavakKartya from "./SzavakKartya";

export default function SzavakLista(){
    const[szavak]= useContext(SzavakContext);
    return(
        <div>
            {szavak.map(t=><SzavakKartya key={t.id} adat={t.id}/>)}
        </div>
    );
}