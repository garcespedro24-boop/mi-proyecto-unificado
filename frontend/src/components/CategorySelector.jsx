import React from 'react';

function CategorySelector({ selected, onChange }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <h4>Seleccionar Categorías:</h4>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {selected.map((categoryId, index) => (
          <label key={categoryId}>
            <input 
              type="checkbox" 
              checked={selected.includes(categoryId)} 
              onChange={() => onChange(categoryId)} 
            />
            Category {categoryId} {/* Muestra el nombre de la categoría */}
          </label>
        ))}
      </div>
    </div>
  );
}

export default CategorySelector;
