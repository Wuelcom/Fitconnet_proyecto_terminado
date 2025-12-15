import React, { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import "./publicaciones.css";

const PublicacionDetalle = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [post, setPost] = useState(state || null);
  const [loading, setLoading] = useState(!state);
  const [error, setError] = useState("");
  const [comentarioTexto, setComentarioTexto] = useState("");

  // Cargar publicación del backend si no viene del state
  useEffect(() => {
    if (!post && id) {
      const fetchPost = async () => {
        try {
          const response = await fetch(`http://localhost:8000/api/publicaciones/${id}`);
          if (response.ok) {
                const data = await response.json();
                setPost(data);
          } else {
            setError("Publicación no encontrada");
          }
        } catch (err) {
          console.error("Error cargando publicación:", err);
          setError("Error de conexión");
        } finally {
          setLoading(false);
        }
      };

      fetchPost();
    }
  }, [id, post]);

  const enviarComentario = async () => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Debes iniciar sesión para comentar');
    const texto = comentarioTexto.trim();
    if (!texto) return;
    try {
      const resp = await fetch(`http://localhost:8000/api/publicaciones/${id}/comentarios`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ contenido: texto }),
      });
      if (resp.ok) {
        const nuevo = await resp.json();
        setPost(prev => ({ ...prev, comentarios: [...(prev.comentarios||[]), { id: nuevo.id, contenido: texto, autor: 'Tú' }] }));
        setComentarioTexto('');
      } else {
        alert('Error al enviar comentario');
      }
    } catch (err) {
      console.error(err);
      alert('Error de conexión');
    }
  };

  return (
    <div className="publicaciones-page">
      {/* HEADER */}
      <header>
        <div className="logo">
          <img src="/img/logo.png" alt="logo" />
          <h1>FitConnet</h1>
        </div>
        <h2>Detalle de publicación</h2>
        <div className="perfil">
          <img
            src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
            alt="perfil"
          />
          <button className="logout" onClick={() => navigate(-1)}>⮐</button>
        </div>
      </header>

      {/* MAIN */}
      <main style={{ gridTemplateColumns: "1fr", paddingTop: 30 }}>
        <section className="publicaciones">
          <article className="post">
            <div className="post-header">
              <img className="avatar" src={post?.avatar || "https://cdn-icons-png.flaticon.com/512/847/847969.png"} alt={post?.autor || 'usuario'} />
              <div className="meta">
                <h4>{post ? post.autor : `Publicación #${id}`}</h4>
                <span className="time">{post?.fecha || ''}</span>
              </div>
            </div>

            <div className="post-content">
              <p className="texto">{post ? post.texto : "No hay datos de la publicación en esta vista. Vuelve a Publicaciones y entra de nuevo con 'Ver más' para ver el detalle completo."}</p>
              {post?.imagen && (
                <div className="imagen-wrap">
                  <img src={post.imagen} alt={post.autor} />
                </div>
              )}
            </div>

            <div className="acciones post-footer">
              <button className="like">♥️</button>
              <span className="contador-likes">{post ? post.likes : 0}</span>
              <button className="btn-ver" onClick={() => navigate("/publicaciones")}>Volver</button>
            </div>

            <div className="comentarios-section">
              <h5>Comentarios</h5>
              <div className="comentarios-list">
                {(post?.comentarios || []).map(c => (
                  <div className="comentario" key={c.id}>
                    <strong>{c.autor}</strong>
                    <p>{c.contenido}</p>
                  </div>
                ))}
                {(!post?.comentarios || post.comentarios.length === 0) && (
                  <p>No hay comentarios aún.</p>
                )}
              </div>

              <div className="nuevo-comentario">
                <textarea value={comentarioTexto} onChange={e => setComentarioTexto(e.target.value)} placeholder="Escribe un comentario..." />
                <button className="btn" onClick={enviarComentario}>Comentar</button>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
};

export default PublicacionDetalle;