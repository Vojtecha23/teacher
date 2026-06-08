import React, { useState, useEffect, useRef } from 'react';

const TEACHERS_DATA = [
    { name: "Mgr. Pavel Bárta", subject: "Odborné předměty", score: 4.8 },
    { name: "Mgr. Iva Jílková", subject: "Teoretické vyučování", score: 4.7 },
    { name: "Arnošt Jäger", subject: "Zástupce ředitele pro odborný výcvik", score: 4.6 },
    { name: "Mgr. Šárka Fibikarová", subject: "Zástupkyně ředitele H618", score: 4.5 },
    { name: "Mgr. Jakub Lattenberg", subject: "Zástupce pro teor. vyučování", score: 4.5 },
    { name: "Tomáš Hobzík", subject: "Odborný výcvik", score: 4.4 },
    { name: "Bc. Jiří Veselý", subject: "Vedoucí odloučeného pracoviště", score: 4.4 },
    { name: "Luděk Dušek", subject: "Odborné předměty", score: 4.3 },
    { name: "Ing. Jakub Klázar", subject: "Teoretické vyučování", score: 4.3 },
    { name: "Ing. Bronislav Gazda", subject: "Zástupce ředitele H59", score: 4.2 },
    { name: "Ing. Milan Fink", subject: "Odborné předměty", score: 4.2 },
    { name: "Mgr. Jan Matějec", subject: "Teoretické vyučování", score: 4.2 },
    { name: "Ing. Jaroslav Beran", subject: "Odborné předměty", score: 4.1 },
    { name: "Ing. Simona Jindová", subject: "Teoretické vyučování", score: 4.1 },
    { name: "Ing. Ladislav Řezníček", subject: "Odborné předměty", score: 4.1 },
    { name: "Oldřich Beneš", subject: "Odborný výcvik", score: 4.0 },
    { name: "Mgr. Martin Kádrle", subject: "Teoretické vyučování", score: 4.0 },
    { name: "Ing. Vladimír Beránek", subject: "Odborné předměty", score: 3.9 },
    { name: "Mgr. Jaroslav Kabrhel", subject: "Teoretické vyučování", score: 3.9 },
    { name: "Václav Klázar", subject: "Odborný výcvik", score: 3.9 },
    { name: "Mgr. Lenka Horáková", subject: "Teoretické vyučování", score: 3.8 },
    { name: "Ing. Jaroslav Havel", subject: "Odborný výcvik", score: 3.8 },
    { name: "Josef Morávek", subject: "Vedoucí odborného výcviku", score: 3.8 },
    { name: "Martin Fišer", subject: "Odborný výcvik", score: 3.7 },
    { name: "Milan Jandera", subject: "Odborný výcvik", score: 3.6 },
    { name: "Jan Kafka", subject: "Odborný výcvik", score: 3.5 },
    { name: "Ing. Horst Anders", subject: "Odborné předměty", score: 3.1 }
];

const INITIAL_MESSAGES = [
    { id: 1, author: "Anonym #42", text: "Kdo se učil na zítřejší odborný předměty? 💀", isOwn: false, type: 'text' },
    { id: 2, author: "Anonym #18", text: "Já se na to vykašlal, prý bude jen zkoušet u tabule.", isOwn: false, type: 'text' },
    { id: 3, author: "Meme Lord", url: "https://placehold.co/300x200/121212/e50000?text=Kdy%C5%BE+otev%C5%99e+t%C5%99%C3%ADdnici\n+a+jede+podle+data", isOwn: false, type: 'image' }
];

