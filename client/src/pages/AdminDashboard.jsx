import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { userService, clothService, bookingService } from '../services';
import { formatDate, formatCurrency, getCategoryColor, getCategoryEmoji, getStatusColor } from '../utils/helpers';

// ── Admin Overview Dashboard ──────────────────────────────────────────────────
const Overview = ({ stats }) => (
  <div>
    <h2 className="font-sans text-2xl font-black text-dark-900 mb-6 uppercase tracking-wider">Dashboard Overview</h2>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07 }}
          className="card-glass p-5 border border-brand-200 bg-white shadow-sm rounded-3xl"
        >
          <div className="text-3xl mb-3 opacity-80 text-dark-900">{s.icon}</div>
          <div className="text-3xl font-black text-dark-900 mb-1">{s.value}</div>
          <div className="text-sm font-bold text-dark-500 uppercase tracking-wider">{s.label}</div>
        </motion.div>
      ))}
    </div>
  </div>
);

// ── Manage Clothes ────────────────────────────────────────────────────────────
const ManageClothes = () => {
  const [clothes, setClothes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({
    title: '', description: '', category: 'casual', size: 'M',
    pricePerDay: '', image: null, brand: '', color: '', material: '', availability: true
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchClothes = async () => {
    try {
      setLoading(true);
      const res = await clothService.getAll();
      setClothes(res.data.clothes);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchClothes(); }, []);

  const openAdd = () => {
    setEditItem(null);
    setForm({ title: '', description: '', category: 'casual', size: 'M', pricePerDay: '', image: null, brand: '', color: '', material: '', availability: true });
    setShowForm(true);
    setError('');
  };

  const openEdit = (c) => {
    setEditItem(c);
    setForm({ ...c, pricePerDay: c.pricePerDay.toString(), image: null });
    setShowForm(true);
    setError('');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    try {
      await clothService.delete(id);
      fetchClothes();
    } catch (err) { alert('Failed to delete'); }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    try {
      setSaving(true);
      const formData = new FormData();
      Object.keys(form).forEach(key => {
        if (key === 'image' && form[key]) {
          formData.append('image', form[key]);
        } else if (key !== 'image') {
          formData.append(key, form[key]);
        }
      });
      formData.set('pricePerDay', Number(form.pricePerDay));

      if (editItem) {
        await clothService.update(editItem._id, formData);
      } else {
        await clothService.create(formData);
      }
      setShowForm(false);
      fetchClothes();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-sans text-2xl font-black text-dark-900 uppercase tracking-wider">Manage Clothes</h2>
        <button onClick={openAdd} className="btn-primary shadow-[0_0_15px_rgba(45,212,191,0.2)]">+ Add Item</button>
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-glass p-6 mb-6 border border-brand-200 bg-white shadow-sm rounded-3xl"
        >
          <h3 className="font-black text-dark-900 mb-4 uppercase tracking-wider">{editItem ? 'Edit Item' : 'Add New Item'}</h3>
          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-dark-600 mb-1 uppercase tracking-wider">Title *</label>
              <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="input-field bg-[#Fdfbf9] border-brand-200 text-dark-900" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-dark-600 mb-1 uppercase tracking-wider">Description *</label>
              <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="input-field min-h-[80px] bg-[#Fdfbf9] border-brand-200 text-dark-900" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-dark-600 mb-1 uppercase tracking-wider">Category</label>
              <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="input-field bg-[#Fdfbf9] text-dark-900 border-brand-200">
                {['wedding','party','ethnic','casual','festive','designer'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-dark-600 mb-1 uppercase tracking-wider">Size</label>
              <select value={form.size} onChange={e => setForm({...form, size: e.target.value})} className="input-field bg-[#Fdfbf9] text-dark-900 border-brand-200">
                {['XS','S','M','L','XL','XXL'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-dark-600 mb-1 uppercase tracking-wider">Price / Day (₹) *</label>
              <input type="number" value={form.pricePerDay} onChange={e => setForm({...form, pricePerDay: e.target.value})} className="input-field bg-[#Fdfbf9] border-brand-200 text-dark-900" min="1" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-dark-600 mb-1 uppercase tracking-wider">Brand</label>
              <input value={form.brand} onChange={e => setForm({...form, brand: e.target.value})} className="input-field bg-[#Fdfbf9] border-brand-200 text-dark-900" />
            </div>
            <div>
              <label className="block text-xs font-bold text-dark-600 mb-1 uppercase tracking-wider">Color</label>
              <input value={form.color} onChange={e => setForm({...form, color: e.target.value})} className="input-field bg-[#Fdfbf9] border-brand-200 text-dark-900" />
            </div>
            <div>
              <label className="block text-xs font-bold text-dark-600 mb-1 uppercase tracking-wider">Material</label>
              <input value={form.material} onChange={e => setForm({...form, material: e.target.value})} className="input-field bg-[#Fdfbf9] border-brand-200 text-dark-900" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-dark-600 mb-1 uppercase tracking-wider">Image File {editItem ? '(Leave empty to keep existing)' : '*'}</label>
              <input type="file" accept="image/*" onChange={e => setForm({...form, image: e.target.files[0]})} className="input-field bg-[#Fdfbf9] border-brand-200 text-dark-900" {...(!editItem && { required: true })} />
            </div>
            <div className="flex items-center gap-3 md:col-span-2 mt-2">
              <input type="checkbox" id="availability" checked={form.availability} onChange={e => setForm({...form, availability: e.target.checked})} className="w-5 h-5 accent-brand-500 rounded border-brand-200 bg-[#Fdfbf9]" />
              <label htmlFor="availability" className="text-sm font-bold text-dark-600">Available for rent</label>
            </div>
            {error && <p className="md:col-span-2 text-sm font-bold text-rose-500 bg-rose-50 p-2 rounded">{error}</p>}
            <div className="md:col-span-2 flex gap-3 mt-4">
              <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60 shadow-[0_0_15px_rgba(45,212,191,0.2)]">
                {saving ? 'Saving...' : editItem ? 'Update Item' : 'Add Item'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary !text-dark-900 !border-brand-200">Cancel</button>
            </div>
          </form>
        </motion.div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 rounded-full border-4 border-brand-200 border-t-brand-500 animate-spin" />
        </div>
      ) : (
        <div className="card-glass overflow-hidden border border-brand-200 bg-white rounded-3xl shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-brand-100 bg-[#Fdfbf9]">
                <tr>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Item</th>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Category</th>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Size</th>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Price/Day</th>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Status</th>
                  <th className="text-right px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-100">
                {clothes.map((c) => (
                  <tr key={c._id} className="hover:bg-brand-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src={c.imageUrl} alt={c.title} className="w-10 h-12 rounded-lg object-cover border border-brand-200" onError={(e) => { e.target.src = `https://picsum.photos/seed/${c._id}/100/120`; }} />
                        <div>
                          <p className="font-bold text-dark-900 line-clamp-1">{c.title}</p>
                          {c.brand && <p className="text-xs text-brand-600 font-bold uppercase tracking-wider">{c.brand}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`badge border text-xs ${getCategoryColor(c.category)}`}>{getCategoryEmoji(c.category)} {c.category}</span>
                    </td>
                    <td className="px-5 py-4 font-bold text-dark-600">{c.size}</td>
                    <td className="px-5 py-4 font-black text-dark-900">{formatCurrency(c.pricePerDay)}</td>
                    <td className="px-5 py-4">
                      <span className={`badge border text-xs ${c.availability ? 'bg-brand-50 text-brand-600 border-brand-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>
                        {c.availability ? 'Available' : 'Unavailable'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button onClick={() => openEdit(c)} className="text-xs font-bold text-brand-600 hover:text-brand-800 mr-4 transition-colors">EDIT</button>
                      <button onClick={() => handleDelete(c._id)} className="text-xs font-bold text-rose-500 hover:text-rose-700 transition-colors">DELETE</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

// ── Manage Bookings ───────────────────────────────────────────────────────────
const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await bookingService.getAll();
      setBookings(res.data.bookings);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleStatus = async (id, status) => {
    try {
      await bookingService.update(id, { status });
      fetchBookings();
    } catch (err) { alert('Failed to update'); }
  };

  return (
    <div>
      <h2 className="font-sans text-2xl font-black text-dark-900 mb-6 uppercase tracking-wider">Manage Bookings</h2>
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 rounded-full border-4 border-brand-200 border-t-brand-500 animate-spin" />
        </div>
      ) : (
        <div className="card-glass overflow-hidden border border-brand-200 bg-white rounded-3xl shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-brand-100 bg-[#Fdfbf9]">
                <tr>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">User</th>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Item</th>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Dates</th>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Total</th>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Status</th>
                  <th className="text-right px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-100">
                {bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-brand-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-bold text-dark-900">{b.userId?.name}</p>
                      <p className="text-xs text-dark-600 font-medium">{b.userId?.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-bold text-dark-600 line-clamp-1 max-w-[140px]">{b.clothId?.title}</p>
                    </td>
                    <td className="px-5 py-4 text-dark-600 whitespace-nowrap font-medium">
                      {formatDate(b.startDate)} → {formatDate(b.endDate)}
                    </td>
                    <td className="px-5 py-4 font-black text-brand-600">{formatCurrency(b.totalPrice)}</td>
                    <td className="px-5 py-4">
                      <span className={`badge border text-xs ${getStatusColor(b.status)}`}>{b.status}</span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <select
                        value={b.status}
                        onChange={(e) => handleStatus(b._id, e.target.value)}
                        className="text-xs font-bold uppercase tracking-wider border border-brand-200 rounded-lg px-2 py-1.5 bg-[#Fdfbf9] text-dark-900 focus:outline-none focus:border-brand-500"
                      >
                        <option value="booked">Booked</option>
                        <option value="returned">Returned</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

// ── Manage Users ──────────────────────────────────────────────────────────────
const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await userService.getAll();
      setUsers(res.data.users);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user? This cannot be undone.')) return;
    try {
      await userService.deleteUser(id);
      fetchUsers();
    } catch (err) { alert('Failed to delete user'); }
  };

  return (
    <div>
      <h2 className="font-sans text-2xl font-black text-dark-900 mb-6 uppercase tracking-wider">Manage Users</h2>
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 rounded-full border-4 border-brand-200 border-t-brand-500 animate-spin" />
        </div>
      ) : (
        <div className="card-glass overflow-hidden border border-brand-200 bg-white rounded-3xl shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-brand-100 bg-[#Fdfbf9]">
                <tr>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">User</th>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Role</th>
                  <th className="text-left px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Joined</th>
                  <th className="text-right px-5 py-4 text-xs font-bold text-dark-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-100">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-brand-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-600 text-sm font-black">
                          {u.name?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-dark-900">{u.name}</p>
                          <p className="text-xs text-dark-600 font-medium">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`badge border text-xs ${u.role === 'admin' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-brand-50 text-brand-600 border-brand-200'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-dark-600 font-medium">{formatDate(u.createdAt)}</td>
                    <td className="px-5 py-4 text-right">
                      {u.role !== 'admin' && (
                        <button onClick={() => handleDelete(u._id)} className="text-xs font-bold text-rose-500 hover:text-rose-700 transition-colors">DELETE</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

// ── Admin Layout ──────────────────────────────────────────────────────────────
const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [statsData, setStatsData] = useState([
    { label: 'Total Users', value: '—', icon: '' },
    { label: 'Total Clothes', value: '—', icon: '' },
    { label: 'Total Bookings', value: '—', icon: '' },
    { label: 'Revenue', value: '—', icon: '' },
  ]);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [usersRes, clothesRes, bookingsRes] = await Promise.all([
          userService.getAll(),
          clothService.getAll(),
          bookingService.getAll(),
        ]);
        const revenue = bookingsRes.data.bookings
          .filter(b => b.status !== 'cancelled')
          .reduce((sum, b) => sum + b.totalPrice, 0);

        setStatsData([
          { label: 'Total Users', value: usersRes.data.count, icon: '' },
          { label: 'Total Clothes', value: clothesRes.data.count, icon: '' },
          { label: 'Total Bookings', value: bookingsRes.data.count, icon: '' },
          { label: 'Revenue', value: formatCurrency(revenue), icon: '' },
        ]);
      } catch (err) { console.error(err); }
    };
    loadStats();
  }, []);

  const navItems = [
    { key: 'overview', label: 'Overview', icon: '' },
    { key: 'clothes', label: 'Clothes', icon: '' },
    { key: 'bookings', label: 'Bookings', icon: '' },
    { key: 'users', label: 'Users', icon: '' },
  ];

  return (
    <div className="min-h-screen bg-[#Fdfbf9] pt-20">
      <div className="page-container py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="card-glass p-6 sticky top-24 border border-dark-700 bg-dark-900 min-h-[calc(100vh-8rem)] rounded-[32px] shadow-xl">
              <div className="flex items-center gap-3 mb-8 px-2 pt-2">
                <div className="w-10 h-10 rounded-xl bg-brand-500/20 border border-brand-500/40 flex items-center justify-center">
                  <span className="text-brand-400 text-lg font-black">A</span>
                </div>
                <span className="text-lg font-black text-white uppercase tracking-wider">Admin Panel</span>
              </div>
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setActiveSection(item.key)}
                    className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-sm font-bold uppercase tracking-wider transition-all ${
                      activeSection === item.key
                        ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20 shadow-[0_0_10px_rgba(45,212,191,0.1)]'
                        : 'text-gray-400 hover:bg-dark-800 border border-transparent hover:text-white'
                    }`}
                  >
                    <span className="opacity-80">{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1 min-w-0 pt-2 lg:pl-4">
            {activeSection === 'overview' && <Overview stats={statsData} />}
            {activeSection === 'clothes' && <ManageClothes />}
            {activeSection === 'bookings' && <ManageBookings />}
            {activeSection === 'users' && <ManageUsers />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
