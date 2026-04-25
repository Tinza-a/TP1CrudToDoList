import React from "react";

// Este archivo se encarga de escribir mas que nada HTML en el return
function CrudTable({ items, onEdit, onDelete }) {
  return (
    <div>
      <h2>Lista</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Título</th>
            <th>Comentarios</th>
            <th>Fecha</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan="4">Sin registros</td>
            </tr>
          ) : (
            items.map((item) => (
              <tr key={item.id}>
                
                <td>{item.titulo}</td>
                <td>{item.comments}</td>
                <td>{item.date}</td>
                
                
                <td>
                  <button onClick={() => onEdit(item)}>
                    Editar
                  </button>

                  <button onClick={() => onDelete(item.id)}>
                    Eliminar
                  </button>
                </td>
                
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CrudTable;