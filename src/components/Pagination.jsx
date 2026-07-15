import React from 'react';

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav className="mt-3" aria-label="Paginacion de registros">
      <ul className="pagination justify-content-end mb-0">
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button className="page-link" type="button" onClick={() => onPageChange(currentPage - 1)} >
            Anterior
          </button>
        </li>

        {pages.map((page) => (
          <li className={`page-item ${page === currentPage ? 'active' : ''}`} key={page}>
            <button className="page-link" type="button" onClick={() => onPageChange(page)} >
              {page}
            </button>
          </li>
        ))}

        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button className="page-link" type="button" onClick={() => onPageChange(currentPage + 1)} >
            Siguiente
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Pagination;
