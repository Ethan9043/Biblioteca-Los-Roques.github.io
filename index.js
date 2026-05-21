
const USUARIOS_BASE = {
  "usuario@correo.es": { password: "1234",      nombre: "Usuario Demo" },
  "admin@losroques.es": { password: "admin123", nombre: "Administrador" }
};

// Carga usuarios registrados desde localStorage
function cargarUsuarios() {
  const guardados = localStorage.getItem("usuarios_losroques");
  return guardados ? JSON.parse(guardados) : {};
}

// Guarda usuarios en localStorage
function guardarUsuarios(usuarios) {
  localStorage.setItem("usuarios_losroques", JSON.stringify(usuarios));
}

// Muestra u oculta los paneles de login / registro
function mostrarTab(tab) {
  const login    = document.getElementById("vista-login");
  const registro = document.getElementById("vista-registro");
  const tabLogin = document.getElementById("tab-login");
  const tabReg   = document.getElementById("tab-registro");

  ocultarMensajes();

  if (tab === "login") {
    login.classList.remove("hidden");
    registro.classList.add("hidden");
    tabLogin.classList.add("active");
    tabReg.classList.remove("active");
  } else {
    registro.classList.remove("hidden");
    login.classList.add("hidden");
    tabReg.classList.add("active");
    tabLogin.classList.remove("active");
  }
}

function ocultarMensajes() {
  ["login-error","login-success","reg-error","reg-success"].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.style.display = "none"; el.textContent = ""; }
  });
}

function mostrarError(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.style.display = "block";
}

function mostrarExito(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.style.display = "block";
}

// ---- VALIDAR LOGIN ----
function validarLogin() {
  ocultarMensajes();
  const email = document.getElementById("login-email").value.trim();
  const pass  = document.getElementById("login-pass").value;

  if (!email || !pass) {
    mostrarError("login-error", "Por favor completa todos los campos.");
    return;
  }

  const registrados = cargarUsuarios();
  const todos = { ...USUARIOS_BASE, ...registrados };

  if (todos[email] && todos[email].password === pass) {
    mostrarExito("login-success", `✓ Bienvenido, ${todos[email].nombre}. Redirigiendo...`);
    document.getElementById("login-email").value = "";
    document.getElementById("login-pass").value  = "";
    setTimeout(() => { window.location.href = "biblioteca.html"; }, 1200);
  } else {
    mostrarError("login-error", "Correo o contraseña incorrectos.");
  }
}

// ---- REGISTRAR USUARIO ----
function registrar() {
  ocultarMensajes();
  const nombre = document.getElementById("reg-nombre").value.trim();
  const email  = document.getElementById("reg-email").value.trim();
  const pass   = document.getElementById("reg-pass").value;
  const pass2  = document.getElementById("reg-pass2").value;

  if (!nombre || !email || !pass || !pass2) {
    mostrarError("reg-error", "Por favor completa todos los campos.");
    return;
  }

  if (pass.length < 4) {
    mostrarError("reg-error", "La contraseña debe tener al menos 4 caracteres.");
    return;
  }

  if (pass !== pass2) {
    mostrarError("reg-error", "Las contraseñas no coinciden.");
    return;
  }

  const registrados = cargarUsuarios();
  const todos = { ...USUARIOS_BASE, ...registrados };

  if (todos[email]) {
    mostrarError("reg-error", "Este correo ya está registrado.");
    return;
  }

  registrados[email] = { password: pass, nombre };
  guardarUsuarios(registrados);

  mostrarExito("reg-success", `✓ Cuenta creada para ${nombre}. Ya puedes iniciar sesión.`);
  document.getElementById("reg-nombre").value = "";
  document.getElementById("reg-email").value  = "";
  document.getElementById("reg-pass").value   = "";
  document.getElementById("reg-pass2").value  = "";

  setTimeout(() => mostrarTab("login"), 2000);
}

// Enter en cualquier campo activa el botón correspondiente
document.addEventListener("keydown", function(e) {
  if (e.key !== "Enter") return;
  const loginVisible = !document.getElementById("vista-login").classList.contains("hidden");
  if (loginVisible) validarLogin();
  else registrar();
});