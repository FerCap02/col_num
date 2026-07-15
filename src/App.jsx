import React, { useEffect, useMemo, useState } from 'react';
import PieceForm from './components/PieceForm.jsx';
import SearchBar from './components/SearchBar.jsx';
import TablaPieza from './components/TablaPieza.jsx';
import Pagination from './components/Pagination.jsx';

const STORAGE_KEY = 'catalogo-numismatico';
const PAGE_SIZE = 5;
const currentYear = new Date().getFullYear();
const countryRegex = /^[A-Za-zÁÉÍÓÚÜÑáéíóúñ\s]+$/;

const emptyForm = {
  nombre: '',
  tipo: '',
  pais: '',
  año: '',
  valor: '',
  estado: '',
};

function App() {
  const [pieces, setPieces] = useState(() => {
    const savedPieces = localStorage.getItem(STORAGE_KEY);

    if (!savedPieces) {
      return [];
    }

    try {
      return JSON.parse(savedPieces);
    } catch {
      return [];
    }
  });
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pieces));
  }, [pieces]);

  const filteredPieces = useMemo(() => {
    const text = search.trim().toLowerCase();

    if (!text) {
      return pieces;
    }

    return pieces.filter((piece) => {
      return (
        piece.nombre.toLowerCase().includes(text) ||
        piece.pais.toLowerCase().includes(text)
      );
    });
  }, [pieces, search]);

  const totalPages = Math.max(1, Math.ceil(filteredPieces.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const visiblePieces = filteredPieces.slice(start, start + PAGE_SIZE);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function validateForm() {
    const name = formData.nombre.trim();
    const country = formData.pais.trim();
    const year = Number(formData.año);
    const value = Number(formData.valor);

    if (!name || !formData.tipo || !country || !formData.año || !formData.valor || !formData.estado) {
      return 'Todos los campos son obligatorios.';
    }

    if (!countryRegex.test(country)) {
      return 'El pais solo puede contener letras y espacios.';
    }

    if (year > currentYear) {
      return `El año no puede ser mayor a ${currentYear}.`;
    }

    if (value <= 0) {
      return 'El valor estimado debe ser mayor que 0.';
    }

    const exists = pieces.some((piece) => {
      return (
        piece.id !== editingId &&
        piece.nombre.toLowerCase() === name.toLowerCase() &&
        Number(piece.año) === year
      );
    });

    if (exists) {
      return 'Ya existe una pieza con el mismo nombre y año.';
    }

    return '';
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationMessage = validateForm();
    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    const savedPiece = {
      id: editingId || crypto.randomUUID(),
      nombre: formData.nombre.trim(),
      tipo: formData.tipo,
      pais: formData.pais.trim(),
      año: Number(formData.año),
      valor: Number(formData.valor),
      estado: formData.estado,
    };

    if (editingId) {
      setPieces((current) => current.map((piece) => (piece.id === editingId ? savedPiece : piece)));
    } else {
      setPieces((current) => [savedPiece, ...current]);
      setPage(1);
    }

    setFormData(emptyForm);
    setEditingId(null);
    setError('');
  }

  function handleEdit(piece) {
    setFormData({
      nombre: piece.nombre,
      tipo: piece.tipo,
      pais: piece.pais,
      año: String(piece.año),
      valor: String(piece.valor),
      estado: piece.estado,
    });
    setEditingId(piece.id);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' }); //volver vista navegador arriba
  }

  function handleDelete(id) {
    const shouldDelete = window.confirm('Seguro que deseas eliminar este registro?');

    if (!shouldDelete) {
      return;
    }

    setPieces((current) => current.filter((piece) => piece.id !== id));

    if (editingId === id) {
      cancelEdit();
    }
  }

  function cancelEdit() {
    setFormData(emptyForm);
    setEditingId(null);
    setError('');
  }

  function handleSearch(value) {
    setSearch(value);
    setPage(1);
  }

  return (
    <main className="page-shell">
      <section className="container py-4 py-lg-5">
        <div className="mb-4">
          <h1 className="h2 mb-2">Colección Numismática</h1>
          <p className="text-secondary mb-0">
            Administra tus monedas y billetes de forma segura y privada.
          </p>
        </div>

        <div className="row g-4 align-items-start">
          <div className="col-12 col-lg-5">
            <PieceForm formData={formData} error={error} editing={Boolean(editingId)} currentYear={currentYear} onChange={handleChange} onSubmit={handleSubmit} onCancel={cancelEdit}/>
          </div>

          <div className="col-12 col-lg-7">
            <div className="panel">
              <div className="d-flex flex-column flex-md-row gap-3 justify-content-between mb-3">
                <div>
                  <h2 className="h5 mb-1">Tú Inventario</h2>
                  <p className="text-secondary small mb-0">
                    {filteredPieces.length} resultado(s)
                  </p>
                </div>
                <SearchBar value={search} onChange={handleSearch} />
              </div>

              <TablaPieza pieces={visiblePieces} onEdit={handleEdit} onDelete={handleDelete} />

              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
