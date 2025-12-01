Sistema Básico de Gestión de Clínicas

1. Proyecto de consumo de API REST con Supabase

Este proyecto implementa un sistema básico para gestionar información de Pacientes, Médicos y Clínicas, haciendo uso de la API REST de Supabase.
Permite realizar operaciones GET (consultar registros) y POST (crear registros) sobre las tres tablas definidas en la base de datos.

----------------------------------------------------------

2. Tecnologías utilizadas
- Supabase (Base de datos + API REST)
- JavaScript 
- JSON para el envío y recepción de datos
- Postman (pruebas)

-----------------------------------------------------------

3. Ejemplos de uso
- Obtener registros (GET)
const ObtenerPacientes = async () => {
        const res = await fetch ("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/pacientes", {
            method: "GET",
            headers: headers
        });

        const data = await res.json();
        setPacientes(data);
}

- Crear registro (POST)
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
}

-------------------------------------------------------

4. Ejecucuión del Proyecto 

A. Clonar el repositorio: https://github.com/renteria08P/Reto_Gestion_Clinicas_Daniela.git
B. Instalar dependencias: npm install
C. Ejecutar el proyecto:npm run dev

-----------------------------------------------------

6. Vídeo Explicativo

link: https://drive.google.com/file/d/1pL-0ONZwmMDeficYI2MQX8JqddXRaOwC/view?usp=sharing

------------------------------------------------------

5. Autor
Daniela Paredes Rentería
