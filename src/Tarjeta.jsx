import ImagenToyStory from './assets/toy-story.jpg'
import { useState } from 'react'

function Tarjeta(){
const [valores, setValores] = useState({
    valor1: 0,
    valor2: 4500,
    });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const numero = value === '' ? 0 : parseFloat(value);
    setValores((prev) => ({
      ...prev,
      [name]: isNaN(numero) ? 0 : numero,
    }));
  };

  const { valor1, valor2} = valores;
  const promedio = (valor1 * valor2);
  const aprobado = promedio > 5; 

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <div>
        <label>num entradas: </label>
        <input type="number" name="valor1" value={valores.valor1} onChange={handleChange} step="0.1" />
      </div>

      <img src={ImagenToyStory} alt="a"/>
      <h3>Toy Story</h3>
      <h4>Precio por entrada: {valor2}</h4>
      <h4>Cantidad entradas: {valor1}</h4>
      <div><strong>Valor total: {promedio.toFixed(2)}</strong></div>
    </div>
  );
}
export default Tarjeta