const GLOBAL_STYLES = `
:root {
    --primary-color: #e50000;
    --primary-hover: #ff3333;
    --dark-color: #080808;
    --light-color: #1a1a1a;
    --text-color: #b3b3b3;
    --title-color: #ffffff;
    --gray-color: #777777;
    --gold-color: #ffd700;
    --bg-color: #121212;
    --card-bg: #1e1e1e;
    --border-color: #2a2a2a;
    --shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
    --glow: 0 0 10px rgba(229, 0, 0, 0.4);
    --transition: all 0.3s ease;
}
* { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; }
body { background: var(--bg-color); color: var(--text-color); line-height: 1.6; min-height: 100vh; overflow-x: hidden; }
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: var(--bg-color); }
::-webkit-scrollbar-thumb { background: var(--border-color); border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: var(--primary-color); }

.app-container { display: flex; flex-direction: column; min-height: 100vh; }
nav { background-color: var(--dark-color); padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 15px rgba(0,0,0,0.8); position: sticky; top: 0; z-index: 1000; border-bottom: 1px solid var(--border-color); }
.logo { display: flex; align-items: center; gap: 15px; color: var(--title-color); text-decoration: none; font-size: 1.5rem; font-weight: 700; cursor: pointer; }
.logo-hexagon { width: 40px; height: 45px; background-color: var(--primary-color); clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%); display: flex; justify-content: center; align-items: center; color: white; font-weight: 900; font-size: 24px; text-shadow: 2px 2px 4px rgba(0,0,0,0.5); }
.nav-links { display: flex; list-style: none; gap: 10px; margin: 0; padding: 0; }
.nav-links li { cursor: pointer; color: var(--gray-color); font-weight: 600; transition: var(--transition); padding: 8px 16px; border-radius: 8px; display: flex; align-items: center; gap: 8px; }
.nav-links li:hover, .nav-links li.active { background-color: rgba(229, 0, 0, 0.1); color: var(--primary-color); }
.nav-links li.active { border-bottom: 2px solid var(--primary-color); border-radius: 8px 8px 0 0; }
.hamburger { display: none; color: var(--text-color); font-size: 1.5rem; cursor: pointer; }

main { flex: 1; padding: 2rem; max-width: 1400px; margin: 0 auto; width: 100%; animation: fadeIn 0.4s ease forwards; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
.page-header { margin-bottom: 2rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem; }
.page-header h1 { color: var(--title-color); font-size: 2rem; display: flex; align-items: center; gap: 15px; margin-bottom: 0.5rem; }

.dashboard-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 2rem; }
.card { background: var(--card-bg); border-radius: 12px; padding: 1.5rem; box-shadow: var(--shadow); border: 1px solid var(--border-color); position: relative; overflow: hidden; display: flex; flex-direction: column; height: 100%; }
.card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: var(--primary-color); opacity: 0.8; }
.clickable-card { cursor: pointer; transition: var(--transition); }
.clickable-card:hover { transform: translateY(-5px); border-color: var(--primary-color); box-shadow: var(--glow); }
.card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem; }
.card-title { font-size: 1.25rem; font-weight: 600; color: var(--title-color); display: flex; align-items: center; gap: 12px; margin: 0; }
.card-action { margin-top: auto; text-align: right; color: var(--primary-color); font-weight: 600; font-size: 0.9rem; padding-top: 1rem; }

.teacher-list { display: flex; flex-direction: column; gap: 1rem; }
.teacher-item { display: flex; align-items: center; justify-content: space-between; padding: 1rem; background: var(--light-color); border-radius: 8px; border: 1px solid var(--border-color); transition: var(--transition); }
.teacher-item:hover { border-color: var(--primary-color); background: #252525; }
.teacher-info { display: flex; align-items: center; gap: 15px; }
.teacher-avatar { width: 50px; height: 50px; border-radius: 12px; background: linear-gradient(135deg, #2a2a2a, #1a1a1a); color: var(--title-color); border: 1px solid var(--border-color); display: flex; justify-content: center; align-items: center; font-size: 1.2rem; font-weight: 700; flex-shrink: 0; }
.teacher-name { font-weight: 600; font-size: 1.1rem; color: var(--title-color); }
.teacher-subject { font-size: 0.85rem; color: var(--gray-color); }
.rating-stars { color: var(--gold-color); font-size: 1.1rem; display: flex; align-items: center; gap: 5px; white-space: nowrap; }
.rating-score { font-weight: 700; color: var(--title-color); }

.form-group { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }
select, textarea, input { padding: 12px; border: 1px solid var(--border-color); background-color: var(--dark-color); color: var(--title-color); border-radius: 8px; font-family: inherit; transition: var(--transition); }
select:focus, textarea:focus, input:focus { outline: none; border-color: var(--primary-color); box-shadow: var(--glow); }
textarea { resize: vertical; min-height: 120px; }

.btn { background-color: var(--primary-color); color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600; transition: var(--transition); display: inline-flex; align-items: center; justify-content: center; gap: 8px; font-size: 1rem;}
.btn:hover { background-color: var(--primary-hover); transform: translateY(-2px); }
.btn-outline { background: transparent; border: 1px solid var(--primary-color); color: var(--primary-color); }
.btn-outline:hover { background: rgba(229,0,0,0.1); }

/* Chat */
.chat-app { display: grid; grid-template-columns: 250px 1fr; height: 600px; background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 12px; overflow: hidden; }
.chat-sidebar { background: var(--dark-color); border-right: 1px solid var(--border-color); padding: 1rem; display: flex; flex-direction: column; gap: 10px; }
.chat-channel { padding: 10px; border-radius: 8px; cursor: pointer; color: var(--gray-color); display: flex; align-items: center; gap: 10px; transition: var(--transition); }
.chat-channel:hover, .chat-channel.active { background: rgba(229,0,0,0.1); color: var(--primary-color); font-weight: 600; }
.chat-main { display: flex; flex-direction: column; height: 100%; }
.chat-header { padding: 1rem; border-bottom: 1px solid var(--border-color); background: var(--card-bg); font-weight: 600; color: var(--title-color); }
.chat-messages { flex: 1; padding: 1.5rem; overflow-y: auto; background-color: var(--bg-color); display: flex; flex-direction: column; gap: 15px; }
.message { background: var(--light-color); color: var(--text-color); padding: 12px 16px; border-radius: 12px; border-bottom-left-radius: 0; max-width: 70%; border: 1px solid var(--border-color); align-self: flex-start; }
.message.own { background: rgba(229,0,0,0.1); border-color: rgba(229,0,0,0.3); align-self: flex-end; border-radius: 12px; border-bottom-right-radius: 0; }
.message-author { font-size: 0.75rem; color: var(--gray-color); margin-bottom: 4px; font-weight: 600; }
.chat-input-area { padding: 1rem; background: var(--card-bg); border-top: 1px solid var(--border-color); display: flex; gap: 10px; align-items: center; }
.chat-input-area input { flex: 1; border-radius: 20px; padding: 12px 20px; }
.icon-btn { background: none; border: none; color: var(--gray-color); font-size: 1.2rem; cursor: pointer; padding: 10px; transition: var(--transition); border-radius: 50%; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; }
.icon-btn:hover { color: var(--primary-color); background: rgba(229,0,0,0.1); }

/* Vting & Others */
.voting-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; }
.voting-category { background: var(--light-color); padding: 1.5rem; border-radius: 12px; border: 1px solid var(--border-color); }
.voting-category h3 { color: var(--primary-color); margin-bottom: 1rem; font-size: 1.1rem; }
.rules-content { background: var(--card-bg); padding: 3rem; border-radius: 12px; border: 1px solid var(--border-color); max-width: 800px; margin: 0 auto; }
.rules-list { margin: 2rem 0; list-style: none; padding: 0; }
.rules-list li { margin-bottom: 1.5rem; padding: 1.5rem; background: var(--light-color); border-radius: 8px; border-left: 4px solid var(--primary-color); }
.rules-list h3 { color: var(--title-color); margin-bottom: 5px; }
.star-rating-input { display: flex; flex-direction: row-reverse; justify-content: flex-end; gap: 5px; }
.star-rating-input input { display: none; }
.star-rating-input label { cursor: pointer; font-size: 2rem; color: #444; transition: color 0.2s; }
.star-rating-input label:hover, .star-rating-input label:hover ~ label, .star-rating-input input:checked ~ label { color: var(--gold-color); }
footer { background-color: var(--dark-color); color: var(--gray-color); border-top: 1px solid var(--border-color); text-align: center; padding: 2rem; margin-top: auto; }

/* Overlays */
.overlay-screen { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: var(--bg-color); z-index: 9999; display: flex; flex-direction: column; justify-content: center; align-items: center; transition: opacity 0.6s ease, visibility 0.6s ease; }
.overlay-screen.hidden { opacity: 0; visibility: hidden; }
.auth-screen { z-index: 9998; }
.pulse-logo { transform: scale(2); animation: pulse 1.5s infinite; margin-bottom: 2rem;}
@keyframes pulse { 0% { transform: scale(1.5); box-shadow: 0 0 0 0 rgba(229, 0, 0, 0.7); } 70% { transform: scale(1.8); box-shadow: 0 0 30px 15px rgba(229, 0, 0, 0); } 100% { transform: scale(1.5); box-shadow: 0 0 0 0 rgba(229, 0, 0, 0); } }
.auth-card { background: var(--card-bg); padding: 3rem; border-radius: 12px; border: 1px solid var(--border-color); box-shadow: var(--shadow); width: 90%; max-width: 400px; text-align: center; animation: slideUp 0.5s ease forwards; }
@keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
.auth-input { width: 100%; padding: 14px; margin: 20px 0; border: 1px solid var(--border-color); background: var(--dark-color); color: var(--text-color); border-radius: 8px; font-size: 1rem; transition: var(--transition); }
.auth-input:focus { border-color: var(--primary-color); outline: none; box-shadow: var(--glow); }
.user-badge { display: flex; align-items: center; gap: 10px; background: var(--bg-color); padding: 6px 16px; border-radius: 20px; border: 1px solid var(--border-color); font-size: 0.9rem; font-weight: 600; color: var(--text-color); }

@media (max-width: 768px) {
    .nav-links { display: none; flex-direction: column; position: absolute; top: 70px; left: 0; width: 100%; background: var(--dark-color); border-bottom: 1px solid var(--border-color); padding: 1rem; }
    .nav-links.show { display: flex; }
    .hamburger { display: block; }
    .chat-app { grid-template-columns: 1fr; }
    .chat-sidebar { display: none; }
}
`;

