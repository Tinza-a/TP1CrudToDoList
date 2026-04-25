// Importa react
import React, { useState, useEffect } from "react";

// Define componente Crudform con hook useState
// Nota:({ onSave, editingItem, onCancel }) define las propiedades 
function CrudForm({onSave, editingItem, onCancel}) {
  const [form, setForm] = useState({
        titulo:"",
        date:"",
        comments: "",
  });

  useEffect(() => {
    if (editingItem) {
      setForm(editingItem);
    } else {
      setForm({
        titulo:"",
        date:"",
        comments: "",
        // name:""
        // email: "",
      });
    }
  }, [editingItem]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
// --------- Submit -------------
  const handleSubmit = (e) => {
    e.preventDefault();
    
    //Busca que se rellenen todos los datos
    if (!form.titulo) return;

    onSave(form);

    setForm({
        titulo:"",
        comments: "",
        date:"",
        // name:""
      // email:""
    });
  };

  return (
    <div>
      <h2>{editingItem ? "Editar Usuario" : "Nuevo Usuario"}</h2>

      <form onSubmit={handleSubmit}>
  {/* Titulo */}
        <input
          type="text"
          name="titulo"
          placeholder="Título"
          value={form.titulo}
          onChange={handleChange}
        />

        {/* Fecha */}
        <input
          type="date"
          name="date"
          placeholder="Fecha"
          value={form.date}
          onChange={handleChange}
        />
  <br />
        {/* Comments */}
        <textarea 
          name="comments" 
          value={form.comments}
          rows="10" 
          cols="50" 
          placeholder="Escribe tu mensaje aquí..."
          maxLength="500"
          onChange={handleChange}>
        </textarea>
<br />

           {/* <input
          type="name"
          name="name"
          placeholder="Nombre"
          value={form.name}
          onChange={handleChange}
        /> */}

        {/* <input
          type="email"
          name="email"
          placeholder="Correo"
          value={form.email}
          onChange={handleChange}
        /> */}

        <button type="submit">
          {editingItem ? "Actualizar" : "Guardar"}
        </button>

        {editingItem && (
          <button type="button" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </form>
    </div>
  );
}

export default CrudForm;