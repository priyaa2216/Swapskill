import React, { useState, useEffect, useCallback, useMemo } from 'react';

// --- 1. Pure Front-End Setup & Mock Data ---

// Mock lucide-react icons (Essential for the UI)
const Icon = ({ name, className }) => {
  const icons = {
    Home: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    User: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    MessageCircle: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m21 15-3.5-3.5a2 2 0 0 0-2.2-.5H9c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h9.3a2 2 0 0 0 2.2-.5L21 15Z"/><path d="M15.25 15.25 18 18"/></svg>,
    Star: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    Check: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12"/></svg>,
    X: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>,
    LogIn: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></svg>,
    Mail: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
    Lock: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    Search: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
    MapPin: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
    Award: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m15.4 17.5 1.2-1.8"/><path d="m13.4 16.5 1.2-1.8"/><path d="M12 22v-8"/><path d="M22 17.2c-.4-2.8-2.6-5.1-5.4-5.5.3-.3.4-.6.4-1.2 0-1.3-3.2-3-8-3s-8 1.7-8 3c0 .5.1.9.4 1.2C4.6 12 2.4 14.3 2 17.2"/><path d="M18.8 17.5a6 6 0 0 0-1.8-1.5 5 5 0 0 0-4-1 5 5 0 0 0-4 1 6 6 0 0 0-1.8 1.5"/><path d="M12 6a3 3 0 0 1 3 3c0 1-.3 1.5-.7 1.8"/><path d="M12 6a3 3 0 0 0-3 3c0 1 .3 1.5.7 1.8"/></svg>,
    PlusCircle: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>,
    Clock: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    Settings: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.22a2 2 0 0 1-1.4 1.4L4.85 6.33a2 2 0 0 0-2.3 2.2l.22 1.4c.57.8.84 1.7.84 2.6v.22a2 2 0 0 1-1.4 1.4l-1.4.22a2 2 0 0 0-2 2h.22a2 2 0 0 1 1.4 1.4l.22 1.4a2 2 0 0 0 2.2 2.3l1.4-.22a2 2 0 0 1 1.4 1.4v.22a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.22a2 2 0 0 1 1.4-1.4l1.4-.22a2 2 0 0 0 2.2-2.3l-.22-1.4a2 2 0 0 1 1.4-1.4v-.22a2 2 0 0 0-2-2h-.22a2 2 0 0 1-1.4-1.4l-.22-1.4a2 2 0 0 0-2.3-2.2l-1.4.22a2 2 0 0 1-1.4-1.4V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>,
    Calendar: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>,
  };
  return icons[name] || <span className={className}>[?]</span>;
};

// Mock data remains for UI presentation
const mockProfiles = [
  { id: 1, name: 'Alice Johnson', rating: 4.8, location: 'Virtual', offers: 'Advanced Python', seeks: 'Conversational Japanese', bio: 'Seasoned data scientist looking to pick up a new language in my free time.', avatar: 'https://placehold.co/100x100/A0DCFF/000?text=AJ' },
  { id: 2, name: 'Ben Smith', rating: 4.5, location: 'Local (SF)', offers: 'Basic Guitar Lessons', seeks: 'Resume Writing', bio: 'Musician by trade, trying to improve my professional job application skills.', avatar: 'https://placehold.co/100x100/FFB8A0/000?text=BS' },
  { id: 3, name: 'Carly Reyes', rating: 5.0, location: 'Virtual', offers: 'Figma Design', seeks: 'Social Media Strategy', bio: 'UX/UI expert offering modern design training for growth hacking tips.', avatar: 'https://placehold.co/100x100/A0FFC3/000?text=CR' },
];

