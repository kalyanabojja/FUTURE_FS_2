import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      console.log("Login response:", res.data);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      window.location.href = "/dashboard";
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid email or password");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>CRM Login</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button style={styles.button} type="submit">Login</button>
        </form>
        <p style={{textAlign:"center", marginTop:"10px"}}>
          No account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { display:"flex", justifyContent:"center", alignItems:"center", height:"100vh", background:"#f0f2f5" },
  box: { background:"white", padding:"40px", borderRadius:"10px", width:"350px", boxShadow:"0 2px 10px rgba(0,0,0,0.1)" },
  title: { textAlign:"center", marginBottom:"20px", color:"#333" },
  input: { width:"100%", padding:"10px", marginBottom:"15px", borderRadius:"5px", border:"1px solid #ddd", boxSizing:"border-box", fontSize:"14px" },
  button: { width:"100%", padding:"10px", background:"#4f46e5", color:"white", border:"none", borderRadius:"5px", cursor:"pointer", fontSize:"16px" },
  error: { color:"red", textAlign:"center", marginBottom:"10px" }
};