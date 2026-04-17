import React, { useContext } from "react";
import { SzavakContext } from "../context/SzavakContext";
import SzavakKartya from "./SzavakKartya";

export default function Tema() {
    const { tema, szures } = useContext(SzavakContext);
    return (
        <div>
            <label >Témák:
                <select
                    onChange={(e) => szures(e.target.value)}
                    className=""
                >
                    <option value="0">Összes</option>
                    {tema.map(k => (
                        <option key={k.id} value={k.id}>{k.temanev}</option>
                    ))}
                </select>
            </label >
        </div>
    )
}