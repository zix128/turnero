fetch('turnos.json')
  .then(response => response.json())
  .then(data => {
    const lista = document.getElementById('listaTurnos');
    data.turnos.forEach((turno, i) => {
      lista.innerHTML += `<li>${turno} <button onclick="eliminarTurno(${i})">X</button></li>`;
    });
  });

function agregarTurno() {
  const input = document.getElementById('nuevoTurno');
  fetch('turnos.json')
    .then(r => r.json())
    .then(data => {
      data.turnos.push(input.value);
      fetch('turnos.json', {
        method: 'PUT',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' }
      })
      .then(() => location.reload());
    });
}

function eliminarTurno(i) {
  fetch('turnos.json')
    .then(r => r.json())
    .then(data => {
      data.turnos.splice(i, 1);
      fetch('turnos.json', {
        method: 'PUT',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' }
      })
      .then(() => location.reload());
    });
}
