export const pedirConsejoIA = async (tarea) => {
  const response = await fetch('http://10.0.2.2:8000/consejo', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tarea })
  });

  const data = await response.json();
  return data.consejo;
};