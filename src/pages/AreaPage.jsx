import React, { useEffect, useState, useCallback, useRef } from "react";
import { useAreasApi } from "../api/areasApi.js";

export default function AreasPage() {
  const { getAreas, createArea, updateArea, deleteArea } =
    useAreasApi();

  const [Areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    description: ""
  });
  const [error, setError] = useState("");
  const abortControllerRef = useRef(null);

  const loadAreas = useCallback(async () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    setLoading(true);
    setError("");

    try {
      const data = await getAreas();
      setAreas(Array.isArray(data) ? data : []);
    } catch (err) {
      if (err.name === "AbortError" || err.message.includes("cancelled")) {
        return;
      }
      console.error(err);
      setError(err.message || "Failed to load Areas.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAreas();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  function startAdd() {
    setEditingId(null);
    setForm({
      description: ""
    });
    setShowModal(true);
  }

  function startEdit(cust) {
    setEditingId(cust.id);
    setForm({
      description: cust.description || ""
    });
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingId(null);
    setForm({
      description: ""
    });
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      if (editingId) {
        await updateArea(editingId, form);
      } else {
        await createArea(form);
      }
      closeModal();
      await loadAreas();
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to save Area.");
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this Area?")) return;
    setError("");
    try {
      await deleteArea(id);
      await loadAreas();
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to delete Area.");
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Areas</h4>
        <button className="btn btn-primary btn-sm" onClick={startAdd}>
          Add Area
        </button>
      </div>

      {loading && (
        <div className="small text-muted mb-2">Loading Areas...</div>
      )}
      {error && (
        <div className="small text-danger mb-2" role="alert">
          {error}
        </div>
      )}

      <div className="table-responsive mb-3">
        <table className="table table-sm table-striped align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th style={{ width: "80px" }}>Id</th>
              <th>Name</th>
              <th style={{ width: "140px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {Areas.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.description}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary me-1"
                    onClick={() => startEdit(c)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(c.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!loading && Areas.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center small text-muted">
                  No Areas found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{editingId ? "Edit Area" : "Add Area"}</h5>
                <button type="button" className="btn-close" onClick={closeModal}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  {error && (
                    <div className="alert alert-danger" role="alert">
                      {error}
                    </div>
                  )}
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                      className="form-control"
                      placeholder="Name"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={closeModal}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
