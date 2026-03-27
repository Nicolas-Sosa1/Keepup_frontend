import { useEffect, useState } from 'react'

function App() {
  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {
    // La URL debe coincidir con la que ves en Swagger (ej: https://localhost:7xxx)
    fetch('https://localhost:7074/api/usuarios') 
      .then(response => response.json())
      .then(data => setUsuarios(data))
      .catch(error => console.error('Error al conectar con la API:', error))
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h1>Lista de Usuarios (desde .NET + Supabase)</h1>
      <ul>
        {usuarios.map(u => (
          <li key={u.id}>
            {u.nombre} - {u.email}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App