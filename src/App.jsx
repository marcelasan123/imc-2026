import { useState } from "react";
import "./App.css";

export default function App() {

    const [peso, setPeso] = useState("");
    const [altura, setAltura] = useState("");
    const [resultado, setResultado] = useState("");
    const [erro, setErro] = useState("");

    function mudarPeso(e){
        setPeso(e.target.value);
    }

    function mudarAltura(e){
        setAltura(e.target.value);
    }

    function calcular(){
        if(peso === "" || altura === ""){

            setResultado("");
            return;
        }

        const imc = peso / (altura * altura);

        setResultado(imc.toFixed(2));
        setErro("");
    }

    return (
        <div>

            <h2>Calculadora de IMC</h2>

            <p>Peso:</p>
            <input
                placeholder="Digite seu peso"
                value={peso}
                onChange={mudarPeso}
            />

            <p>Altura:</p>
            <input
                placeholder="Digite sua altura"
                value={altura}
                onChange={mudarAltura}
            />

            <br/><br/>
            <button onClick={calcular}>Calcular</button>

            {erro !== "" && <p>{erro}</p>}

            {resultado !== "" && (
                <p><b>IMC: {resultado}</b></p>
            )}

        </div>
    );
}