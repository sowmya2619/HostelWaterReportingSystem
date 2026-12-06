
import React, { useEffect, useState } from "react";
import {
    Droplets, Plus, Search, RefreshCw, Clock,
    CheckCircle, AlertCircle, Pencil, Trash2, X
} from "lucide-react";
import { api } from "./api";

const emptyForm = {
    studentName: "",
    studentEmail: "",
    hostelName: "",
    blockName: "",
    roomNumber: "",
    complaintType: "NO_WATER_SUPPLY",
    description: "",
    priority: "MEDIUM",
    complaintDate: new Date().toISOString().slice(0, 16),
    complaintStatus: "PENDING",
    resolutionRemarks: ""
};

function App() {
    const [reports, setReports] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("ALL");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const loadReports = async () => {
        setLoading(true);
        setError("");

        try {
            const data = await api.getAll();
            setReports(Array.isArray(data) ? data : []);
        } catch (err) {
            setError("Unable to load complaints. " + err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadReports();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        const payload = {
            ...form,
            complaintDate: form.complaintDate
                ? form.complaintDate + ":00"
                : null
        };

        try {
            if (editId !== null) {
                await api.update(editId, payload);
                setMessage("Complaint updated successfully!");
            } else {
                await api.create(payload);
                setMessage("Complaint submitted successfully!");
            }

            setShowForm(false);
            setEditId(null);
            setForm(emptyForm);
            await loadReports();

        } catch (err) {
            setError("Unable to save complaint: " + err.message);
        }
    };

    const handleEdit = (report) => {
        setEditId(report.complaintId);

        setForm({
            ...emptyForm,
            ...report,
            complaintDate: report.complaintDate
                ? report.complaintDate.slice(0, 16)
                : ""
        });

        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this complaint?")) {
            return;
        }

        try {
            await api.remove(id);
            setMessage("Complaint deleted successfully!");
            await loadReports();
        } catch (err) {
            setError("Unable to delete complaint: " + err.message);
        }
    };

    const filteredReports = reports.filter((r) => {
        const keyword = search.toLowerCase();

        const matchesSearch = [
            r.studentName,
            r.studentEmail,
            r.hostelName,
            r.blockName,
            r.roomNumber,
            r.description
        ].some(value =>
            String(value || "").toLowerCase().includes(keyword)
        );

        const matchesFilter =
            filter === "ALL" || r.complaintStatus === filter;

        return matchesSearch && matchesFilter;
    });

    const pending = reports.filter(
        r => r.complaintStatus === "PENDING"
    ).length;

    const progress = reports.filter(
        r => r.complaintStatus === "IN_PROGRESS"
    ).length;

    const resolved = reports.filter(
        r => r.complaintStatus === "RESOLVED"
    ).length;

    const formatText = (value = "") =>
        value.replaceAll("_", " ").toLowerCase()
            .replace(/\b\w/g, c => c.toUpperCase());

    return (
        <div className="app">

            {/* SIDEBAR */}
            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">
                        <Droplets size={27} />
                    </div>
                    <div>
                        <h2>HostelFlow</h2>
                        <small>WATER CARE PORTAL</small>
                    </div>
                </div>

                <p className="menu-title">WORKSPACE</p>

                <div className="menu-item active">
                    <Droplets size={19} />
                    Complaint Dashboard
                </div>

                <div className="sidebar-info">
                    <Droplets size={30} />
                    <h3>Every drop matters!</h3>
                    <p>
                        Report water problems and help your hostel
                        maintenance team resolve them.
                    </p>
                </div>

                <div className="sidebar-footer">
                    <span className="online-dot"></span>
                    Backend integration
                    <small>Spring Boot + MySQL</small>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="main">

                <header className="topbar">
                    <div>
                        <span>Workspace / </span>
                        <b>Water Reports</b>
                    </div>

                    <button className="refresh-btn" onClick={loadReports}>
                        <RefreshCw size={17} /> Refresh
                    </button>
                </header>

                {/* HERO */}
                <section className="hero">
                    <div>
                        <span className="hero-label">
                            HOSTEL FACILITY MANAGEMENT
                        </span>

                        <h1>
                            Water reports,<br />
                            <span>under control.</span>
                        </h1>

                        <p>
                            A smarter way to report, track and resolve
                            hostel water supply problems.
                        </p>

                        <button
                            className="add-btn"
                            onClick={() => {
                                setEditId(null);
                                setForm(emptyForm);
                                setShowForm(true);
                            }}
                        >
                            <Plus size={19} />
                            Submit Complaint
                        </button>
                    </div>

                    <div className="hero-water">
                        <Droplets size={130} strokeWidth={1} />
                    </div>
                </section>

                {/* ALERT MESSAGES */}
                {message && (
                    <div className="alert success">
                        <CheckCircle size={18} />
                        {message}
                        <button onClick={() => setMessage("")}>
                            <X size={16} />
                        </button>
                    </div>
                )}

                {error && (
                    <div className="alert danger">
                        <AlertCircle size={18} />
                        {error}
                        <button onClick={() => setError("")}>
                            <X size={16} />
                        </button>
                    </div>
                )}

                {/* STATISTICS */}
                <section className="stats">

                    <div className="stat-card">
                        <div className="stat-icon blue">
                            <Droplets />
                        </div>
                        <div>
                            <p>Total Complaints</p>
                            <h2>{reports.length}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">
                            <Clock />
                        </div>
                        <div>
                            <p>Pending</p>
                            <h2>{pending}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon purple">
                            <AlertCircle />
                        </div>
                        <div>
                            <p>In Progress</p>
                            <h2>{progress}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">
                            <CheckCircle />
                        </div>
                        <div>
                            <p>Resolved</p>
                            <h2>{resolved}</h2>
                        </div>
                    </div>

                </section>

                {/* COMPLAINT TABLE */}
                <section className="reports">

                    <div className="section-heading">
                        <div>
                            <span>REPORT MANAGEMENT</span>
                            <h2>Recent Complaints</h2>
                            <p>Manage all student water complaints.</p>
                        </div>

                        <button
                            className="add-btn small"
                            onClick={() => {
                                setEditId(null);
                                setForm(emptyForm);
                                setShowForm(true);
                            }}
                        >
                            <Plus size={17} /> New Report
                        </button>
                    </div>

                    <div className="toolbar">
                        <div className="search">
                            <Search size={18} />
                            <input
                                placeholder="Search student, hostel or block..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                        </div>

                        <select
                            value={filter}
                            onChange={e => setFilter(e.target.value)}
                        >
                            <option value="ALL">All Status</option>
                            <option value="PENDING">Pending</option>
                            <option value="IN_PROGRESS">In Progress</option>
                            <option value="RESOLVED">Resolved</option>
                        </select>
                    </div>

                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>STUDENT</th>
                                    <th>HOSTEL / ROOM</th>
                                    <th>COMPLAINT</th>
                                    <th>PRIORITY</th>
                                    <th>STATUS</th>
                                    <th>ACTIONS</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="7" className="empty">
                                            Loading complaints...
                                        </td>
                                    </tr>
                                ) : filteredReports.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="empty">
                                            No complaints found.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredReports.map(r => (
                                        <tr key={r.complaintId}>
                                            <td>#{r.complaintId}</td>

                                            <td>
                                                <b>{r.studentName}</b>
                                                <small>{r.studentEmail}</small>
                                            </td>

                                            <td>
                                                <b>{r.hostelName}</b>
                                                <small>
                                                    {r.blockName} / {r.roomNumber}
                                                </small>
                                            </td>

                                            <td>
                                                <b>{formatText(r.complaintType)}</b>
                                                <small className="description">
                                                    {r.description}
                                                </small>
                                            </td>

                                            <td>
                                                <span className={
                                                    "priority " +
                                                    String(r.priority || "").toLowerCase()
                                                }>
                                                    {r.priority}
                                                </span>
                                            </td>

                                            <td>
                                                <span className={
                                                    "status " +
                                                    String(r.complaintStatus || "")
                                                        .toLowerCase().replaceAll("_", "-")
                                                }>
                                                    {formatText(r.complaintStatus)}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="actions">
                                                    <button
                                                        title="Edit"
                                                        onClick={() => handleEdit(r)}
                                                    >
                                                        <Pencil size={16} />
                                                    </button>

                                                    <button
                                                        title="Delete"
                                                        onClick={() => handleDelete(r.complaintId)}
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="table-footer">
                        Showing {filteredReports.length} of {reports.length} complaints
                    </div>
                </section>

                <footer>
                    HostelFlow · Better hostel living starts with better water management.
                </footer>
            </main>

            {/* ADD / UPDATE FORM */}
            {showForm && (
                <div className="modal-background">
                    <form className="modal" onSubmit={handleSubmit}>

                        <div className="modal-heading">
                            <div>
                                <span>HOSTEL WATER MANAGEMENT</span>
                                <h2>
                                    {editId !== null
                                        ? "Update Complaint"
                                        : "Submit New Complaint"}
                                </h2>
                            </div>

                            <button
                                type="button"
                                className="close-btn"
                                onClick={() => setShowForm(false)}
                            >
                                <X />
                            </button>
                        </div>

                        <div className="form-grid">

                            <FormInput
                                label="Student Name"
                                name="studentName"
                                value={form.studentName}
                                onChange={handleChange}
                                required
                            />

                            <FormInput
                                label="Student Email"
                                name="studentEmail"
                                type="email"
                                value={form.studentEmail}
                                onChange={handleChange}
                                required
                            />

                            <FormInput
                                label="Hostel Name"
                                name="hostelName"
                                value={form.hostelName}
                                onChange={handleChange}
                                required
                            />

                            <FormInput
                                label="Block Name"
                                name="blockName"
                                value={form.blockName}
                                onChange={handleChange}
                                required
                            />

                            <FormInput
                                label="Room Number"
                                name="roomNumber"
                                value={form.roomNumber}
                                onChange={handleChange}
                                required
                            />

                            <FormSelect
                                label="Complaint Type"
                                name="complaintType"
                                value={form.complaintType}
                                onChange={handleChange}
                                options={[
                                    ["NO_WATER_SUPPLY", "No Water Supply"],
                                    ["LOW_WATER_PRESSURE", "Low Water Pressure"],
                                    ["WATER_LEAKAGE", "Water Leakage"],
                                    ["IRREGULAR_WATER_SUPPLY", "Irregular Water Supply"]
                                ]}
                            />

                            <FormSelect
                                label="Priority"
                                name="priority"
                                value={form.priority}
                                onChange={handleChange}
                                options={[
                                    ["LOW", "Low"],
                                    ["MEDIUM", "Medium"],
                                    ["HIGH", "High"]
                                ]}
                            />

                            <FormSelect
                                label="Complaint Status"
                                name="complaintStatus"
                                value={form.complaintStatus}
                                onChange={handleChange}
                                options={[
                                    ["PENDING", "Pending"],
                                    ["IN_PROGRESS", "In Progress"],
                                    ["RESOLVED", "Resolved"]
                                ]}
                            />

                            <FormInput
                                label="Complaint Date"
                                name="complaintDate"
                                type="datetime-local"
                                value={form.complaintDate}
                                onChange={handleChange}
                            />

                            <label className="form-field full">
                                <span>Description</span>
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    placeholder="Describe the water problem..."
                                    required
                                />
                            </label>

                            <label className="form-field full">
                                <span>Resolution Remarks</span>
                                <textarea
                                    name="resolutionRemarks"
                                    value={form.resolutionRemarks}
                                    onChange={handleChange}
                                    placeholder="Enter maintenance remarks..."
                                />
                            </label>

                        </div>

                        <div className="modal-buttons">
                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => setShowForm(false)}
                            >
                                Cancel
                            </button>

                            <button type="submit" className="add-btn">
                                <CheckCircle size={17} />
                                {editId !== null ? "Update Complaint" : "Submit Complaint"}
                            </button>
                        </div>

                    </form>
                </div>
            )}

        </div>
    );
}

function FormInput({ label, name, value, onChange, type = "text", required = false }) {
    return (
        <label className="form-field">
            <span>{label}</span>
            <input
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                required={required}
            />
        </label>
    );
}

function FormSelect({ label, name, value, onChange, options }) {
    return (
        <label className="form-field">
            <span>{label}</span>
            <select name={name} value={value} onChange={onChange}>
                {options.map(([optionValue, optionLabel]) => (
                    <option key={optionValue} value={optionValue}>
                        {optionLabel}
                    </option>
                ))}
            </select>
        </label>
    );
}

export default App;
