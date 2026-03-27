import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/eventmanagement_api';
import { Calendar as CalendarIcon, Clock, MapPin, Users, Tag, AlignLeft, Send, X, AlertCircle } from 'lucide-react';

const CreateEvent = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        time: '',
        venue: '',
        capacity: '',
        category: '',
        registrationDeadline: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            await api.post('/events', formData);
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to create event');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '3rem' }}>
            <div className="glass-card" style={{ maxWidth: '800px', margin: '2rem auto', padding: '2.5rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        width: '64px', 
                        height: '64px', 
                        borderRadius: '50%', 
                        background: 'rgba(99, 102, 241, 0.1)', 
                        color: 'var(--primary-color)',
                        marginBottom: '1rem'
                    }}>
                        <CalendarIcon size={32} />
                    </div>
                    <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '0.5rem' }}>Create New Event</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Fill in the details below to publish a new event to the platform.</p>
                </div>

                {error && (
                    <div style={{ 
                        padding: '1rem', 
                        backgroundColor: 'rgba(239, 68, 68, 0.1)', 
                        color: 'var(--danger-color)', 
                        borderRadius: 'var(--radius-md)', 
                        marginBottom: '2rem', 
                        border: '1px solid var(--danger-color)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        <AlertCircle size={20} />
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Tag size={16} /> Event Title
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="e.g. Annual Tech Symposium 2026"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="description" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <AlignLeft size={16} /> Description
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            className="form-input"
                            rows="4"
                            placeholder="Provide a detailed description of what attendees can expect..."
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label" htmlFor="date" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <CalendarIcon size={16} /> Event Date
                            </label>
                            <input
                                type="date"
                                id="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                                className="form-input"
                            />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label" htmlFor="time" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Clock size={16} /> Start Time
                            </label>
                            <input
                                type="time"
                                id="time"
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                required
                                className="form-input"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="venue" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MapPin size={16} /> Venue Location
                        </label>
                        <input
                            type="text"
                            id="venue"
                            name="venue"
                            value={formData.venue}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="e.g. Main Auditorium, Building A"
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label" htmlFor="capacity" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Users size={16} /> Maximum Capacity
                            </label>
                            <input
                                type="number"
                                id="capacity"
                                name="capacity"
                                value={formData.capacity}
                                onChange={handleChange}
                                required
                                min="1"
                                className="form-input"
                                placeholder="e.g. 150"
                            />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label" htmlFor="category" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Tag size={16} /> Category
                            </label>
                            <input
                                type="text"
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                                placeholder="e.g. Workshop, Seminar"
                                className="form-input"
                            />
                        </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: '2.5rem' }}>
                        <label className="form-label" htmlFor="registrationDeadline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--warning-color)' }}>
                            <Clock size={16} /> Registration Deadline
                        </label>
                        <input
                            type="date"
                            id="registrationDeadline"
                            name="registrationDeadline"
                            value={formData.registrationDeadline}
                            onChange={handleChange}
                            required
                            className="form-input"
                            style={{ borderColor: 'rgba(245, 158, 11, 0.3)' }}
                        />
                        <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '0.5rem' }}>
                            Attendees will not be able to register after this date.
                        </small>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => navigate('/admin/dashboard')}
                            style={{ padding: '0.75rem 1.5rem' }}
                        >
                            <X size={18} /> Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                            style={{ padding: '0.75rem 2rem', opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                        >
                            {loading ? 'Creating Event...' : <><Send size={18} /> Publish Event</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateEvent;
