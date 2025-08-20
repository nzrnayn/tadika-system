import React, { useState } from 'react';
import { Calendar, Users, CreditCard, Bell, Home, BookOpen, Settings, Menu, X, ChevronRight, DollarSign, Clock, Award, FileText, UserPlus, LogOut, CheckCircle, AlertCircle, TrendingUp, Activity, BookOpenCheck, Mail, Phone, MapPin, User, Lock, Eye, EyeOff, Search, Filter, Download, Upload, Printer, Edit2, Trash2, Plus } from 'lucide-react';

const SistemTadika = () => {
  // State Management
  const [currentView, setCurrentView] = useState('landing');
  const [userRole, setUserRole] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loginData, setLoginData] = useState({ email: '', password: '', role: 'teacher' });
  const [formData, setFormData] = useState({});

  // Sample Data
  const [students, setStudents] = useState([
    { id: 1, name: 'Ahmad Hakim bin Razak', age: 5, class: 'Bijak', parent: 'Razak Ibrahim', parentPhone: '012-3456789', parentEmail: 'razak@gmail.com', address: 'No 123, Jalan Merdeka, KL', registrationDate: '2024-01-15', status: 'Aktif', fees: { paid: true, amount: 400 } },
    { id: 2, name: 'Siti Aisyah binti Ahmad', age: 6, class: 'Cerdas', parent: 'Ahmad Hassan', parentPhone: '013-9876543', parentEmail: 'ahmad@yahoo.com', address: 'No 456, Jalan Damai, Selangor', registrationDate: '2024-02-01', status: 'Aktif', fees: { paid: false, amount: 400 } },
    { id: 3, name: 'Muhammad Iman', age: 5, class: 'Bijak', parent: 'Halimah Saadiah', parentPhone: '014-5678901', parentEmail: 'halimah@gmail.com', address: 'No 789, Jalan Sejahtera, PJ', registrationDate: '2024-01-20', status: 'Aktif', fees: { paid: true, amount: 400 } },
  ]);

  const announcements = [
    { id: 1, title: 'Hari Sukan Tahunan 2024', content: 'Hari Sukan akan diadakan pada 15 Disember 2024. Semua pelajar diminta memakai baju sukan.', date: '2024-11-20', priority: 'high', author: 'Puan Zainab' },
    { id: 2, title: 'Cuti Akhir Tahun', content: 'Tadika akan ditutup dari 20 Disember hingga 2 Januari untuk cuti akhir tahun.', date: '2024-11-18', priority: 'medium', author: 'Pentadbiran' },
    { id: 3, title: 'Lawatan ke Zoo Negara', content: 'Lawatan telah dijadualkan pada 10 Disember. Yuran RM50 perlu dibayar.', date: '2024-11-15', priority: 'normal', author: 'Cikgu Aminah' },
  ];

  // Styles
  const styles = {
    container: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      color: '#1a1a1a',
      background: '#f8f9fa',
      minHeight: '100vh',
      margin: 0,
      padding: 0,
    },
    landingPage: {
      background: 'white',
      minHeight: '100vh',
    },
    landingNav: {
      background: 'white',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    },
    navContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    logo: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    },
    navLinks: {
      display: 'flex',
      gap: '2rem',
      alignItems: 'center',
    },
    navLink: {
      color: '#4a5568',
      textDecoration: 'none',
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'color 0.3s',
    },
    hero: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '5rem 2rem',
      textAlign: 'center',
    },
    heroTitle: {
      fontSize: '3rem',
      marginBottom: '1rem',
    },
    heroSubtitle: {
      fontSize: '1.25rem',
      opacity: 0.9,
      marginBottom: '2rem',
    },
    heroButtons: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
    },
    heroStats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '2rem',
      maxWidth: '800px',
      margin: '4rem auto 0',
    },
    statCard: {
      background: 'rgba(255,255,255,0.1)',
      backdropFilter: 'blur(10px)',
      borderRadius: '15px',
      padding: '2rem',
    },
    features: {
      padding: '5rem 2rem',
      maxWidth: '1200px',
      margin: '0 auto',
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '2rem',
    },
    featureCard: {
      background: 'white',
      borderRadius: '15px',
      padding: '2rem',
      textAlign: 'center',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s, box-shadow 0.3s',
    },
    pricing: {
      background: '#f8f9fa',
      padding: '5rem 2rem',
    },
    pricingGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
      maxWidth: '1000px',
      margin: '0 auto',
    },
    priceCard: {
      background: 'white',
      borderRadius: '15px',
      padding: '2rem',
      textAlign: 'center',
      position: 'relative',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    },
    priceCardFeatured: {
      transform: 'scale(1.05)',
      boxShadow: '0 10px 30px rgba(102,126,234,0.3)',
    },
    badge: {
      position: 'absolute',
      top: '-10px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: '#667eea',
      color: 'white',
      padding: '0.5rem 1rem',
      borderRadius: '20px',
      fontSize: '0.875rem',
      fontWeight: 'bold',
    },
    price: {
      fontSize: '3rem',
      color: '#667eea',
      margin: '1rem 0',
    },
    authPage: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem',
    },
    authCard: {
      background: 'white',
      borderRadius: '20px',
      padding: '3rem',
      boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      maxWidth: '450px',
      width: '100%',
    },
    roleSelector: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem',
      marginBottom: '2rem',
    },
    roleBtn: {
      padding: '1rem',
      border: '2px solid #e2e8f0',
      borderRadius: '10px',
      background: 'white',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      transition: 'all 0.3s',
    },
    roleBtnActive: {
      borderColor: '#667eea',
      background: 'linear-gradient(135deg, rgba(102,126,234,0.1) 0%, rgba(118,75,162,0.1) 100%)',
    },
    formGroup: {
      marginBottom: '1.5rem',
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      fontWeight: 500,
      color: '#4a5568',
    },
    inputGroup: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
    },
    input: {
      width: '100%',
      padding: '0.75rem 1rem 0.75rem 3rem',
      border: '2px solid #e2e8f0',
      borderRadius: '10px',
      fontSize: '1rem',
      transition: 'border-color 0.3s',
    },
    inputIcon: {
      position: 'absolute',
      left: '1rem',
      color: '#a0aec0',
    },
    btn: {
      padding: '0.75rem 1.5rem',
      border: 'none',
      borderRadius: '10px',
      fontSize: '1rem',
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'all 0.3s',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
    },
    btnPrimary: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
    },
    btnSecondary: {
      background: '#e2e8f0',
      color: '#4a5568',
    },
    btnBlock: {
      width: '100%',
      justifyContent: 'center',
    },
    dashboard: {
      display: 'flex',
      minHeight: '100vh',
      background: '#f8f9fa',
    },
    sidebar: {
      width: sidebarOpen ? '250px' : '80px',
      background: 'white',
      borderRight: '1px solid #e2e8f0',
      height: '100vh',
      position: 'sticky',
      top: 0,
      transition: 'width 0.3s',
    },
    sidebarHeader: {
      padding: '1.5rem',
      borderBottom: '1px solid #e2e8f0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    navItem: {
      width: '100%',
      padding: '0.75rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      background: 'none',
      border: 'none',
      color: '#4a5568',
      cursor: 'pointer',
      transition: 'all 0.3s',
      textAlign: 'left',
    },
    navItemActive: {
      background: 'linear-gradient(135deg, rgba(102,126,234,0.1) 0%, rgba(118,75,162,0.1) 100%)',
      color: '#667eea',
      borderLeft: '3px solid #667eea',
    },
    content: {
      flex: 1,
      padding: '2rem',
      overflow: 'auto',
    },
    dashboardHeader: {
      marginBottom: '2rem',
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem',
    },
    statCardDashboard: {
      background: 'white',
      borderRadius: '15px',
      padding: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    },
    gradient1: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
    },
    gradient2: {
      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      color: 'white',
    },
    gradient3: {
      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      color: 'white',
    },
    gradient4: {
      background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      color: 'white',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      background: 'white',
      borderRadius: '15px',
      overflow: 'hidden',
    },
    th: {
      padding: '1rem',
      textAlign: 'left',
      fontWeight: 600,
      color: '#4a5568',
      background: '#f7fafc',
      borderBottom: '2px solid #e2e8f0',
    },
    td: {
      padding: '1rem',
      borderBottom: '1px solid #e2e8f0',
    },
    modal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    },
    modalContent: {
      background: 'white',
      borderRadius: '20px',
      padding: '2rem',
      maxWidth: '600px',
      width: '90%',
      maxHeight: '90vh',
      overflow: 'auto',
      position: 'relative',
    },
  };

  // Handlers
  const handleLogin = () => {
    if (loginData.email && loginData.password) {
      if (loginData.role === 'teacher') {
        setUserRole('teacher');
        setCurrentView('dashboard');
      } else if (loginData.role === 'parent') {
        setUserRole('parent');
        setCurrentView('dashboard');
        setActiveTab('parentDashboard');
      }
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentView('landing');
    setActiveTab('dashboard');
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setSelectedItem(item);
    setFormData(item || {});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
    setSelectedItem(null);
    setFormData({});
  };

  const handleAddStudent = () => {
    if (formData.name && formData.age && formData.class && formData.parent && formData.parentPhone) {
      const newStudent = {
        id: students.length + 1,
        ...formData,
        status: 'Aktif',
        fees: { paid: false, amount: 400 }
      };
      setStudents([...students, newStudent]);
      closeModal();
    }
  };

  // Components
  const LandingPage = () => (
    <div style={styles.landingPage}>
      <nav style={styles.landingNav}>
        <div style={styles.navContainer}>
          <h1 style={styles.logo}>🌟 Tadika Ceria</h1>
          <div style={styles.navLinks}>
            <span style={styles.navLink}>Ciri-ciri</span>
            <span style={styles.navLink}>Harga</span>
            <span style={styles.navLink}>Hubungi</span>
            <button onClick={() => setCurrentView('login')} style={{...styles.btn, ...styles.btnPrimary}}>
              Log Masuk
            </button>
          </div>
        </div>
      </nav>

      <section style={styles.hero}>
        <div>
          <h1 style={styles.heroTitle}>Sistem Pengurusan Tadika Terbaik di Malaysia</h1>
          <p style={styles.heroSubtitle}>Mudahkan pengurusan tadika anda dengan sistem yang lengkap dan mesra pengguna</p>
          <div style={styles.heroButtons}>
            <button onClick={() => setCurrentView('register')} style={{...styles.btn, ...styles.btnPrimary, padding: '1rem 2rem', fontSize: '1.125rem'}}>
              Daftar Sekarang
            </button>
            <button onClick={() => setCurrentView('login')} style={{...styles.btn, ...styles.btnSecondary, padding: '1rem 2rem', fontSize: '1.125rem'}}>
              Log Masuk
            </button>
          </div>
        </div>
        <div style={styles.heroStats}>
          <div style={styles.statCard}>
            <h3 style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>500+</h3>
            <p>Tadika Berdaftar</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>15,000+</h3>
            <p>Pelajar Aktif</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>2,000+</h3>
            <p>Guru & Staf</p>
          </div>
        </div>
      </section>

      <section style={styles.features}>
        <h2 style={{textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem', color: '#2d3748'}}>
          Ciri-ciri Utama
        </h2>
        <div style={styles.featuresGrid}>
          <div style={styles.featureCard}>
            <Users size={60} style={{color: '#667eea', marginBottom: '1rem'}} />
            <h3 style={{marginBottom: '1rem'}}>Pengurusan Pelajar</h3>
            <p style={{color: '#718096'}}>Urus maklumat pelajar dengan mudah dan teratur</p>
          </div>
          <div style={styles.featureCard}>
            <CreditCard size={60} style={{color: '#667eea', marginBottom: '1rem'}} />
            <h3 style={{marginBottom: '1rem'}}>Sistem Pembayaran</h3>
            <p style={{color: '#718096'}}>Terima bayaran online dengan selamat</p>
          </div>
          <div style={styles.featureCard}>
            <Bell size={60} style={{color: '#667eea', marginBottom: '1rem'}} />
            <h3 style={{marginBottom: '1rem'}}>Komunikasi</h3>
            <p style={{color: '#718096'}}>Hantar pengumuman kepada ibu bapa dengan cepat</p>
          </div>
          <div style={styles.featureCard}>
            <FileText size={60} style={{color: '#667eea', marginBottom: '1rem'}} />
            <h3 style={{marginBottom: '1rem'}}>Laporan Terperinci</h3>
            <p style={{color: '#718096'}}>Jana laporan prestasi dan kewangan</p>
          </div>
        </div>
      </section>

      <section style={styles.pricing}>
        <h2 style={{textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem', color: '#2d3748'}}>
          Pelan Harga
        </h2>
        <div style={styles.pricingGrid}>
          <div style={styles.priceCard}>
            <h3 style={{marginBottom: '1rem'}}>Asas</h3>
            <div style={styles.price}>RM99<span style={{fontSize: '1rem', color: '#718096'}}>/bulan</span></div>
            <ul style={{listStyle: 'none', padding: 0, margin: '2rem 0', textAlign: 'left'}}>
              <li style={{padding: '0.5rem 0'}}>✓ Sehingga 50 pelajar</li>
              <li style={{padding: '0.5rem 0'}}>✓ 5 akaun staf</li>
              <li style={{padding: '0.5rem 0'}}>✓ Pengurusan asas</li>
              <li style={{padding: '0.5rem 0'}}>✓ Sokongan e-mel</li>
            </ul>
            <button style={{...styles.btn, ...styles.btnSecondary, ...styles.btnBlock}}>Pilih Pelan</button>
          </div>
          <div style={{...styles.priceCard, ...styles.priceCardFeatured}}>
            <div style={styles.badge}>POPULAR</div>
            <h3 style={{marginBottom: '1rem'}}>Premium</h3>
            <div style={styles.price}>RM199<span style={{fontSize: '1rem', color: '#718096'}}>/bulan</span></div>
            <ul style={{listStyle: 'none', padding: 0, margin: '2rem 0', textAlign: 'left'}}>
              <li style={{padding: '0.5rem 0'}}>✓ Sehingga 150 pelajar</li>
              <li style={{padding: '0.5rem 0'}}>✓ 15 akaun staf</li>
              <li style={{padding: '0.5rem 0'}}>✓ Pembayaran online</li>
              <li style={{padding: '0.5rem 0'}}>✓ Laporan terperinci</li>
              <li style={{padding: '0.5rem 0'}}>✓ Sokongan 24/7</li>
            </ul>
            <button style={{...styles.btn, ...styles.btnPrimary, ...styles.btnBlock}}>Pilih Pelan</button>
          </div>
          <div style={styles.priceCard}>
            <h3 style={{marginBottom: '1rem'}}>Enterprise</h3>
            <div style={styles.price}>RM399<span style={{fontSize: '1rem', color: '#718096'}}>/bulan</span></div>
            <ul style={{listStyle: 'none', padding: 0, margin: '2rem 0', textAlign: 'left'}}>
              <li style={{padding: '0.5rem 0'}}>✓ Pelajar tanpa had</li>
              <li style={{padding: '0.5rem 0'}}>✓ Staf tanpa had</li>
              <li style={{padding: '0.5rem 0'}}>✓ Semua ciri premium</li>
              <li style={{padding: '0.5rem 0'}}>✓ Latihan percuma</li>
              <li style={{padding: '0.5rem 0'}}>✓ Customization</li>
            </ul>
            <button style={{...styles.btn, ...styles.btnSecondary, ...styles.btnBlock}}>Pilih Pelan</button>
          </div>
        </div>
      </section>
    </div>
  );

  const LoginPage = () => (
    <div style={styles.authPage}>
      <div style={styles.authCard}>
        <h2 style={{fontSize: '2rem', marginBottom: '0.5rem', color: '#2d3748'}}>Log Masuk</h2>
        <p style={{color: '#718096', marginBottom: '2rem'}}>Selamat kembali! Sila log masuk ke akaun anda</p>
        
        <div style={styles.roleSelector}>
          <button 
            style={{...styles.roleBtn, ...(loginData.role === 'teacher' ? styles.roleBtnActive : {})}}
            onClick={() => setLoginData({...loginData, role: 'teacher'})}
          >
            <Users size={20} />
            Guru/Pentadbir
          </button>
          <button 
            style={{...styles.roleBtn, ...(loginData.role === 'parent' ? styles.roleBtnActive : {})}}
            onClick={() => setLoginData({...loginData, role: 'parent'})}
          >
            <User size={20} />
            Ibu Bapa
          </button>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>E-mel</label>
          <div style={styles.inputGroup}>
            <Mail size={20} style={styles.inputIcon} />
            <input
              type="email"
              placeholder="nama@email.com"
              value={loginData.email}
              onChange={(e) => setLoginData({...loginData, email: e.target.value})}
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Kata Laluan</label>
          <div style={styles.inputGroup}>
            <Lock size={20} style={styles.inputIcon} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan kata laluan"
              value={loginData.password}
              onChange={(e) => setLoginData({...loginData, password: e.target.value})}
              style={styles.input}
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              style={{position: 'absolute', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: '#a0aec0'}}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <button onClick={handleLogin} style={{...styles.btn, ...styles.btnPrimary, ...styles.btnBlock}}>
          Log Masuk
        </button>

        <div style={{textAlign: 'center', marginTop: '2rem', color: '#718096'}}>
          <p>Belum ada akaun? <span onClick={() => setCurrentView('register')} style={{color: '#667eea', cursor: 'pointer'}}>Daftar sekarang</span></p>
          <button onClick={() => setCurrentView('landing')} style={{background: 'none', border: 'none', color: '#667eea', cursor: 'pointer', padding: '0.5rem', marginTop: '1rem'}}>
            ← Kembali
          </button>
        </div>
      </div>
    </div>
  );

  const Dashboard = () => (
    <div style={styles.dashboard}>
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <h3 style={styles.logo}>{sidebarOpen ? 'Tadika Ceria' : 'TC'}</h3>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{background: 'none', border: 'none', cursor: 'pointer', color: '#4a5568'}}>
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav style={{padding: '1rem 0'}}>
          {userRole === 'teacher' ? (
            <>
              <button
                style={{...styles.navItem, ...(activeTab === 'dashboard' ? styles.navItemActive : {})}}
                onClick={() => setActiveTab('dashboard')}
              >
                <Home size={20} />
                {sidebarOpen && <span>Dashboard</span>}
              </button>
              <button
                style={{...styles.navItem, ...(activeTab === 'students' ? styles.navItemActive : {})}}
                onClick={() => setActiveTab('students')}
              >
                <Users size={20} />
                {sidebarOpen && <span>Pelajar</span>}
              </button>
              <button
                style={{...styles.navItem, ...(activeTab === 'announcements' ? styles.navItemActive : {})}}
                onClick={() => setActiveTab('announcements')}
              >
                <Bell size={20} />
                {sidebarOpen && <span>Pengumuman</span>}
              </button>
              <button
                style={{...styles.navItem, ...(activeTab === 'finance' ? styles.navItemActive : {})}}
                onClick={() => setActiveTab('finance')}
              >
                <CreditCard size={20} />
                {sidebarOpen && <span>Kewangan</span>}
              </button>
            </>
          ) : (
            <>
              <button
                style={{...styles.navItem, ...(activeTab === 'parentDashboard' ? styles.navItemActive : {})}}
                onClick={() => setActiveTab('parentDashboard')}
              >
                <Home size={20} />
                {sidebarOpen && <span>Dashboard</span>}
              </button>
              <button
                style={{...styles.navItem, ...(activeTab === 'parentPayments' ? styles.navItemActive : {})}}
                onClick={() => setActiveTab('parentPayments')}
              >
                <CreditCard size={20} />
                {sidebarOpen && <span>Pembayaran</span>}
              </button>
            </>
          )}
        </nav>
        <div style={{position: 'absolute', bottom: 0, width: '100%', padding: '1rem', borderTop: '1px solid #e2e8f0'}}>
          <button onClick={handleLogout} style={{...styles.navItem, color: '#e53e3e'}}>
            <LogOut size={20} />
            {sidebarOpen && <span>Log Keluar</span>}
          </button>
        </div>
      </div>

      <div style={styles.content}>
        {activeTab === 'dashboard' && userRole === 'teacher' && (
          <div>
            <div style={styles.dashboardHeader}>
              <h2 style={{fontSize: '2rem', color: '#2d3748', marginBottom: '0.5rem'}}>Dashboard</h2>
              <p style={{color: '#718096'}}>Selamat datang kembali, Cikgu Aminah!</p>
            </div>

            <div style={styles.statsGrid}>
              <div style={{...styles.statCardDashboard, ...styles.gradient1}}>
                <div style={{background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '12px'}}>
                  <Users size={24} />
                </div>
                <div>
                  <h3 style={{fontSize: '2rem'}}>{students.length}</h3>
                  <p style={{opacity: 0.9}}>Jumlah Pelajar</p>
                </div>
              </div>
              <div style={{...styles.statCardDashboard, ...styles.gradient2}}>
                <div style={{background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '12px'}}>
                  <Users size={24} />
                </div>
                <div>
                  <h3 style={{fontSize: '2rem'}}>8</h3>
                  <p style={{opacity: 0.9}}>Jumlah Staf</p>
                </div>
              </div>
              <div style={{...styles.statCardDashboard, ...styles.gradient3}}>
                <div style={{background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '12px'}}>
                  <DollarSign size={24} />
                </div>
                <div>
                  <h3 style={{fontSize: '2rem'}}>RM12,400</h3>
                  <p style={{opacity: 0.9}}>Kutipan Bulan Ini</p>
                </div>
              </div>
              <div style={{...styles.statCardDashboard, ...styles.gradient4}}>
                <div style={{background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '12px'}}>
                  <Activity size={24} />
                </div>
                <div>
                  <h3 style={{fontSize: '2rem'}}>95%</h3>
                  <p style={{opacity: 0.9}}>Kadar Kehadiran</p>
                </div>
              </div>
            </div>

            <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginTop: '2rem'}}>
              <div style={{background: 'white', borderRadius: '15px', padding: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.05)'}}>
                <h3 style={{marginBottom: '1.5rem', color: '#2d3748'}}>Pengumuman Terkini</h3>
                {announcements.map(announcement => (
                  <div key={announcement.id} style={{padding: '1rem', borderLeft: '3px solid #667eea', background: '#f7fafc', borderRadius: '8px', marginBottom: '1rem'}}>
                    <span style={{
                      display: 'inline-block',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      marginBottom: '0.5rem',
                      background: announcement.priority === 'high' ? '#fed7d7' : announcement.priority === 'medium' ? '#feebc8' : '#e6fffa',
                      color: announcement.priority === 'high' ? '#c53030' : announcement.priority === 'medium' ? '#c05621' : '#234e52',
                    }}>
                      {announcement.priority === 'high' ? 'Penting' : announcement.priority === 'medium' ? 'Sederhana' : 'Biasa'}
                    </span>
                    <h4 style={{marginBottom: '0.5rem', color: '#2d3748'}}>{announcement.title}</h4>
                    <p style={{color: '#718096', marginBottom: '0.5rem'}}>{announcement.content}</p>
                    <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#a0aec0'}}>
                      <span>{announcement.date}</span>
                      <span>{announcement.author}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{background: 'white', borderRadius: '15px', padding: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.05)'}}>
                <h3 style={{marginBottom: '1.5rem', color: '#2d3748'}}>Tindakan Pantas</h3>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                  <button onClick={() => openModal('addStudent')} style={{padding: '1rem', border: '2px solid #e2e8f0', borderRadius: '10px', background: 'white', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'}}>
                    <UserPlus size={24} color="#667eea" />
                    <span>Tambah Pelajar</span>
                  </button>
                  <button style={{padding: '1rem', border: '2px solid #e2e8f0', borderRadius: '10px', background: 'white', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'}}>
                    <Bell size={24} color="#667eea" />
                    <span>Pengumuman</span>
                  </button>
                  <button style={{padding: '1rem', border: '2px solid #e2e8f0', borderRadius: '10px', background: 'white', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'}}>
                    <FileText size={24} color="#667eea" />
                    <span>Jana Laporan</span>
                  </button>
                  <button style={{padding: '1rem', border: '2px solid #e2e8f0', borderRadius: '10px', background: 'white', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'}}>
                    <Settings size={24} color="#667eea" />
                    <span>Tetapan</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
              <div>
                <h2 style={{fontSize: '2rem', color: '#2d3748'}}>Pengurusan Pelajar</h2>
                <p style={{color: '#718096', marginTop: '0.25rem'}}>Urus maklumat pelajar tadika</p>
              </div>
              <button onClick={() => openModal('addStudent')} style={{...styles.btn, ...styles.btnPrimary}}>
                <Plus size={20} />
                Tambah Pelajar
              </button>
            </div>

            <div style={{background: 'white', borderRadius: '15px', padding: '1.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center'}}>
              <div style={{flex: 1, position: 'relative'}}>
                <Search size={20} style={{position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#a0aec0'}} />
                <input
                  type="text"
                  placeholder="Cari nama pelajar..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '1rem'}}
                />
              </div>
              <select style={{padding: '0.75rem 1rem', border: '2px solid #e2e8f0', borderRadius: '10px', background: 'white', cursor: 'pointer'}}>
                <option>Semua Kelas</option>
                <option>Bijak</option>
                <option>Cerdas</option>
                <option>Pintar</option>
              </select>
              <button style={{...styles.btn, ...styles.btnSecondary}}>
                <Filter size={20} />
                Tapis
              </button>
            </div>

            <div style={{background: 'white', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)'}}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Nama</th>
                    <th style={styles.th}>Umur</th>
                    <th style={styles.th}>Kelas</th>
                    <th style={styles.th}>Nama Ibu Bapa</th>
                    <th style={styles.th}>Telefon</th>
                    <th style={styles.th}>Status Yuran</th>
                    <th style={styles.th}>Tindakan</th>
                  </tr>
                </thead>
                <tbody>
                  {students.filter(student => 
                    student.name.toLowerCase().includes(searchTerm.toLowerCase())
                  ).map(student => (
                    <tr key={student.id}>
                      <td style={styles.td}>
                        <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                          <div style={{width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'}}>
                            {student.name.charAt(0)}
                          </div>
                          <div>
                            <p style={{fontWeight: 500, color: '#2d3748'}}>{student.name}</p>
                            <p style={{fontSize: '0.875rem', color: '#718096'}}>{student.parentEmail}</p>
                          </div>
                        </div>
                      </td>
                      <td style={styles.td}>{student.age} tahun</td>
                      <td style={styles.td}>
                        <span style={{padding: '0.25rem 0.75rem', background: '#edf2f7', borderRadius: '20px', fontSize: '0.875rem', color: '#4a5568'}}>
                          {student.class}
                        </span>
                      </td>
                      <td style={styles.td}>{student.parent}</td>
                      <td style={styles.td}>{student.parentPhone}</td>
                      <td style={styles.td}>
                        <span style={{
                          padding: '0.25rem 0.75rem',
                          borderRadius: '20px',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          background: student.fees.paid ? '#c6f6d5' : '#feebc8',
                          color: student.fees.paid ? '#22543d' : '#c05621',
                        }}>
                          {student.fees.paid ? 'Dibayar' : 'Tertunggak'}
                        </span>
                      </td>
                      <td style={styles.td}>
                        <div style={{display: 'flex', gap: '0.5rem'}}>
                          <button style={{padding: '0.5rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer'}}>
                            <Eye size={16} />
                          </button>
                          <button style={{padding: '0.5rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer'}}>
                            <Edit2 size={16} />
                          </button>
                          <button style={{padding: '0.5rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer', color: '#e53e3e'}}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'parentDashboard' && userRole === 'parent' && (
          <div>
            <div style={styles.dashboardHeader}>
              <h2 style={{fontSize: '2rem', color: '#2d3748', marginBottom: '0.5rem'}}>Dashboard Ibu Bapa</h2>
              <p style={{color: '#718096'}}>Selamat datang, Encik Razak!</p>
            </div>

            <div style={{background: 'white', borderRadius: '15px', padding: '1.5rem', display: 'flex', gap: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '2rem'}}>
              <div style={{width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 'bold'}}>
                AH
              </div>
              <div>
                <h3 style={{color: '#2d3748', marginBottom: '0.5rem'}}>Ahmad Hakim</h3>
                <p style={{color: '#718096', marginBottom: '1rem'}}>Kelas: Bijak | Umur: 5 tahun</p>
                <div style={{display: 'flex', gap: '2rem'}}>
                  <div>
                    <span style={{fontSize: '0.875rem', color: '#718096'}}>Kehadiran</span>
                    <p style={{fontSize: '1.125rem', fontWeight: 'bold', color: '#2d3748'}}>95%</p>
                  </div>
                  <div>
                    <span style={{fontSize: '0.875rem', color: '#718096'}}>Status Yuran</span>
                    <p><span style={{padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.875rem', fontWeight: 500, background: '#c6f6d5', color: '#22543d'}}>Dibayar</span></p>
                  </div>
                </div>
              </div>
            </div>

            <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem'}}>
              <div style={{background: 'white', borderRadius: '15px', padding: '1.5rem'}}>
                <h3 style={{marginBottom: '1.5rem', color: '#2d3748'}}>Pengumuman Terkini</h3>
                {announcements.map(announcement => (
                  <div key={announcement.id} style={{padding: '1rem', borderLeft: '3px solid #667eea', background: '#f7fafc', borderRadius: '8px', marginBottom: '1rem'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem'}}>
                      <h4 style={{color: '#2d3748'}}>{announcement.title}</h4>
                      {announcement.priority === 'high' && (
                        <span style={{padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', background: '#fed7d7', color: '#c53030'}}>
                          Penting
                        </span>
                      )}
                    </div>
                    <p style={{color: '#718096'}}>{announcement.content}</p>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.875rem', color: '#a0aec0'}}>
                      <span>{announcement.date}</span>
                      <span>{announcement.author}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{background: 'white', borderRadius: '15px', padding: '1.5rem'}}>
                <h3 style={{marginBottom: '1.5rem', color: '#2d3748'}}>Pembayaran Tertunggak</h3>
                <div style={{border: '2px solid #fed7d7', borderRadius: '10px', padding: '1rem', background: '#fff5f5'}}>
                  <h4 style={{color: '#c53030', marginBottom: '0.5rem'}}>Yuran Bulanan Disember</h4>
                  <p style={{color: '#742a2a', fontSize: '0.875rem'}}>Tarikh Akhir: 5 Disember 2024</p>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem'}}>
                    <span style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#c53030'}}>RM400</span>
                    <button style={{...styles.btn, ...styles.btnPrimary}}>Bayar Sekarang</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Modal
  const Modal = () => {
    if (!showModal) return null;

    return (
      <div style={styles.modal} onClick={closeModal}>
        <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
          <button onClick={closeModal} style={{position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: '#718096'}}>
            <X size={20} />
          </button>
          
          {modalType === 'addStudent' && (
            <div>
              <h3 style={{marginBottom: '1.5rem', color: '#2d3748'}}>Tambah Pelajar Baru</h3>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Nama Penuh</label>
                  <input
                    type="text"
                    placeholder="Nama pelajar"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    style={{width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '1rem'}}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Umur</label>
                  <select
                    value={formData.age || ''}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                    style={{width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '1rem'}}
                  >
                    <option value="">Pilih umur</option>
                    <option value="4">4 tahun</option>
                    <option value="5">5 tahun</option>
                    <option value="6">6 tahun</option>
                  </select>
                </div>
              </div>

              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Kelas</label>
                  <select
                    value={formData.class || ''}
                    onChange={(e) => setFormData({...formData, class: e.target.value})}
                    style={{width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '1rem'}}
                  >
                    <option value="">Pilih kelas</option>
                    <option value="Bijak">Bijak</option>
                    <option value="Cerdas">Cerdas</option>
                    <option value="Pintar">Pintar</option>
                  </select>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Tarikh Pendaftaran</label>
                  <input
                    type="date"
                    value={formData.registrationDate || ''}
                    onChange={(e) => setFormData({...formData, registrationDate: e.target.value})}
                    style={{width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '1rem'}}
                  />
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Nama Ibu/Bapa</label>
                <input
                  type="text"
                  placeholder="Nama penjaga"
                  value={formData.parent || ''}
                  onChange={(e) => setFormData({...formData, parent: e.target.value})}
                  style={{width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '1rem'}}
                />
              </div>

              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>No. Telefon</label>
                  <input
                    type="tel"
                    placeholder="01X-XXXXXXXX"
                    value={formData.parentPhone || ''}
                    onChange={(e) => setFormData({...formData, parentPhone: e.target.value})}
                    style={{width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '1rem'}}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>E-mel</label>
                  <input
                    type="email"
                    placeholder="email@gmail.com"
                    value={formData.parentEmail || ''}
                    onChange={(e) => setFormData({...formData, parentEmail: e.target.value})}
                    style={{width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '1rem'}}
                  />
                </div>
              </div>

              <div style={{display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem'}}>
                <button onClick={closeModal} style={{...styles.btn, ...styles.btnSecondary}}>Batal</button>
                <button onClick={handleAddStudent} style={{...styles.btn, ...styles.btnPrimary}}>Tambah Pelajar</button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Main Render
  return (
    <div style={styles.container}>
      {currentView === 'landing' && <LandingPage />}
      {currentView === 'login' && <LoginPage />}
      {currentView === 'dashboard' && <Dashboard />}
      <Modal />
    </div>
  );
};

export default SistemTadika;