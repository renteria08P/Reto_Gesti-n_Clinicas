import { useEffect, useState } from "react";

function Clinicas () {

    const [nombre, setNombre] = useState("");
    const [ciudad, setCiudad] = useState("");
    const [clinicas, setClinicas] = useState([])

    const headers = {

        apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        "Content-Type": "application/json"
    }; 

      useEffect (() =>{
        ObtenerClinicas()
    }, [])


    const ObtenerClinicas = async () => {
        const res = await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/clinicas", {
            method: "GET",
            headers: headers,
        }); 

        const data = await res.json();
        setClinicas(data);
    };


    const agregarClinicas = async(e) => {
        e.preventDefault();
        
        await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/clinicas", {
            method: "POST", 

            headers: headers,
            body: JSON.stringify ({
                nombre: nombre,
                ciudad: ciudad
            }), 
        }
    ); 
    
    alert("Clinica Agregada");

    setNombre("");
    setCiudad("");

    ObtenerClinicas();

}; 
    return (
        <div className="card-clinica">
            <h2>CLINICAS</h2>
            <form onSubmit={agregarClinicas}>
                <input
                    placeholder="Nombre de la clínica"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                />

                <input
                    placeholder="Ciudad"
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                />
                <button type="submit">Agregar Clínica</button>
            </form>

            {/* <h3>Lista de Clinicas</h3>
            <ul>
                {clinicas.map((c) => (
                    <>
                    <strong>{c.nombre}</strong>
                    <strong>{c.ciudad}</strong>
                    </>
                ))}

            </ul> */}
        </div>
    )
}

export default Clinicas;