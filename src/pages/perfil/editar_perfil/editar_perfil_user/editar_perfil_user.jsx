import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./editar_perfil_user.css";

// --- Components ---

const Header = ({ onLogout, onDeleteAccount }) => {
  const navigate = useNavigate();
  return (
    <header className="edit-profile-header">
      <img src="/img/logo.png" className="header-logo" alt="FitConnect Logo" />
      <nav className="header-nav">
        <button className="nav-btn" onClick={() => navigate("/")}>Inicio</button>
        <button className="nav-btn" onClick={() => navigate("/dashboard")}>Dashboard</button>
        <button className="nav-btn" onClick={() => navigate("/compras")}>Planes</button>
        <button className="nav-btn" onClick={onLogout}>Cerrar Sesión</button>
        <button className="nav-btn danger" onClick={onDeleteAccount}>Eliminar Cuenta</button>
      </nav>
    </header>
  );
};

const ProfilePhotoSection = ({ profileImg, onPhotoChange }) => {
  const fileInputRef = useRef(null);

  return (
    <div className="profile-photo-wrapper">
      <div className="photo-circle">
        {profileImg ? (
          <img src={profileImg} alt="Perfil" />
        ) : (
          <span className="photo-placeholder">👤</span>
        )}
      </div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={onPhotoChange}
        accept="image/*"
        style={{ display: "none" }}
      />
      <button 
        type="button" 
        className="btn-upload"
        onClick={() => fileInputRef.current.click()}
      >
        📷 Cambiar Foto
      </button>
    </div>
  );
};

const InputField = ({ label, id, type = "text", value, onChange, options }) => (
  <div className="input-group">
    <label htmlFor={id}>{label}</label>
    {type === "select" ? (
      <select id={id} value={value} onChange={onChange}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    ) : type === "textarea" ? (
      <textarea id={id} value={value} onChange={onChange} rows="4" />
    ) : (
      <input type={type} id={id} value={value} onChange={onChange} />
    )}
  </div>
);

const StatsCard = ({ icon, label, value }) => (
  <div className="stat-card">
    <div className="stat-icon">{icon}</div>
    <div className="stat-info">
      <h4>{value}</h4>
      <p>{label}</p>
    </div>
  </div>
);

const VerifyModal = ({ isOpen, password, setPassword, error, onVerify, onCancel }) => {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>🔒 Verificación de Seguridad</h3>
        <p>Por favor, ingresa tu contraseña para editar tu perfil.</p>
        <input
          type="password"
          placeholder="Tu contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p style={{ color: "#ef4444", marginBottom: "10px" }}>{error}</p>}
        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
          <button className="btn-cancel" onClick={onCancel}>Cancelar</button>
          <button className="btn-save" onClick={onVerify}>Verificar</button>
        </div>
      </div>
    </div>
  );
};

const SuccessToast = ({ message }) => (
  <div style={{
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    background: '#10b981',
    color: 'white',
    padding: '15px 25px',
    borderRadius: '10px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    zIndex: 1000,
    animation: 'slideIn 0.3s ease-out'
  }}>
    <span>✓</span> {message}
  </div>
);

// --- Main Component ---