const mockSwaps = [
  { id: 101, partner: 'Mark Mentor', status: 'Scheduled', skillOffer: 'Figma Basics', skillSeek: 'SEO Optimization', date: 'Oct 28', time: '10:00 AM' },
  { id: 102, partner: 'Jane Learner', status: 'Pending', skillOffer: 'Intro to Spanish', skillSeek: 'Photoshop Editing', date: 'Oct 30', time: '2:00 PM' },
  { id: 103, partner: 'Alex Coder', status: 'Completed', skillOffer: 'Python Tutoring', skillSeek: 'Guitar Chords', date: 'Sep 15', time: '5:00 PM' },
];

// --- 2. Shared UI Components (Simulates NavBar.jsx) ---

const Header = ({ isLoggedIn, navigateTo, onLogout }) => (
  <header className="bg-indigo-700 shadow-xl sticky top-0 z-10">
    <div className="container mx-auto px-4 py-4 flex justify-between items-center max-w-7xl">
      <h1 onClick={() => navigateTo('home')} className="text-3xl font-extrabold text-white cursor-pointer select-none tracking-wider">
        Swap<span className="text-blue-300">Skill</span>
      </h1>
      {isLoggedIn ? (
        <nav className="flex space-x-4 md:space-x-6 items-center">
          <button onClick={() => navigateTo('home')} className="text-indigo-200 hover:text-white transition hidden sm:flex items-center font-medium">
            <Icon name="Home" className="w-5 h-5 mr-1" /> Home
          </button>
          <button onClick={() => navigateTo('sessions')} className="text-indigo-200 hover:text-white transition hidden sm:flex items-center font-medium">
            <Icon name="Calendar" className="w-5 h-5 mr-1" /> Sessions
          </button>
          <button onClick={() => navigateTo('profile')} className="p-2 bg-blue-500 hover:bg-blue-400 rounded-full text-white shadow-lg transition transform hover:scale-105">
            <Icon name="User" className="w-6 h-6" />
          </button>
          <button onClick={onLogout} className="text-red-300 hover:text-red-100 text-sm hidden md:flex items-center font-medium transition">
            <Icon name="LogIn" className="w-5 h-5 inline-block rotate-180 mr-1" /> Logout
          </button>
        </nav>
      ) : (
        <div className="space-x-3">
          <button onClick={() => navigateTo('login')} className="px-4 py-2 text-sm text-indigo-200 font-semibold rounded-lg hover:bg-indigo-600 transition">
            Log In
          </button>
          <button onClick={() => navigateTo('signup')} className="px-4 py-2 text-sm bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition">
            Sign Up
          </button>
        </div>
      )}
    </div>
  </header>
);

const Footer = ({ isLoggedIn, navigateTo }) => (
  <footer className="bg-white border-t border-gray-200 fixed bottom-0 left-0 right-0 z-10 md:hidden shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
    {isLoggedIn && (
      <nav className="flex justify-around items-center h-16">
        <NavItem name="Home" page="home" navigateTo={navigateTo} />
        <NavItem name="Sessions" page="sessions" navigateTo={navigateTo} />
        <NavItem name="Profile" page="profile" navigateTo={navigateTo} />
      </nav>
    )}
  </footer>
);

const NavItem = ({ name, page, navigateTo }) => (
  <button
    onClick={() => navigateTo(page)}
    className="flex flex-col items-center text-xs text-gray-600 hover:text-indigo-600 transition p-2"
  >
    <Icon name={page === 'home' ? 'Home' : page === 'sessions' ? 'Calendar' : 'User'} className="w-6 h-6" />
    <span className="mt-1 font-medium">{name}</span>
  </button>
);

