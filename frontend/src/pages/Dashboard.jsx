import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "", source: "", status: "New", notes: "" });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/leads", { headers });
      setLeads(res.data);
    } catch (err) {
      navigate("/login");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/leads/${editingId}`, form, { headers });
      } else {
        await axios.post("http://localhost:5000/api/leads", form, { headers });
      }
      setForm({ name: "", email: "", phone: "", source: "", status: "New", notes: "" });
      setEditingId(null);
      setShowForm(false);
      fetchLeads();
    } catch (err) {
      alert("Error saving lead");
    }
  };

  const handleEdit = (lead) => {
    setForm(lead);
    setEditingId(lead.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this lead?")) {
      await axios.delete(`http://localhost:5000/api/leads/${id}`, { headers });
      fetchLeads();
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const filtered = leads.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.email.toLowerCase().includes(search.toLowerCase()) ||
    l.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <div style={styles.navbar}>
        <h1 style={styles.logo}>CRM Dashboard</h1>
        <div style={styles.navRight}>
          <span style={{color:"white", marginRight:"15px"}}>👤 {user?.name}</span>
          <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* Main */}
      <div style={styles.main}>
        {/* Stats */}
        <div style={styles.stats}>
          <div style={styles.statCard}>
            <h3>{leads.length}</h3>
            <p>Total Leads</p>
          </div>
          <div style={styles.statCard}>
            <h3>{leads.filter(l => l.status === "New").length}</h3>
            <p>New</p>
          </div>
          <div style={styles.statCard}>
            <h3>{leads.filter(l => l.status === "Contacted").length}</h3>
            <p>Contacted</p>
          </div>
          <div style={styles.statCard}>
            <h3>{leads.filter(l => l.status === "Converted").length}</h3>
            <p>Converted</p>
          </div>
        </div>

        {/* Search and Add */}
        <div style={styles.toolbar}>
          <input
            style={styles.search}
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button style={styles.addBtn} onClick={() => { setShowForm(!showForm); setEditingId(null); setForm({ name: "", email: "", phone: "", source: "", status: "New", notes: "" }); }}>
            + Add Lead
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div style={styles.formBox}>
            <h3>{editingId ? "Edit Lead" : "Add New Lead"}</h3>
            <form onSubmit={handleSubmit} style={styles.form}>
              <input style={styles.input} placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
              <input style={styles.input} placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              <input style={styles.input} placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
              <input style={styles.input} placeholder="Source (Website, Referral...)" value={form.source} onChange={e => setForm({...form, source: e.target.value})} />
              <select style={styles.input} value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                <option>New</option>
                <option>Contacted</option>
                <option>Converted</option>
              </select>
              <textarea style={styles.input} placeholder="Notes" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
              <button style={styles.addBtn} type="submit">{editingId ? "Update" : "Save"}</button>
            </form>
          </div>
        )}

        {/* Table */}
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Source</th>
              <th>Status</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(lead => (
              <tr key={lead.id} style={styles.tr}>
                <td>{lead.name}</td>
                <td>{lead.email}</td>
                <td>{lead.phone}</td>
                <td>{lead.source}</td>
                <td>
                  <span style={{...styles.badge, background: lead.status === "New" ? "#3b82f6" : lead.status === "Contacted" ? "#f59e0b" : "#10b981"}}>
                    {lead.status}
                  </span>
                </td>
                <td>{lead.notes}</td>
                <td>
                  <button style={styles.editBtn} onClick={() => handleEdit(lead)}>Edit</button>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(lead.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight:"100vh", background:"#f0f2f5" },
  navbar: { background:"#4f46e5", padding:"15px 30px", display:"flex", justifyContent:"space-between", alignItems:"center" },
  logo: { color:"white", margin:0 },
  navRight: { display:"flex", alignItems:"center" },
  logoutBtn: { padding:"8px 15px", background:"white", color:"#4f46e5", border:"none", borderRadius:"5px", cursor:"pointer" },
  main: { padding:"30px" },
  stats: { display:"flex", gap:"20px", marginBottom:"30px" },
  statCard: { background:"white", padding:"20px", borderRadius:"10px", flex:1, textAlign:"center", boxShadow:"0 2px 5px rgba(0,0,0,0.1)" },
  toolbar: { display:"flex", justifyContent:"space-between", marginBottom:"20px" },
  search: { padding:"10px", width:"300px", borderRadius:"5px", border:"1px solid #ddd", fontSize:"14px" },
  addBtn: { padding:"10px 20px", background:"#4f46e5", color:"white", border:"none", borderRadius:"5px", cursor:"pointer" },
  formBox: { background:"white", padding:"20px", borderRadius:"10px", marginBottom:"20px", boxShadow:"0 2px 5px rgba(0,0,0,0.1)" },
  form: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px" },
  input: { padding:"10px", borderRadius:"5px", border:"1px solid #ddd", fontSize:"14px" },
  table: { width:"100%", borderCollapse:"collapse", background:"white", borderRadius:"10px", overflow:"hidden", boxShadow:"0 2px 5px rgba(0,0,0,0.1)" },
  thead: { background:"#4f46e5", color:"white" },
  tr: { borderBottom:"1px solid #eee" },
  badge: { padding:"4px 10px", borderRadius:"20px", color:"white", fontSize:"12px" },
  editBtn: { padding:"5px 10px", background:"#f59e0b", color:"white", border:"none", borderRadius:"5px", cursor:"pointer", marginRight:"5px" },
  deleteBtn: { padding:"5px 10px", background:"#ef4444", color:"white", border:"none", borderRadius:"5px", cursor:"pointer" },
};