import React from 'react';

function PieceForm({ formData, error, editing, currentYear, onChange, onSubmit, onCancel }) {
  return (
    <form className="panel" onSubmit={onSubmit}>
      <div className="d-flex justify-content-between gap-3 mb-3">
        <div>
          <h2 className="h5 mb-1">{editing ? 'Editar pieza' : 'Nueva pieza'}</h2>
          <p className="text-secondary small mb-0">
            Todos los campos son obligatorios.
          </p>
        </div>
      </div>

      {error && <div className="alert alert-danger py-2">{error}</div>}

      <div className="mb-3">
        <label className="form-label" htmlFor="nombre">
          Nombre de la pieza
        </label>
        <input className="form-control" id="nombre" name="nombre" type="text" maxLength="57" value={formData.nombre} onChange={onChange}/>
      </div>

      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="tipo">
            Tipo
          </label>
          <select className="form-select" id="tipo" name="tipo" value={formData.tipo} onChange={onChange} >
            <option value="">Selecciona</option>
            <option value="Moneda">Moneda</option>
            <option value="Billete">Billete</option>
          </select>
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="pais">
            Pais de origen
          </label>
          <input className="form-control" id="pais" name="pais" pattern="[A-Za-zÁÉÍÓÚÜÑáéíóúñ\s]+" title="Ingresa solo letras y espacios" type="text" value={formData.pais} maxLength="56" minLength="4" onChange={onChange} />
        </div>
      </div>

      <div className="row g-3 mt-0">
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="año">
            Año de emisión
          </label>
          <input className="form-control" id="año" name="año" type="number" max={currentYear} value={formData.año} onChange={onChange} />
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="valor">
            Valor estimado (USD)
          </label>
          <input className="form-control" id="valor" name="valor" type="number" min="0.01" step=".01" value={formData.valor} onChange={onChange} />
        </div>
      </div>

      <div className="mt-3">
        <label className="form-label" htmlFor="estado">
          Estado de conservación
        </label>
        <select className="form-select" id="estado" name="estado" value={formData.estado} onChange={onChange} >
          <option value="">Selecciona</option>
          <option value="Malo">Malo</option>
          <option value="Regular">Regular</option>
          <option value="Bueno">Bueno</option>
          <option value="Excelente">Excelente</option>
        </select>
      </div>

      <div className="d-flex flex-column flex-sm-row gap-2 mt-4">
        <button className="btn btn-primary" type="submit">
          {editing ? 'Guardar cambios' : 'Agregar registro'}
        </button>

        {editing && (
          <button className="btn btn-outline-secondary" type="button" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default PieceForm;