const SkillCard = ({ profile }) => (
  <div className="bg-white p-6 rounded-2xl shadow-xl transition duration-300 border border-gray-100 flex flex-col justify-between transform hover:-translate-y-1">
    <div>
      <div className="flex items-center space-x-4 mb-4 border-b pb-4">
        <img src={profile.avatar} alt={profile.name} className="w-14 h-14 rounded-full object-cover border-3 border-blue-500 shadow-md" />
        <div>
          <h3 className="text-xl font-extrabold text-gray-900">{profile.name}</h3>
          <p className="text-sm text-gray-500 flex items-center">
            <Icon name="Star" className="w-4 h-4 text-yellow-500 mr-1 fill-yellow-500" /> {profile.rating.toFixed(1)} Rating
          </p>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
          <p className="text-xs font-bold text-green-700 mb-1 flex items-center">
            <Icon name="Award" className="w-4 h-4 mr-2 text-green-500" /> Offering Skill
          </p>
          <p className="font-semibold text-gray-800">{profile.offers}</p>
        </div>

        <div className="p-3 bg-indigo-50 rounded-lg border border-indigo-200">
          <p className="text-xs font-bold text-indigo-700 mb-1 flex items-center">
            <Icon name="Search" className="w-4 h-4 mr-2 text-indigo-500" /> Seeking Skill
          </p>
          <p className="font-semibold text-gray-800">{profile.seeks}</p>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-4 h-12 overflow-hidden text-ellipsis line-clamp-2">{profile.bio}</p>

      <p className="text-xs text-gray-500 flex items-center pt-2 border-t border-gray-100">
        <Icon name="MapPin" className="w-4 h-4 mr-1 text-indigo-400" /> {profile.location}
      </p>
    </div>

    {/* Placeholder button - no action required for frontend only */}
    <button
      className="mt-6 w-full py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition transform active:scale-95"
    >
      Propose Swap (Front-end Only)
    </button>
  </div>
);


// --- 3. Page Components ---

// Simulates LoginPage.jsx and SignUpPage.jsx
const AuthPages = ({ navigateTo, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock successful login/signup and navigate to home
    onLogin();
    navigateTo('home');
  };

  const PageContent = useMemo(() => {
    if (isLogin) {
      return (
        <>
          <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-2">Login to SwapSkill</h2>
          <p className="text-center text-gray-500 mb-8">Start exchanging skills today.</p>
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block">
              <span className="text-gray-700 font-medium flex items-center mb-1"><Icon name="Mail" className="w-5 h-5 mr-2 text-indigo-500" /> Email Address</span>
              <input
                type="email"
                required
                className="block w-full rounded-xl border-gray-300 shadow-inner focus:border-indigo-500 focus:ring-indigo-500 p-3 border transition"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="block">
              <span className="text-gray-700 font-medium flex items-center mb-1"><Icon name="Lock" className="w-5 h-5 mr-2 text-indigo-500" /> Password</span>
              <input
                type="password"
                required
                className="block w-full rounded-xl border-gray-300 shadow-inner focus:border-indigo-500 focus:ring-indigo-500 p-3 border transition"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition transform active:scale-95"
            >
              Log In
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            New to SwapSkill? <button type="button" onClick={() => setIsLogin(false)} className="text-indigo-600 font-semibold hover:text-indigo-800 transition">Create an Account</button>
          </p>
        </>
      );
    } else {
      return (
        <>
          <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-2">Join SwapSkill</h2>
          <p className="text-center text-gray-500 mb-8">Set up your profile and start swapping skills.</p>
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block">
              <span className="text-gray-700 font-medium mb-1 block">Full Name</span>
              <input type="text" required className="block w-full rounded-xl border-gray-300 shadow-inner focus:border-indigo-500 focus:ring-indigo-500 p-3 border transition" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="block">
              <span className="text-gray-700 font-medium flex items-center mb-1"><Icon name="Mail" className="w-5 h-5 mr-2 text-indigo-500" /> Email Address</span>
              <input type="email" required className="block w-full rounded-xl border-gray-300 shadow-inner focus:border-indigo-500 focus:ring-indigo-500 p-3 border transition" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label className="block">
              <span className="text-gray-700 font-medium flex items-center mb-1"><Icon name="Lock" className="w-5 h-5 mr-2 text-indigo-500" /> Password</span>
              <input type="password" required className="block w-full rounded-xl border-gray-300 shadow-inner focus:border-indigo-500 focus:ring-indigo-500 p-3 border transition" placeholder="********" value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>
            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition transform active:scale-95"
            >
              Create Account
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            Already have an account? <button type="button" onClick={() => setIsLogin(true)} className="text-indigo-600 font-semibold hover:text-indigo-800 transition">Log In</button>
          </p>
        </>
      );
    }
  }, [isLogin, email, password, name, navigateTo, onLogin]);

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4 bg-gray-50">
      <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
        {PageContent}
      </div>
    </div>
  );
};