export default function App() {
    // Stavy aplikace
    const [isLoading, setIsLoading] = useState(true);
    const [currentUser, setCurrentUser] = useState(null);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [searchQuery, setSearchQuery] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    // Chat state
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [newMessage, setNewMessage] = useState('');
    const chatEndRef = useRef(null);

    // Formulářové stavy
    const [reviewSuccess, setReviewSuccess] = useState(false);
    const [voteSuccess, setVoteSuccess] = useState(false);

    // Efekt po načtení - skrytí loading obrazovky
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    // Automatický scroll chatu dolů
    useEffect(() => {
        if (activeTab === 'chat' && chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, activeTab]);

    const handleLoginCustom = (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const input = document.getElementById('username-input');
        const name = input.value.trim();
        if (name) {
            setCurrentUser(name);
        } else {
            input.style.borderColor = 'var(--primary-color)';
            setTimeout(() => input.style.borderColor = 'var(--border-color)', 1000);
        }
    };

    const handleLoginAnon = () => {
        const randomId = Math.floor(Math.random() * 9000) + 1000;
        setCurrentUser(`Anonym #${randomId}`);
    };

    const handleLogout = () => {
        setCurrentUser(null);
        setActiveTab('dashboard');
    };

    const handleSendMessage = (e) => {
        if (e) e.preventDefault();
        if (newMessage.trim()) {
            setMessages([...messages, {
                id: Date.now(),
                author: currentUser,
                text: newMessage.trim(),
                isOwn: true,
                type: 'text'
            }]);
            setNewMessage('');
        }
    };

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        setReviewSuccess(true);
        setTimeout(() => setReviewSuccess(false), 3000);
        e.target.reset();
    };

    const handleVoteSubmit = (e) => {
        e.preventDefault();
        setVoteSuccess(true);
        setTimeout(() => {
            setVoteSuccess(false);
            setActiveTab('dashboard');
        }, 2000);
    };

    const renderStars = (score) => {
        let stars = [];
        for (let i = 1; i <= 5; i++) {
            if (score >= i) stars.push(<i key={i} className="fas fa-star"></i>);
            else if (score >= i - 0.5) stars.push(<i key={i} className="fas fa-star-half-alt"></i>);
            else stars.push(<i key={i} className="far fa-star"></i>);
        }
        return stars;
    };

    const filteredTeachers = TEACHERS_DATA.filter(t => 
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        t.subject.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const sortedTeachersAlpha = [...TEACHERS_DATA].sort((a,b) => a.name.localeCompare(b.name, 'cs'));

    return (
        <div className="app-container">
            {/* Vložení fontů a ikon */}
            <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet" />
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
            <style dangerouslySetInnerHTML={{ __html: GLOBAL_STYLES }} />

            {/* Loading Screen */}
            <div className={`overlay-screen ${!isLoading ? 'hidden' : ''}`}>
                <div className="logo-hexagon pulse-logo">T</div>
                <h2 style={{ color: 'var(--title-color)', letterSpacing: '2px' }}>TEACHER CONTROL</h2>
                <p style={{ color: 'var(--gray-color)', marginTop: '10px', fontSize: '0.9rem' }}>Načítání anonymní sítě SPŠ Trutnov...</p>
            </div>

            {/* Přihlašovací brána (Zobrazí se po loadingu pokud není user) */}
            <div className={`overlay-screen auth-screen ${(!isLoading && !currentUser) ? '' : 'hidden'}`}>
                <div className="auth-card">
                    <div className="logo-hexagon" style={{ margin: '0 auto 20px auto', width: '60px', height: '65px', fontSize: '32px' }}>T</div>
                    <h2 style={{ color: 'var(--title-color)', marginBottom: '10px' }}>Vstup do portálu</h2>
                    <p style={{ color: 'var(--gray-color)', fontSize: '0.9rem', marginBottom: '20px' }}>Zvol si přezdívku nebo pokračuj zcela anonymně.</p>
                    
                    <form onSubmit={handleLoginCustom}>
                        <input type="text" id="username-input" className="auth-input" placeholder="Tvoje přezdívka..." />
                        <button type="submit" className="btn" style={{ width: '100%', marginBottom: '10px' }}>
                            <i className="fas fa-sign-in-alt"></i> Vstoupit se jménem
                        </button>
                    </form>
                    
                    <div style={{ margin: '15px 0', color: 'var(--gray-color)', fontSize: '0.8rem' }}>NEBO</div>
                    <button className="btn btn-outline" style={{ width: '100%' }} onClick={handleLoginAnon}>
                        <i className="fas fa-user-secret"></i> Pokračovat Anonymně
                    </button>
                </div>
            </div>

            {/* Hlavní aplikace */}
            <nav>
                <div className="logo" onClick={() => setActiveTab('dashboard')}>
                    <div className="logo-hexagon">T</div>
                    Teacher Control
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    {currentUser && (
                        <div className="user-badge">
                            <i className="fas fa-user-circle" style={{ color: 'var(--primary-color)', fontSize: '1.2rem' }}></i>
                            <span>{currentUser}</span>
                            <button onClick={handleLogout} title="Odhlásit se" style={{ background: 'none', border: 'none', color: 'var(--gray-color)', cursor: 'pointer', marginLeft: '8px' }}>
                                <i className="fas fa-sign-out-alt"></i>
                            </button>
                        </div>
                    )}
                    <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <i className="fas fa-bars"></i>
                    </div>
                </div>

                <ul className={`nav-links ${isMenuOpen ? 'show' : ''}`}>
                    <li className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => {setActiveTab('dashboard'); setIsMenuOpen(false);}}><i className="fas fa-home"></i> Nástěnka</li>
                    <li className={activeTab === 'rating' ? 'active' : ''} onClick={() => {setActiveTab('rating'); setIsMenuOpen(false);}}><i className="fas fa-star"></i> Hodnocení</li>
                    <li className={activeTab === 'chat' ? 'active' : ''} onClick={() => {setActiveTab('chat'); setIsMenuOpen(false);}}><i className="fas fa-comments"></i> Drbárna</li>
                    <li className={activeTab === 'voting' ? 'active' : ''} onClick={() => {setActiveTab('voting'); setIsMenuOpen(false);}}><i className="fas fa-trophy"></i> Hlasování</li>
                    <li className={activeTab === 'rules' ? 'active' : ''} onClick={() => {setActiveTab('rules'); setIsMenuOpen(false);}}><i className="fas fa-gavel"></i> Pravidla</li>
                </ul>
            </nav>

            <main key={activeTab}>
                {}
                {activeTab === 'dashboard' && (
                    <div className="view-section">
                        <div className="page-header">
                            <h1><i className="fas fa-chart-pie" style={{ color: 'var(--primary-color)' }}></i> Přehled (SPŠ Trutnov)</h1>
                            <p style={{ color: 'var(--gray-color)' }}>Vítej v anonymním systému pro hodnocení výuky.</p>
                        </div>

                        <div className="dashboard-grid">
                            <div className="card clickable-card" onClick={() => setActiveTab('rating')}>
                                <div className="card-header">
                                    <h2 className="card-title"><i className="fas fa-list-ol" style={{ color: 'var(--primary-color)' }}></i> Top Učitelé</h2>
                                </div>
                                <div className="teacher-list">
                                    {TEACHERS_DATA.slice(0, 3).map((t, index) => (
                                        <div key={index} className="teacher-item" style={{ border: 'none', padding: '0.5rem 0' }}>
                                            <div className="teacher-info">
                                                <div className="teacher-avatar" style={{ width: '40px', height: '40px' }}>{index + 1}</div>
                                                <div><div className="teacher-name">{t.name}</div></div>
                                            </div>
                                            <div className="rating-stars"><i className="fas fa-star"></i> {t.score}</div>
                                        </div>
                                    ))}
                                </div>
                                <div className="card-action">Otevřít kompletní žebříček <i className="fas fa-arrow-right"></i></div>
                            </div>

                            <div className="card clickable-card" onClick={() => setActiveTab('chat')}>
                                <div className="card-header">
                                    <h2 className="card-title"><i className="fas fa-comment-dots" style={{ color: 'var(--primary-color)' }}></i> Drbárna - Živě</h2>
                                    <span style={{ background: 'rgba(229,0,0,0.2)', color: 'var(--primary-color)', padding: '2px 8px', borderRadius: '10px', fontSize: '0.8rem', fontWeight: 'bold' }}>+3 nové zprávy</span>
                                </div>
                                <div style={{ background: 'var(--bg-color)', padding: '10px', borderRadius: '8px', fontStyle: 'italic', color: 'var(--gray-color)', marginBottom: '10px' }}>
                                    "Zítra se píše z odborných, bacha na to!" - Anonym
                                </div>
                                <div style={{ background: 'var(--bg-color)', padding: '10px', borderRadius: '8px', fontStyle: 'italic', color: 'var(--gray-color)' }}>
                                    "Dneska má Gazda dobrou náladu." - Anonym 2
                                </div>
                                <div className="card-action">Vstoupit do chatu <i className="fas fa-arrow-right"></i></div>
                            </div>

                            <div className="card clickable-card" onClick={() => setActiveTab('voting')}>
                                <div className="card-header">
                                    <h2 className="card-title"><i className="fas fa-vote-yea" style={{ color: 'var(--primary-color)' }}></i> Půlroční Hlasování</h2>
                                </div>
                                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                                    <i className="fas fa-calendar-check" style={{ fontSize: '3rem', color: 'var(--gray-color)', marginBottom: '1rem' }}></i>
                                    <h3 style={{ color: 'var(--title-color)' }}>Zimní semestr je otevřen!</h3>
                                    <p style={{ color: 'var(--gray-color)', fontSize: '0.9rem' }}>Rozhodni o nejlepším výkladu, nejférovějším známkování a dalších kategoriích.</p>
                                </div>
                                <div className="card-action">Odevzdat své hlasy <i className="fas fa-arrow-right"></i></div>
                            </div>
                        </div>
                    </div>
                )}

                {}
                {activeTab === 'rating' && (
                    <div className="view-section">
                        <div className="page-header">
                            <h1><i className="fas fa-star" style={{ color: 'var(--primary-color)' }}></i> Hodnocení & Recenze</h1>
                            <p style={{ color: 'var(--gray-color)' }}>Kompletní žebříček pedagogů SPŠ Trutnov a možnost napsat anonymní recenzi.</p>
                        </div>
                        
                        <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                            <div className="card">
                                <div className="card-header">
                                    <h2 className="card-title">Celkové pořadí</h2>
                                    <input type="text" placeholder="Hledat učitele..." style={{ padding: '6px 12px', width: '150px' }} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                                </div>
                                <div className="teacher-list">
                                    {filteredTeachers.map((t, index) => {
                                        const trueRank = TEACHERS_DATA.indexOf(t) + 1;
                                        return (
                                            <div key={index} className="teacher-item">
                                                <div className="teacher-info">
                                                    <div className="teacher-avatar">{trueRank}</div>
                                                    <div>
                                                        <div className="teacher-name">{t.name}</div>
                                                        <div className="teacher-subject">{t.subject}</div>
                                                    </div>
                                                </div>
                                                <div className="rating-stars">
                                                    {renderStars(t.score)}
                                                    <span className="rating-score">{t.score.toFixed(1)}</span>
                                                </div>
                                            </div>
                                        )
                                    })}
                                    {filteredTeachers.length === 0 && <div style={{ padding: '20px', textAlign: 'center', color: 'var(--gray-color)' }}>Nikdo takový tu zřejmě neučí.</div>}
                                </div>
                            </div>

                            <div className="card" style={{ height: 'fit-content' }}>
                                <div className="card-header">
                                    <h2 className="card-title"><i className="fas fa-pen" style={{ color: 'var(--primary-color)' }}></i> Napsat Recenzi</h2>
                                </div>
                                <form onSubmit={handleReviewSubmit}>
                                    <div className="form-group">
                                        <label>Vyber učitele:</label>
                                        <select required>
                                            <option value="">-- Zvolte učitele --</option>
                                            {sortedTeachersAlpha.map((t, i) => <option key={i} value={t.name}>{t.name}</option>)}
                                        </select>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label>Hvězdičkové hodnocení:</label>
                                        <div className="star-rating-input">
                                            <input type="radio" id="s5" name="rate" value="5" /><label htmlFor="s5"><i className="fas fa-star"></i></label>
                                            <input type="radio" id="s4" name="rate" value="4" /><label htmlFor="s4"><i className="fas fa-star"></i></label>
                                            <input type="radio" id="s3" name="rate" value="3" /><label htmlFor="s3"><i className="fas fa-star"></i></label>
                                            <input type="radio" id="s2" name="rate" value="2" /><label htmlFor="s2"><i className="fas fa-star"></i></label>
                                            <input type="radio" id="s1" name="rate" value="1" required /><label htmlFor="s1"><i className="fas fa-star"></i></label>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Slovní zhodnocení (Pozitiva / Negativa):</label>
                                        <textarea placeholder="Buďte objektivní a slušní. Jak hodnotíte přístup, styl výuky, zkoušení?" required></textarea>
                                    </div>

                                    <button type="submit" className="btn" style={{ width: '100%' }}><i className="fas fa-paper-plane"></i> Odeslat anonymně</button>
                                </form>
                                {reviewSuccess && (
                                    <div style={{ marginTop: '15px', padding: '15px', background: 'rgba(0, 255, 0, 0.1)', borderLeft: '4px solid #00ff00', borderRadius: '4px' }}>
                                        <strong>Úspěch!</strong> Recenze byla zaznamenána do systému.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {}
                {activeTab === 'chat' && (
                    <div className="view-section">
                        <div className="page-header">
                            <h1><i className="fas fa-comments" style={{ color: 'var(--primary-color)' }}></i> Drbárna</h1>
                            <p style={{ color: 'var(--gray-color)' }}>Anonymní chatovací místnosti pro studenty.</p>
                        </div>
                        
                        <div className="chat-app">
                            <div className="chat-sidebar">
                                <h3 style={{ color: 'var(--title-color)', padding: '10px', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Místnosti</h3>
                                <div className="chat-channel active"><i className="fas fa-hashtag"></i> general</div>
                                <div className="chat-channel"><i className="fas fa-hashtag"></i> testy-a-ukoly</div>
                                <div className="chat-channel"><i className="fas fa-image"></i> meme-zóna</div>
                                <div style={{ marginTop: 'auto', padding: '10px', borderTop: '1px solid var(--border-color)' }}>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--gray-color)', textAlign: 'center' }}>
                                        Tvá identita: <strong style={{color: 'var(--title-color)'}}>{currentUser}</strong>
                                    </p>
                                </div>
                            </div>
                            
                            <div className="chat-main">
                                <div className="chat-header"># general</div>
                                <div className="chat-messages">
                                    {messages.map((msg) => (
                                        <div key={msg.id} className={`message ${msg.isOwn ? 'own' : ''}`} style={msg.type === 'image' ? {background: 'transparent', border: 'none', padding: 0} : {}}>
                                            <div className="message-author" style={msg.isOwn ? {color: 'var(--primary-color)'} : {}}>{msg.author}</div>
                                            {msg.type === 'text' ? msg.text : <img src={msg.url} alt="Meme" style={{ borderRadius: '12px', border: '1px solid var(--border-color)', maxWidth: '100%' }} />}
                                        </div>
                                    ))}
                                    <div ref={chatEndRef} />
                                </div>
                                <form className="chat-input-area" onSubmit={handleSendMessage}>
                                    <button type="button" className="icon-btn" title="Přidat Meme"><i className="fas fa-image"></i></button>
                                    <input type="text" placeholder="Napiš zprávu do #general..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)} />
                                    <button type="submit" className="icon-btn" style={{ color: 'var(--primary-color)' }}><i className="fas fa-paper-plane"></i></button>
                                </form>
                            </div>
                        </div>
                    </div>
                )}

                {}
                {activeTab === 'voting' && (
                    <div className="view-section">
                        <div className="page-header">
                            <h1><i className="fas fa-trophy" style={{ color: 'var(--primary-color)' }}></i> Hlasování: Zimní Semestr</h1>
                            <p style={{ color: 'var(--gray-color)' }}>Vyberte vítěze v následujících kategoriích. Každý má pouze 1 hlas na kategorii!</p>
                        </div>
                        <form onSubmit={handleVoteSubmit}>
                            <div className="voting-grid">
                                {['Nejlepší výklad látky', 'Nejférovější známkování', 'Nejlepší hlášky'].map((cat, i) => (
                                    <div key={i} className="voting-category">
                                        <h3><i className={['fas fa-chalkboard-teacher', 'fas fa-balance-scale', 'fas fa-theater-masks'][i]}></i> {cat}</h3>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--gray-color)', marginBottom: '10px' }}>
                                            {['Kdo dokáže látku vysvětlit tak, že ji pochopí každý?', 'Kdo dává známky přesně podle toho, co umíte?', 'S kým je v hodině největší sranda?'][i]}
                                        </p>
                                        <select style={{ width: '100%' }} required>
                                            <option value="">-- Zvolte učitele --</option>
                                            {sortedTeachersAlpha.map((t, idx) => <option key={idx} value={t.name}>{t.name}</option>)}
                                        </select>
                                    </div>
                                ))}
                            </div>
                            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                                <button type="submit" className="btn" style={{ fontSize: '1.2rem', padding: '15px 40px' }}><i className="fas fa-check-circle"></i> Odeslat všechny hlasy</button>
                                {voteSuccess && <div style={{ marginTop: '15px', color: '#00ff00', fontWeight: 'bold' }}>Hlasy byly úspěšně uloženy!</div>}
                            </div>
                        </form>
                    </div>
                )}

                {activeTab === 'rules' && (
                    <div className="view-section">
                        <div className="page-header" style={{ textAlign: 'center' }}>
                            <div className="logo-hexagon" style={{ margin: '0 auto 15px auto', transform: 'scale(1.5)' }}>T</div>
                            <h1>Podmínky Používání portálu</h1>
                        </div>
                        <div className="rules-content">
                            <p style={{ textAlign: 'center', color: 'var(--gray-color)', fontSize: '1.1rem' }}>
                                Aby projekt <strong>Teacher Control</strong> fungoval správně a smysluplně, všichni uživatelé se zavazují dodržovat 4 základní pilíře.
                            </p>
                            <ul className="rules-list">
                                <li><h3>1. Slušně</h3><p style={{ color: 'var(--gray-color)' }}>Žádné vulgární výrazy, nadávky nebo osobní útoky. Hodnoť konstruktivně.</p></li>
                                <li><h3>2. Spořádaně</h3><p style={{ color: 'var(--gray-color)' }}>Nespamuj drbárnu, neodesílej stejné recenze vícekrát. Udržujme zde pořádek.</p></li>
                                <li><h3>3. Úcta</h3><p style={{ color: 'var(--gray-color)' }}>Pamatuj, že na druhé straně je člověk. Cílem je zpětná vazba, ne kyberšikana.</p></li>
                                <li><h3>4. Anonymně</h3><p style={{ color: 'var(--gray-color)' }}>Chráníme tvou identitu. Nepiš svá skutečná jména do veřejných prostorů.</p></li>
                            </ul>
                            <div style={{ textAlign: 'center' }}>
                                <button className="btn" onClick={() => setActiveTab('dashboard')}><i className="fas fa-check"></i> Přečteno a souhlasím, zpět na nástěnku</button>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <footer>
                <p>&copy; 2026 Teacher Control | Vytvořili: Synáč, Hanák, Žák</p>
                <p style={{ fontSize: '0.8rem', marginTop: '5px', opacity: 0.5 }}>Projekt zaměřený na hodnocení učitelů. Všechna data slouží k interním účelům SPŠ Trutnov.</p>
            </footer>
        </div>
    );
}