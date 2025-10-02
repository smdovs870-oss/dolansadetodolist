import React, { useState } from "react";

export default function App() {
  const [tapshiriqlar, setTapshiriqlar] = useState([]);
  const [metn, setMetn] = useState("");
  const [filter, setFilter] = useState("hamisi");
  const [editId, setEditId] = useState(null);
  const [editMetn, setEditMetn] = useState("");

  const elaveEt = (e) => {
    e.preventDefault();
    if (!metn.trim()) return;
    const yeni = {
      id: Date.now(),
      metn: metn,
      hazir: false,
      vaxt: new Date().toLocaleString()
    };
    setTapshiriqlar([yeni, ...tapshiriqlar]);
    setMetn("");
  };

  const sil = (id) => {
    setTapshiriqlar(tapshiriqlar.filter((t) => t.id !== id));
  };

  const deyis = (id) => {
    setTapshiriqlar(
      tapshiriqlar.map((t) =>
        t.id === id ? { ...t, hazir: !t.hazir } : t
      )
    );
  };

  const editBasla = (t) => {
    setEditId(t.id);
    setEditMetn(t.metn);
  };

  const editYaddaSaxla = (e) => {
    e.preventDefault();
    if (!editMetn.trim()) {
      sil(editId);
    } else {
      setTapshiriqlar(
        tapshiriqlar.map((t) =>
          t.id === editId ? { ...t, metn: editMetn } : t
        )
      );
    }
    setEditId(null);
    setEditMetn("");
  };

  const temizle = () => {
    setTapshiriqlar(tapshiriqlar.filter((t) => !t.hazir));
  };

  const gosterilen = tapshiriqlar.filter((t) => {
    if (filter === "aktiv") return !t.hazir;
    if (filter === "bitib") return t.hazir;
    return true;
  });

  return (
    <div className="app-container">
      <div className="todo-box">
        <h1>Tapşırıq Siyahısı</h1>

        <form onSubmit={elaveEt} className="task-form">
          <input
            value={metn}
            onChange={(e) => setMetn(e.target.value)}
            placeholder="Yeni tapşırıq yaz..."
          />
          <button type="submit">Əlavə et</button>
        </form>

        <div className="filters">
          <div className="filter-buttons">
            <button onClick={() => setFilter("hamisi")} className={filter === "hamisi" ? "active" : ""}>Hamısı</button>
            <button onClick={() => setFilter("aktiv")} className={filter === "aktiv" ? "active" : ""}>Aktiv</button>
            <button onClick={() => setFilter("bitib")} className={filter === "bitib" ? "active" : ""}>Bitmiş</button>
          </div>
        </div>

        <ul className="task-list">
          {gosterilen.length === 0 && <li className="empty">Tapşırıq yoxdur</li>}

          {gosterilen.map((t) => (
            <li key={t.id} className={t.hazir ? "completed" : ""}>
              <input type="checkbox" checked={t.hazir} onChange={() => deyis(t.id)} />

              {editId === t.id ? (
                <form onSubmit={editYaddaSaxla} className="edit-form">
                  <input
                    value={editMetn}
                    onChange={(e) => setEditMetn(e.target.value)}
                    autoFocus
                  />
                  <button>Yadda saxla</button>
                  <button type="button" onClick={() => { setEditId(null); setEditMetn(""); }}>İmtina</button>
                </form>
              ) : (
                <>
                  <span>{t.metn}</span>
                  <small>{t.vaxt}</small>
                  <div className="actions">
                    <button onClick={() => editBasla(t)}>Dəyiş</button>
                    <button onClick={() => sil(t.id)}>Sil</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>

        <div className="footer-actions">
          <button onClick={temizle}>Bitənləri sil</button>
          <button onClick={() => setTapshiriqlar([])}>Hamısını sil</button>
        </div>
      </div>
    </div>
  );
}