// Simulates Home.jsx (contains SearchBar, Filters, and SkillCards components)
const HomePage = ({ profiles }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [proficiencyFilter, setProficiencyFilter] = useState('All');
  const [ratingFilter, setRatingFilter] = useState(0);

  // Mock filtering logic
  const filteredProfiles = useMemo(() => {
    return profiles.filter(profile => {
      const searchMatch = profile.offers.toLowerCase().includes(searchTerm.toLowerCase()) ||
        profile.seeks.toLowerCase().includes(searchTerm.toLowerCase()) ||
        profile.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      const locationMatch = locationFilter === 'All' || profile.location.includes(locationFilter);
      const ratingMatch = profile.rating >= ratingFilter;
      // Proficiency filter is mocked and not implemented based on mock data structure
      return searchMatch && locationMatch && ratingMatch;
    });
  }, [profiles, searchTerm, locationFilter, ratingFilter]);

  return (
    <main className="container mx-auto px-4 py-10 max-w-7xl">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-8 tracking-tight">Discover Skills to Swap</h2>

      {/* 3.1 SearchBar & Filters Section */}
      <div className="bg-white p-6 rounded-2xl shadow-xl mb-10 border border-gray-100">
        {/* SearchBar */}
        <div className="flex items-center space-x-3 mb-6 border border-gray-300 rounded-xl p-3 shadow-inner bg-gray-50">
          <Icon name="Search" className="w-6 h-6 text-indigo-500" />
          <input
            type="text"
            placeholder="Search for a skill (e.g., 'Python' or 'Photography')"
            className="w-full text-lg p-1 focus:outline-none bg-gray-50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <label className="block">
            <span className="text-gray-700 font-semibold block mb-1">Location</span>
            <select
              className="w-full rounded-xl border-gray-300 shadow-sm p-3 border focus:ring-indigo-500 focus:border-indigo-500 transition"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            >
              <option value="All">All Locations</option>
              <option value="Virtual">Virtual Only</option>
              <option value="Local">Local In-Person</option>
            </select>
          </label>

          <label className="block">
            <span className="text-gray-700 font-semibold block mb-1">Proficiency</span>
            <select
              className="w-full rounded-xl border-gray-300 shadow-sm p-3 border focus:ring-indigo-500 focus:border-indigo-500 transition"
              value={proficiencyFilter}
              onChange={(e) => setProficiencyFilter(e.target.value)}
            >
              <option value="All">Any Level</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Expert">Expert</option>
            </select>
          </label>

          <label className="block col-span-2 md:col-span-1">
            <span className="text-gray-700 font-semibold block mb-1">Min. Rating ({ratingFilter}.0)</span>
            <input
              type="range"
              min="0"
              max="5"
              step="1"
              value={ratingFilter}
              onChange={(e) => setRatingFilter(parseInt(e.target.value))}
              className="w-full h-10 appearance-none bg-gray-200 rounded-lg cursor-pointer range-lg accent-indigo-600 transition"
            />
          </label>

          <button
            onClick={() => {
              setSearchTerm('');
              setLocationFilter('All');
              setProficiencyFilter('All');
              setRatingFilter(0);
            }}
            className="col-span-2 md:col-span-1 self-end py-3 px-4 bg-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-300 transition transform active:scale-95"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* 3.2 Skill Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20 md:mb-0">
        {filteredProfiles.length > 0 ? (
          filteredProfiles.map(profile => (
            <SkillCard key={profile.id} profile={profile} />
          ))
        ) : (
          <div className="col-span-full text-center py-16 bg-gray-100 rounded-2xl text-gray-500 shadow-inner">
            <Icon name="Search" className="w-12 h-12 mx-auto mb-3 text-indigo-400" />
            <p className="text-xl font-bold">No skills found matching your filters.</p>
          </div>
        )}
      </div>
    </main>
  );
};

