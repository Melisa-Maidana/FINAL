fetch("http://localhost:3000/animales")
  .then(r => r.json())
  .then(data => data.forEach(a => console.log(a.nombre)))
  .catch(err => console.error(err));