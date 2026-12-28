import { useState } from 'react';

export default function ContactForm() {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "5c967ff9-f842-4113-838a-d8ac3ef18ee6");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data.success ? "Success!" : "Error");
  };

  return (
    <form onSubmit={onSubmit} className='form-grid'>
      <input type="text" name="name" placeholder='Nombre y Apellido' required/>
      <input type="email" name="email" placeholder='Mail' required/>
      <input type="text" name="empresa" placeholder='Empresa' required/>
      <input type="numer" name='celular' placeholder='Telefono' required/>
      <textarea name="message" placeholder='Mensaje' required></textarea>
      <button type="submit" className='btn-enviar'>Enviar</button>
      <p className='form-result'>{result}</p>
    </form>
  );
}