// Simulates Sessions.jsx (contains Scheduled, Pending, Completed components)
const SessionsPage = () => {
  const [sessions] = useState(mockSwaps);
  const [activeTab, setActiveTab] = useState('Scheduled');

  const filteredSessions = sessions.filter(s => s.status === activeTab);

  const statusColors = {
    Pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    Scheduled: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    Completed: 'bg-green-100 text-green-800 border-green-300',
  };

  return (
    <main className="container mx-auto px-4 py-10 max-w-4xl">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-8 tracking-tight">My Skill Swap Sessions</h2>

      {/* Tab Navigation (Simulates Sessions components: Scheduled, Pending, Completed) */}
      <div className="flex space-x-2 bg-gray-200 rounded-xl p-1 mb-8 shadow-inner">
        {['Scheduled', 'Pending', 'Completed'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 px-4 text-sm font-bold rounded-xl transition ${activeTab === tab ? 'bg-white text-indigo-600 shadow-md border-b-2 border-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}
          >
            {tab}
            {tab === 'Pending' && sessions.filter(s => s.status === 'Pending').length > 0 && (
              <span className="ml-2 inline-flex items-center justify-center px-2 py-0.5 text-xs font-extrabold leading-none text-red-100 bg-red-600 rounded-full">
                {sessions.filter(s => s.status === 'Pending').length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Session List */}
      <div className="space-y-6 mb-20 md:mb-0">
        {filteredSessions.length > 0 ? (
          filteredSessions.map(session => (
            <div key={session.id} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex justify-between items-start mb-4 border-b pb-4">
                <h3 className="text-xl font-extrabold text-gray-800">{session.partner}</h3>
                <span className={`text-xs font-extrabold px-4 py-1.5 rounded-full border ${statusColors[session.status]}`}>
                  {session.status}
                </span>
              </div>

              <p className="text-md text-gray-700 mb-2 flex items-center">
                <Icon name="Award" className="w-5 h-5 inline mr-2 text-green-600" /> Teaching: <span className="font-semibold ml-1">{session.skillOffer}</span>
              </p>
              <p className="text-md text-gray-700 mb-4 flex items-center">
                <Icon name="Search" className="w-5 h-5 inline mr-2 text-indigo-600" /> Learning: <span className="font-semibold ml-1">{session.skillSeek}</span>
              </p>

              <div className="flex items-center text-sm text-gray-500 mb-4 bg-gray-50 p-3 rounded-lg border border-gray-200">
                <Icon name="Clock" className="w-4 h-4 mr-2" />
                <span>Scheduled for {session.date} at {session.time}</span>
              </div>

              {/* Action Buttons are placeholders only */}
              <div className="flex space-x-3 pt-4 border-t border-gray-100">
                {session.status === 'Scheduled' && (
                  <button className="flex items-center text-sm px-5 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-xl transition">
                    <Icon name="MessageCircle" className="w-5 h-5 mr-1" /> View Details
                  </button>
                )}
                {session.status === 'Pending' && (
                  <button className="flex items-center text-sm px-5 py-2.5 bg-green-500 text-white font-semibold rounded-xl transition">
                    Review Request
                  </button>
                )}
                {session.status === 'Completed' && (
                  <p className="text-md text-gray-500 flex items-center">
                    <Icon name="Star" className="w-5 h-5 mr-1 text-yellow-500 fill-yellow-500" /> Completed
                  </p>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-16 bg-gray-100 rounded-2xl text-gray-500 shadow-inner">
            <Icon name="Calendar" className="w-12 h-12 mx-auto mb-3 text-indigo-400" />
            <p className="text-xl font-bold">No {activeTab} sessions yet.</p>
          </div>
        )}
      </div>
    </main>
  );
};

// Simulates Profile.jsx (contains SkillList component)
const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  // Profile state is local and persists across edits until reload
  const [profileData, setProfileData] = useState({
    name: 'Current User',
    bio: 'Software engineer who loves photography and wants to learn to cook vegetarian meals. Available virtually evenings and weekends.',
    location: 'Virtual Only',
    offers: ['React/JS (Expert)', 'Project Management (Intermediate)'],
    seeks: ['Vegetarian Cooking (Beginner)', 'Landscape Photography (Intermediate)'],
    rating: 4.9,
    userId: 'user-mock-123',
  });
  const [newSkillOffer, setNewSkillOffer] = useState('');
  const [newSkillSeek, setNewSkillSeek] = useState('');

  const handleSave = () => {
    // Frontend only: Log the saved state and exit editing
    console.log('Profile Saved (Frontend Mock):', profileData);
    setIsEditing(false);
  };

  const handleAddSkill = (type) => {
    const input = type === 'offers' ? newSkillOffer : newSkillSeek;
    const setter = type === 'offers' ? setNewSkillOffer : setNewSkillSeek;
    const currentList = type === 'offers' ? profileData.offers : profileData.seeks;

    if (input.trim()) {
      if (!currentList.includes(input.trim())) {
        const updatedList = [...currentList, input.trim()];
        setProfileData({ ...profileData, [type]: updatedList });
      }
      setter('');
    }
  };

  const handleRemoveSkill = (type, skill) => {
    const currentList = type === 'offers' ? profileData.offers : profileData.seeks;
    const updatedList = currentList.filter(s => s !== skill);
    setProfileData({ ...profileData, [type]: updatedList });
  };


  const SkillList = ({ title, type, skills }) => {
    const skillListClass = type === 'offers' ? 'bg-green-50 text-green-700 border-green-300' : 'bg-indigo-50 text-indigo-700 border-indigo-300';

    return (
      <div className={`p-5 rounded-xl border ${skillListClass} shadow-inner`}>
        <h4 className="text-lg font-bold mb-3 flex items-center">
          <Icon name={type === 'offers' ? 'Award' : 'Search'} className={`w-5 h-5 mr-2 ${type === 'offers' ? 'text-green-600' : 'text-indigo-600'}`} />
          {title}
        </h4>
        <ul className="space-y-2">
          {skills.map((skill, index) => (
            <li key={index} className="flex justify-between items-center text-gray-800 font-medium bg-white p-2 rounded-lg shadow-sm">
              <span>{skill}</span>
              {isEditing && (
                <button
                  onClick={() => handleRemoveSkill(type, skill)}
                  className="text-red-500 hover:text-red-700 transition p-1"
                  aria-label={`Remove ${skill}`}
                >
                  <Icon name="X" className="w-4 h-4" />
                </button>
              )}
            </li>
          ))}
        </ul>

        {isEditing && (
          <div className="mt-4 flex space-x-2">
            <input
              type="text"
              placeholder={`Add new ${title.toLowerCase().split(' ')[0]}...`}
              value={type === 'offers' ? newSkillOffer : newSkillSeek}
              onChange={(e) => (type === 'offers' ? setNewSkillOffer(e.target.value) : setNewSkillSeek(e.target.value))}
              className="flex-grow p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSkill(type);
                }
              }}
            />
            <button
              onClick={() => handleAddSkill(type)}
              className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 transition shadow-md"
              aria-label={`Add skill to ${title}`}
            >
              <Icon name="PlusCircle" className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    );
  };


  return (
    <main className="container mx-auto px-4 py-10 max-w-4xl">
      <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 mb-8">
        <div className="flex justify-between items-start border-b pb-6 mb-6">
          <div className="flex items-center space-x-5">
            <img src="https://placehold.co/100x100/3B82F6/fff?text=YOU" alt="User Avatar" className="w-16 h-16 rounded-full object-cover border-4 border-indigo-500 shadow-md" />
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">{profileData.name}</h2>
              <p className="text-sm text-gray-500 flex items-center">
                <Icon name="Star" className="w-4 h-4 text-yellow-500 mr-1 fill-yellow-500" /> {profileData.rating.toFixed(1)} Average Rating
              </p>
            </div>
          </div>
          <button
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className={`px-6 py-2 text-sm font-bold rounded-xl transition transform active:scale-95 shadow-md ${isEditing ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-indigo-500 hover:bg-indigo-600 text-white'}`}
          >
            {isEditing ? (
              <span className="flex items-center"><Icon name="Check" className="w-4 h-4 mr-2" /> Save Profile</span>
            ) : (
              <span className="flex items-center"><Icon name="Settings" className="w-4 h-4 mr-2" /> Edit Profile</span>
            )}
          </button>
        </div>

        {/* User ID - Mandatory for multi-user apps */}
        <div className="text-sm text-gray-500 mb-6 bg-gray-100 p-3 rounded-lg border border-gray-200">
            <span className="font-semibold text-gray-700 block">Your Unique User ID (For Swapping):</span>
            <code className="select-all block mt-1 text-indigo-700 font-mono text-xs">{profileData.userId}</code>
        </div>


        {/* Bio and Location */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-2">About Me</h3>
          {isEditing ? (
            <textarea
              value={profileData.bio}
              onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg shadow-inner focus:ring-indigo-500 focus:border-indigo-500 min-h-[100px]"
            />
          ) : (
            <p className="text-gray-600">{profileData.bio}</p>
          )}

          <p className="text-sm text-gray-500 mt-3 flex items-center">
            <Icon name="MapPin" className="w-4 h-4 mr-1 text-indigo-400" /> Location Preference: <span className="font-semibold ml-1 text-gray-700">{profileData.location}</span>
          </p>
        </div>

        {/* Skill Lists */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SkillList title="Skills I Offer" type="offers" skills={profileData.offers} />
          <SkillList title="Skills I Seek" type="seeks" skills={profileData.seeks} />
        </div>
      </div>
      <div className="h-20 md:h-0" /> {/* Spacer for mobile footer */}
    </main>
  );
};


// --- 4. Main App Component (App.jsx) ---

const PAGE_MAP = {
  login: (props) => <AuthPages navigateTo={props.navigateTo} onLogin={props.onLogin} isLogin={true} />,
  signup: (props) => <AuthPages navigateTo={props.navigateTo} onLogin={props.onLogin} isLogin={false} />,
  home: (props) => <HomePage profiles={mockProfiles} />,
  sessions: (props) => <SessionsPage />,
  profile: (props) => <ProfilePage />,
};

const App = () => {
  // Use 'login' as the initial page if not logged in
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('login');

  // Helper function for navigation (used in Header, Footer, and Auth pages)
  const navigateTo = useCallback((page) => {
    if (page === 'login' || page === 'signup' || isLoggedIn) {
      setCurrentPage(page);
    } else {
      setCurrentPage('login');
    }
  }, [isLoggedIn]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('login');
  };


  const renderPage = () => {
    // If user is not logged in and tries to access a protected page, redirect to login
    if (!isLoggedIn && currentPage !== 'login' && currentPage !== 'signup') {
      return <AuthPages navigateTo={navigateTo} onLogin={handleLogin} isLogin={true} />;
    }

    const PageComponent = PAGE_MAP[currentPage];
    if (PageComponent) {
        return PageComponent({ navigateTo, onLogin: handleLogin });
    }
    return <HomePage profiles={mockProfiles} />; // Default to Home
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased">
      <Header isLoggedIn={isLoggedIn} navigateTo={navigateTo} onLogout={handleLogout} />
      <div className="pb-16 md:pb-0"> {/* Padding for mobile footer */}
          {renderPage()}
      </div>
      <Footer isLoggedIn={isLoggedIn} navigateTo={navigateTo} />
    </div>
  );
};

export default App;