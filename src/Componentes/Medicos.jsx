import { useEffect, useState } from "react";

function Medicos () {

    const [nombre, setNombre] = useState("");
    const [especialidad, setEspecialidad] = useState("");
    const [idClinica, setIdClinica] = useState("");
    
    const [medicos, setMedicos] = useState ([]);
    const [clinicas, setClinicas] =  useState([]);

    const headers = {
        apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        "Content-Type": "application/json"
    };

    const obtenerMedicos = async () => {
        const res = await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/medicos", {
            method: "GET",
            headers
        });

        const data = await res.json();
        setMedicos(data);
    };

    const ObtenerClinicas = async () => {
        const res = await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/clinicas", {
            method: "GET",
            headers: headers,
        }); 

        const data =  await res.json();
        setClinicas(data);
    };

    const agregarMedico = async (e) => {
        e.preventDefault(); 

        await fetch ("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/medicos", {
            method: "POST",
            headers,
            body: JSON.stringify({
                nombre: nombre,
                especialidad: especialidad,
                id_clinica: idClinica
    
            })
        }); 

        alert("Médico Agregado");

        setNombre("");
        setEspecialidad("");
        setIdClinica("")

        obtenerMedicos();
    };

    useEffect (() => {
        obtenerMedicos();
        ObtenerClinicas();
    }, []);
    
    return (
        <div className="card-medico">
            <h2>MEDICOS</h2>
            <form onSubmit={agregarMedico}>
                
                <input
                    placeholder="Nombre del Medico"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                />

                <input
                    placeholder="Especialidad"
                    value={especialidad}
                    onChange={(e) => setEspecialidad(e.target.value)}
                />

                <select 
                    value={idClinica}
                    onChange={(e) => setIdClinica(e.target.value)}
                >
                    <option value="">Seleccione la Clínica</option>

                    {clinicas.map((c) => (
                        <option value={c.id_clinica}>{c.nombre}</option>
                    ))}
                </select>

                <button type="submit">Agregar Médico</button>

                {/* <h3>Lista de Medicos</h3>
            <ul>
                {medicos.map((c) => (
                    <>
                    <strong>{c.nombre}</strong>
                    <strong>{c.especialidad}</strong>
                    </>
                ))}

            </ul> */} 
            </form>
        </div>
    );
}

export default Medicos;