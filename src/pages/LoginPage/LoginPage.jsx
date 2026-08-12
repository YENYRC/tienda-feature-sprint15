import { useState, useRef, useEffect } from 'react';
import { login } from '../../api/auth';
import Button from '../../components/Button/Button';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const emailInputRef = useRef(null);

  useEffect(() => {
    emailInputRef.current.focus();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      const data = await login({ email, password });
      localStorage.setItem('token', data.token);
      setSuccess(true);
    } catch (err) {
      setError('Email o contraseña incorrectos');
    }
  };

  return (
    <div>
      <h1>Iniciar sesión</h1>
      <form onSubmit={handleSubmit}>
        <input
          ref={emailInputRef}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Contraseña"
        />
        <Button type="submit">Entrar</Button>
      </form>
      {error && <p>{error}</p>}
      {success && <p>¡Sesión iniciada correctamente!</p>}
    </div>
  );
}

export default LoginPage;