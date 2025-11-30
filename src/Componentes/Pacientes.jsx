import { useEffect, useState } from "react";

function Pacientes () {

    const [nombre, setNombre] = useState("");
    const [telefono, setTelefono] = useState("");
    const [idClinica, setIdClinica] = useState("");

    const [pacientes, setPacientes] = useState([]);
    const [clinicas, setClinicas] = useState([]);

     const headers = {
        apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        "Content-Type": "application/json"
    };

    const ObtenerPacientes = async () => {
        const res = await fetch ("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/pacientes", {
            method: "GET",
            headers: headers
        });

        const data = await res.json();
        setPacientes(data);
    };

       const ObtenerClinicas = async () => {
        const res = await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/clinicas", {
            method: "GET",
            headers: headers,
        }); 

        const data =  await res.json();
        setClinicas(data);
    };

    const agregarPaciente = async (e) => {
        e.preventDefault();

        await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/pacientes", {
            method: "POST",
            headers,
            body: JSON.stringify({
                nombre: nombre,
                telefono: telefono,
                id_clinica: idClinica
            })
        });

        setNombre("");
        setTelefono("");
        setIdClinica("");

        ObtenerPacientes();
    };

    useEffect (() => {
        ObtenerPacientes();
        ObtenerClinicas();
    }, []);

    return (
        <div className="card-paciente">
            <h2>PACIENTES</h2>
            <form onSubmit={agregarPaciente}>
                
                <input
                    placeholder="Nombre del Paciente"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                />

                <input
                    placeholder="Telefono"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                />

                <select 
                    value={idClinica}
                    onChange={(e) => setIdClinica(Number(e.target.value))}
                >
                    <option value="">Seleccione la Clínica</option>

                    {clinicas.map((c, i) => (
                        <option value={c.id_clinica}>{c.nombre}</option>
                    ))}
                </select>
 
                <button type="submit">Agregar Paciente</button>

                {/* <h3>Lista de Pacientes</h3>
            <ul>
                {pacientes.map((c) => (
                    <>
                    <strong>{c.nombre}</strong>
                    <strong>{c.telefono}</strong>
                    </>
                ))}

            </ul>   */}
            </form>
        </div>
    );
}

export default Pacientes; 