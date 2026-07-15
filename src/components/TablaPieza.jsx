import React from 'react';

function TablaPieza({ pieces, onEdit, onDelete }) {
  if (pieces.length === 0) {
    return (
      <div className="empty-state">
        <p className="mb-1 fw-semibold">No hay registros para mostrar.</p>
        <p className="text-secondary small mb-0">
          Agrega una pieza o cambia el texto de busqueda.
        </p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Tipo</th>
            <th>Pais</th>
            <th>Año</th>
            <th>Valor</th>
            <th>Estado</th>
            <th className="text-end">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {pieces.map((piece) => (
            <tr key={piece.id}>
              <td className="fw-semibold">{piece.nombre}</td>
              <td>{piece.tipo}</td>
              <td>{piece.pais}</td>
              <td>{piece.año}</td>
              <td>${piece.valor.toFixed(2)}</td>
              <td>{piece.estado}</td>
              <td>
                <div className="d-flex justify-content-end gap-2">
                  <button className="btn btn-sm btn-outline-primary" type="button" title="Editar" aria-label="Editar" onClick={() => onEdit(piece)} >
                    <i class="bi bi-pencil-square"></i>
                  </button>
                  <button className="btn btn-sm btn-outline-danger delete-button" type="button" title="Eliminar" aria-label="Eliminar" onClick={() => onDelete(piece.id)} >
                    <i className="bi bi-trash3-fill text-danger"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaPieza;
