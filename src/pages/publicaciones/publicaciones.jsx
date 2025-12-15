import React, { useState, useEffect } from "react";
import "./publicaciones.css";

const Publicaciones = () => {
  /* =====================
     ESTADOS
  ===================== */
  const [posts, setPosts] = useState([]);
  const [friends, setFriends] = useState(() => {
    try {
      const saved = localStorage.getItem("friends");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [likedPosts, setLikedPosts] = useState(() => {
    try {
      const saved = localStorage.getItem("likedPosts");
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [showModal, setShowModal] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");

  /* =====================
     POSTS DE EJEMPLO
  ===================== */
  useEffect(() => {
    setPosts([
      {
        id: 1,
        autor: "Santiago",
        contenido:
          "No siempre vas a tener ganas de entrenar, pero cada vez que decides hacerlo estás venciendo a tu versión más débil.",
        likes: 3,
      },
      {
        id: 2,
        autor: "Paola",
        contenido:
          "La constancia supera al talento cuando el talento no es constante.",
        likes: 5,
      },
      {
        id: 3,
        autor: "Miguel",
        contenido: "Cada día es una nueva oportunidad para mejorar.",
        likes: 1,
      },
    ]);
  }, []);

  /* =====================
     LIKE
  ===================== */
  const handleLike = (postId) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? {
              ...post,
              likes: likedPosts.has(postId)
                ? Math.max(0, post.likes - 1)
                : post.likes + 1,
            }
          : post
      )
    );

    setLikedPosts(prev => {
      const newSet = new Set(prev);
      newSet.has(postId) ? newSet.delete(postId) : newSet.add(postId);
      localStorage.setItem("likedPosts", JSON.stringify([...newSet]));
      return newSet;
    });
  };

  /* =====================
     CREAR PUBLICACIÓN
  ===================== */
  const crearPublicacion = () => {
    if (!newPostContent.trim()) return;

    const nuevaPublicacion = {
      id: Date.now(),
      autor: "Usuario",
      contenido: newPostContent,
      likes: 0,
    };

    setPosts(prev => [nuevaPublicacion, ...prev]);
    setNewPostContent("");
    setShowModal(false);
  };

  return (
    <div className="publicaciones-page">
      {/* HEADER */}
      <header>
        <h2>Publicaciones</h2>
        <button
          className="nueva-publicacion"
          onClick={() => setShowModal(true)}
        >
          ➕ Nueva publicación
        </button>
      </header>

      {/* MAIN */}
      <main>
        {/* AMIGOS (MISMA FUNCIONALIDAD QUE ANTES) */}
        <aside className="amigos">
          <h3>Amigos</h3>
          <ul>
            {friends.length === 0 ? (
              <li>No tienes amigos aún.</li>
            ) : (
              friends.map((amigo, idx) => (
                <li key={idx}>
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
                    alt={amigo.nombre}
                  />
                  {amigo.nombre}
                </li>
              ))
            )}
          </ul>
        </aside>

        {/* PUBLICACIONES */}
        <section className="publicaciones">
          {posts.map(post => (
            <article className="post" key={post.id}>
              <div className="post-header">
                <img
                  className="avatar"
                  src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
                  alt="avatar"
                />
                <h4>{post.autor}</h4>
              </div>

              <p className="texto">{post.contenido}</p>

              <div className="post-footer">
                <button
                  className={`like ${
                    likedPosts.has(post.id) ? "activo" : ""
                  }`}
                  onClick={() => handleLike(post.id)}
                >
                  ♥
                </button>
                <span>{post.likes}</span>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* MODAL */}
      {showModal && (
        <div className="modal open">
          <div className="modal-content">
            <h3>Nueva publicación</h3>

            <textarea
              value={newPostContent}
              onChange={e => setNewPostContent(e.target.value)}
              placeholder="¿Qué estás pensando?"
            />

            <div className="modal-buttons">
              <button className="btn" onClick={crearPublicacion}>
                Publicar
              </button>
              <button
                className="btn secondary"
                onClick={() => setShowModal(false)}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Publicaciones;
