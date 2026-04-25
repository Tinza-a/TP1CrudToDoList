// Define como se conectan los CRUD form y table
// Importa react
import React, { useState, useEffect } from "react";

// Importa los components
import CrudForm from "./components/CrudForm";
import CrudTable from "./components/CrudTable";
import Ejemplo from "./components/Ejemplo"

// Aca inicia la app
function App() {

      // Guarda todos los usuarios.
    const [items, setItems] = useState(() => {

      const saved = localStorage.getItem("tasks")
      return saved ? JSON.parse(saved) : [];
    });



      // Guarda el usuario que estás editando.
      const [editingItem, setEditingItem] = useState(null);

      useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(items));
  }, [items]);


// ----------- Recibe datos del formulario. ---------------
  const handleSave = (data) => {

    //Si estás editando - Busca ese usuario y lo reemplaza.
    if (editingItem) {
      const updated = items.map((item) =>
        item.id === editingItem.id
          ? { ...data, id: editingItem.id }
          : item
      );
      //Guarda los datos en updated
      setItems(updated);
      //Resetea el editingItem
      setEditingItem(null);

      //En caso que no exista editingItem (no se este editando) 
    } else {
      
      //Si no editas - Crea uno nuevo Y lo agrega al array
      const newItem = {
        ...data,
        
        id: Date.now(),

        //...data = (name,email)
      };

      //setItems (valor actual;, funcion al agregar nuevo valor)
      setItems([...items, newItem]);
    }
  };

// --------- Eliminar Recibe un id y lo borra. ------------
  const handleDelete = (id) => {
    const filtered = items.filter((item) => item.id !== id);
    setItems(filtered);
  };
// ------- Editar -----------------------------------------
  const handleEdit = (item) => {
    setEditingItem({...item});
  };
// --------- Cancelar edición -----------------------------
  const handleCancel = () => {
    setEditingItem(null);
  };

  // Renderiza en HTML
  return (
    <div style={{ padding: "30px" }}>
      <h1>CRUDReact JS - To Do List</h1>
      <CrudForm
        onSave={handleSave}
        editingItem={editingItem}
        onCancel={handleCancel}
      />

      <hr /> {/* Linea horizontal */}

      <CrudTable
        items={items}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <hr />
      <Ejemplo />
    </div>
  );
}

export default App;