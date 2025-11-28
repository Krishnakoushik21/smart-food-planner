import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../utils/api';
import './Inventory.css';

export default function Inventory() {
    const [ingredients, setIngredients] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', quantity: '', unit: '', expiryDate: '', lowThreshold: 5 });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchIngredients();
    }, []);

    const fetchIngredients = async () => {
        try {
            const res = await api.get('/ingredients');
            setIngredients(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`/ingredients/${editingId}`, formData);
            } else {
                await api.post('/ingredients', formData);
            }
            setFormData({ name: '', quantity: '', unit: '', expiryDate: '', lowThreshold: 5 });
            setIsModalOpen(false);
            setEditingId(null);
            fetchIngredients();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await api.delete(`/ingredients/${id}`);
                fetchIngredients();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const openEdit = (ing) => {
        setFormData({
            name: ing.name,
            quantity: ing.quantity,
            unit: ing.unit,
            expiryDate: ing.expiryDate ? ing.expiryDate.split('T')[0] : '',
            lowThreshold: ing.lowThreshold
        });
        setEditingId(ing._id);
        setIsModalOpen(true);
    };

    const getExpiryStatus = (date) => {
        if (!date) return 'good';
        const days = (new Date(date) - new Date()) / (1000 * 60 * 60 * 24);
        if (days < 0) return 'expired';
        if (days < 3) return 'critical';
        if (days < 7) return 'warning';
        return 'good';
    };

    return (
        <Layout>
            <div className="inventory-container">
                <div className="inventory-header">
                    <h1 className="inventory-title">Pantry Inventory</h1>
                    <button
                        onClick={() => { setIsModalOpen(true); setEditingId(null); setFormData({ name: '', quantity: '', unit: '', expiryDate: '', lowThreshold: 5 }); }}
                        className="add-item-btn"
                    >
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Item
                    </button>
                </div>

                <div className="inventory-grid">
                    {ingredients.map((ing) => {
                        const status = getExpiryStatus(ing.expiryDate);
                        const isLow = ing.quantity <= ing.lowThreshold;

                        return (
                            <div key={ing._id} className="inventory-card">
                                <div className="card-header">
                                    <div className="card-info">
                                        <h3>{ing.name}</h3>
                                        <p>{ing.quantity} {ing.unit}</p>
                                    </div>
                                    <div className="card-actions">
                                        <button onClick={() => openEdit(ing)} className="action-btn edit">
                                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                        </button>
                                        <button onClick={() => handleDelete(ing._id)} className="action-btn delete">
                                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                <div className="status-badges">
                                    {isLow && (
                                        <span className="badge low-stock">
                                            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                            </svg>
                                            Low Stock
                                        </span>
                                    )}
                                    {status === 'expired' && (
                                        <span className="badge expired">
                                            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Expired
                                        </span>
                                    )}
                                    {status === 'critical' && (
                                        <span className="badge critical">
                                            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Expiring &lt; 3 days
                                        </span>
                                    )}
                                    {status === 'warning' && (
                                        <span className="badge warning">
                                            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                            </svg>
                                            Expiring soon
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {isModalOpen && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <h2>{editingId ? 'Edit Item' : 'Add New Item'}</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label>Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="form-input"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Quantity</label>
                                        <input
                                            type="number"
                                            required
                                            className="form-input"
                                            value={formData.quantity}
                                            onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Unit</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="g, ml, pcs"
                                            className="form-input"
                                            value={formData.unit}
                                            onChange={e => setFormData({ ...formData, unit: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Expiry Date</label>
                                    <input
                                        type="date"
                                        className="form-input"
                                        value={formData.expiryDate}
                                        onChange={e => setFormData({ ...formData, expiryDate: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Low Stock Threshold</label>
                                    <input
                                        type="number"
                                        className="form-input"
                                        value={formData.lowThreshold}
                                        onChange={e => setFormData({ ...formData, lowThreshold: e.target.value })}
                                    />
                                </div>
                                <div className="modal-actions">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="btn-cancel"
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn-save">
                                        Save Item
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
