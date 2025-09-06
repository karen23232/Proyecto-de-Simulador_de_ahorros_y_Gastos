function calcular() {
  const ingresos = parseFloat(document.getElementById('ingresos').value) || 0;
  const gastos = parseFloat(document.getElementById('gastos').value) || 0;
  const meta = parseFloat(document.getElementById('meta').value) || 0;
  const ahorroMensual = ingresos - gastos;
  let mensaje;

  if (ahorroMensual <= 0) {
    mensaje = `No puedes ahorrar, tus gastos igualan o superan tus ingresos.`;
  } else {
    const meses = Math.ceil(meta / ahorroMensual);
    mensaje = `Puedes ahorrar <strong>${ahorroMensual}</strong> al mes. Alcanzarás tu meta en aproximadamente <strong>${meses}</strong> meses.`;
  }

  const resultadoDiv = document.getElementById('resultado');
  resultadoDiv.innerHTML = mensaje;
  resultadoDiv.style.display = 'block';
}
// iniciar sesion
document.addEventListener("DOMContentLoaded", () => {
  const formLogin = document.getElementById("formLogin");

  formLogin.addEventListener("submit", function (e) {
    e.preventDefault(); // Evita recargar la página

    const email = document.getElementById("loginEmail").value;
    const pass = document.getElementById("loginPass").value;

    // Validación con usuario/contraseña fijos
    if (email === "admin@demo.com" && pass === "12345") {
      // Redirigir al dashboard
      window.location.href = "dashboard.html";
    } else {
      alert("Credenciales incorrectas. Intenta de nuevo.");
    }
  });
});

function descargarPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const ingresos = document.getElementById('ingresos').value || "0";
  const gastos = document.getElementById('gastos').value || "0";
  const meta = document.getElementById('meta').value || "0";
  const resultado = document.getElementById('resultado').innerText || "Sin calcular";

  doc.setFontSize(16);
  doc.text("📊 Reporte Simulador de Finanzas", 20, 20);

  doc.setFontSize(12);
  doc.text(`Ingresos mensuales: $${ingresos}`, 20, 40);
  doc.text(`Gastos mensuales: $${gastos}`, 20, 50);
  doc.text(`Meta de ahorro: $${meta}`, 20, 60);
  doc.text("Resultado:", 20, 80);
  doc.text(resultado, 20, 90, { maxWidth: 170 });

  // Guardar PDF
  doc.save("simulador_finanzas.pdf");
}