const EditarPerfil = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    gender: "otro",
    weight: "",
    height: "",
    age: "",
    sleep: "",
    water: "",
    email: "",
    streak: 0,
    reps: 0,
    achievements: 0,
    hours: 0,
    goals: "",
    notes: "",
  });

  const [profileImg, setProfileImg] = useState(null);
  const [isVerified, setIsVerified] = useState(false);
  const [password, setPassword] = useState("");
  const [verifyError, setVerifyError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  // Load Data
  useEffect(() => {
    const loadData = async () => {
      const token = localStorage.getItem("token");
      const correoLS = localStorage.getItem("correo");
      let data = null;

      try {
        if (token) {
          const resp = await fetch("http://localhost:8000/api/usuarios/me", {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (resp.ok) data = await resp.json();
        }
        
        if (!data && correoLS) {
          const resp = await fetch(`http://localhost:8000/api/usuarios/by-email?correo=${encodeURIComponent(correoLS)}`);
          if (resp.ok) data = await resp.json();
        }

        if (!data) {
          const local = localStorage.getItem("perfil");
          if (local) data = JSON.parse(local);
        }

        if (data) {
          const mapGender = (g) => {
            const s = String(g || "").toLowerCase();
            if (s === "m" || s.startsWith("masc")) return "masculino";
            if (s === "f" || s.startsWith("fem")) return "femenino";
            return "otro";
          };

          setFormData(prev => ({
            ...prev,
            username: data.nombre || prev.username,
            email: data.correo || prev.email,
            gender: mapGender(data.genero),
            weight: data.peso || prev.weight,
            height: data.altura || prev.height,
            age: data.edad || prev.age,
            sleep: data.horas_dormir || prev.sleep,
            water: data.vasos_agua || prev.water,
          }));
        }
      } catch (err) {
        console.error("Error loading profile:", err);
      }
    };
    loadData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setProfileImg(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const calculateIMC = () => {
    const h = parseFloat(formData.height) / 100;
    const w = parseFloat(formData.weight);
    if (!h || !w) return { value: "0.00", category: "N/A" };
    
    const imc = (w / (h * h)).toFixed(2);
    let category = "Obesidad";
    if (imc < 18.5) category = "Bajo peso";
    else if (imc < 25) category = "Peso Normal";
    else if (imc < 30) category = "Sobrepeso";
    
    return { value: imc, category };
  };

  const verifyPassword = async () => {
    setVerifyError("");
    const correo = localStorage.getItem("correo");
    if (!correo) {
      setVerifyError("No se encontró sesión activa.");
      return;
    }

    try {
      const resp = await fetch("http://localhost:8000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, contrasena: password }),
      });
      
      if (!resp.ok) throw new Error("Contraseña incorrecta");
      setIsVerified(true);
    } catch (err) {
      setVerifyError(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const correo = localStorage.getItem("correo");
    const payload = { correo, ...formData };

    let saved = false;
    const endpoints = [
      "http://localhost:8000/api/usuarios/me",
      "http://localhost:8000/api/usuarios/update"
    ];

    for (const url of endpoints) {
      try {
        const resp = await fetch(url, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify(payload),
        });
        if (resp.ok) {
          saved = true;
          break;
        }
      } catch (e) { console.warn("API fail:", e); }
    }

    if (!saved) {
      localStorage.setItem("perfil", JSON.stringify(payload));
    }

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm("¿Estás seguro? Esta acción no se puede deshacer.")) return;
    const token = localStorage.getItem("token");
    try {
      await fetch("http://localhost:8000/api/usuarios/me", {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      localStorage.clear();
      navigate("/register");
    } catch (e) {
      alert("Error al eliminar cuenta");
    }
  };

  const imcData = calculateIMC();

  return (
    <>
      <Header onLogout={handleLogout} onDeleteAccount={handleDeleteAccount} />
      
      <div className="edit-profile-container">
        <VerifyModal 
          isOpen={!isVerified} 
          password={password}
          setPassword={setPassword}
          error={verifyError}
          onVerify={verifyPassword}
          onCancel={() => window.history.back()}
        />

        <form onSubmit={handleSubmit} className="edit-profile-card">
          <ProfilePhotoSection profileImg={profileImg} onPhotoChange={handlePhotoChange} />

          <div className="section-content">
            <h2 className="section-title">👤 Información Personal</h2>
            <div className="form-grid">
              <InputField id="username" label="Nombre de Usuario" value={formData.username} onChange={handleChange} />
              <InputField 
                id="gender" 
                label="Género" 
                type="select" 
                value={formData.gender} 
                onChange={handleChange}
                options={[
                  { value: "masculino", label: "Masculino" },
                  { value: "femenino", label: "Femenino" },
                  { value: "otro", label: "Otro" }
                ]}
              />
              <InputField id="email" label="Correo Electrónico" type="email" value={formData.email} onChange={handleChange} />
              <InputField id="age" label="Edad" type="number" value={formData.age} onChange={handleChange} />
            </div>
          </div>

          <div className="section-content">
            <h2 className="section-title">⚖️ Medidas y Salud</h2>
            <div className="form-grid">
              <InputField id="weight" label="Peso (kg)" type="number" value={formData.weight} onChange={handleChange} />
              <InputField id="height" label="Altura (cm)" type="number" value={formData.height} onChange={handleChange} />
              <InputField id="sleep" label="Horas de sueño" type="number" value={formData.sleep} onChange={handleChange} />
              <InputField id="water" label="Vasos de agua" type="number" value={formData.water} onChange={handleChange} />
            </div>
          </div>

          <div className="section-content">
            <h2 className="section-title">📊 Estado Físico</h2>
            <div className="imc-container">
              <p>Tu Índice de Masa Corporal</p>
              <div className="imc-value">{imcData.value}</div>
              <div className="imc-category" style={{ 
                background: imcData.category === "Peso Normal" ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)",
                color: imcData.category === "Peso Normal" ? "#10b981" : "#ef4444"
              }}>
                {imcData.category}
              </div>
            </div>
          </div>

          <div className="section-content">
            <h2 className="section-title">🏆 Estadísticas (Editables)</h2>
            <div className="stats-grid">
              <StatsCard icon="🔥" label="Racha actual" value={formData.streak} />
              <StatsCard icon="🔁" label="Repeticiones" value={formData.reps} />
              <StatsCard icon="🎯" label="Logros" value={formData.achievements} />
              <StatsCard icon="⏱️" label="Horas" value={`${formData.hours}h`} />
            </div>
            <div className="form-grid">
              <InputField id="streak" label="Racha (días)" type="number" value={formData.streak} onChange={handleChange} />
              <InputField id="reps" label="Repeticiones totales" type="number" value={formData.reps} onChange={handleChange} />
              <InputField id="achievements" label="Logros desbloqueados" type="number" value={formData.achievements} onChange={handleChange} />
              <InputField id="hours" label="Tiempo entrenando (min)" type="number" value={formData.hours} onChange={handleChange} />
            </div>
          </div>

          <div className="section-content">
            <h2 className="section-title">📝 Notas y Objetivos</h2>
            <div className="form-grid">
              <InputField id="goals" label="Mis Objetivos" type="textarea" value={formData.goals} onChange={handleChange} />
              <InputField id="notes" label="Notas Personales" type="textarea" value={formData.notes} onChange={handleChange} />
            </div>
          </div>

          <div className="action-buttons">
            <button type="button" className="btn-cancel" onClick={() => window.history.back()}>Cancelar</button>
            <button type="submit" className="btn-save">Guardar Cambios</button>
          </div>
        </form>
      </div>

      {showSuccess && <SuccessToast message="Perfil actualizado correctamente" />}
    </>
  );
};

export default EditarPerfil;
