import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const AuthContext = createContext();
const API_URL = 'http://localhost:5001/api';

const INITIAL_CLIENT_PROJECTS = [
  {
    id: 'proj-001',
    name: 'Enterprise Web Redesign & AI Integration',
    status: 'In Progress',
    currentStage: 'DEVELOPMENT',
    progress: 65,
    startDate: '2026-07-15',
    targetDate: '2026-09-01',
    company: 'Apex Digital Solutions',
    teamMembers: ['Vedant Agnihotri (Lead)', 'Aarav Sharma (Frontend)', 'Priya Nair (AI Pipeline)'],
    timeline: [
      { id: 'disc', stage: 'DISCOVERY', status: 'completed', date: 'Jul 20' },
      { id: 'des', stage: 'DESIGN', status: 'completed', date: 'Aug 02' },
      { id: 'dev', stage: 'DEVELOPMENT', status: 'active', date: 'In Progress (65%)' },
      { id: 'test', stage: 'TESTING', status: 'pending', date: 'Est. Aug 22' },
      { id: 'dep', stage: 'DEPLOYMENT', status: 'pending', date: 'Est. Sep 01' },
    ],
    tasks: [
      { id: 't1', title: 'Figma Design System Tokens', completed: true },
      { id: 't2', title: 'React 19 Light-First Architecture', completed: true },
      { id: 't3', title: 'Python RAG Endpoint Binding', completed: false },
      { id: 't4', title: 'Core Web Vitals Performance Audit', completed: false },
    ],
    messages: [
      { id: 'm1', sender: 'Zephyrix Engineering', text: 'Design milestone approved. Frontend component build is underway.', time: 'Aug 05, 10:30 AM' },
      { id: 'm2', sender: 'You', text: 'Looks great! Can we ensure offline support is enabled?', time: 'Aug 05, 11:15 AM' },
      { id: 'm3', sender: 'Zephyrix Engineering', text: 'Yes, offline ServiceWorker caching is being integrated.', time: 'Aug 05, 02:00 PM' },
    ],
    documents: [
      { id: 'd1', title: 'Project Scoping & Architecture RFC.pdf', size: '2.4 MB', date: 'Jul 16' },
      { id: 'd2', title: 'Figma Production Tokens & Asset Spec.pdf', size: '14.8 MB', date: 'Aug 02' },
    ],
    notes: 'Focusing on clean, light-first editorial UX and sub-100ms API response times.',
  },
  {
    id: 'proj-002',
    name: 'Smart Document Parsing Pipeline',
    status: 'Testing & QA',
    currentStage: 'TESTING',
    progress: 88,
    startDate: '2026-06-01',
    targetDate: '2026-08-15',
    company: 'Apex Digital Solutions',
    teamMembers: ['Vedant Agnihotri (Lead)', 'Priya Nair (AI Pipeline)'],
    timeline: [
      { id: 'disc', stage: 'DISCOVERY', status: 'completed', date: 'Jun 05' },
      { id: 'des', stage: 'DESIGN', status: 'completed', date: 'Jun 18' },
      { id: 'dev', stage: 'DEVELOPMENT', status: 'completed', date: 'Jul 28' },
      { id: 'test', stage: 'TESTING', status: 'active', date: 'In Progress (88%)' },
      { id: 'dep', stage: 'DEPLOYMENT', status: 'pending', date: 'Est. Aug 15' },
    ],
    tasks: [
      { id: 't1', title: 'PDF Optical OCR Parser', completed: true },
      { id: 't2', title: 'Vector Database Indexing', completed: true },
      { id: 't3', title: 'Benchmarking Extraction Accuracy', completed: true },
      { id: 't4', title: 'Final Production Deployment', completed: false },
    ],
    messages: [
      { id: 'm1', sender: 'Zephyrix AI Team', text: 'OCR extraction accuracy reached 98.4% in benchmark tests.', time: 'Aug 07, 04:20 PM' },
    ],
    documents: [
      { id: 'd1', title: 'OCR Benchmark Results.pdf', size: '1.8 MB', date: 'Aug 07' },
    ],
    notes: 'Local-first processing enabled for strict data privacy.',
  },
];

function getStoredValue(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setStoredValue(key, value) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function removeStoredValue(key) {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(key);
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStoredValue('zephyrix-auth-token', null));
  const [user, setUser] = useState(() => getStoredValue('zephyrix-user', null));
  const [clientProjects, setClientProjects] = useState(INITIAL_CLIENT_PROJECTS);
  const [quoteRequests, setQuoteRequests] = useState([
    {
      id: 'req-901',
      serviceType: 'AI Integration',
      description: 'Custom RAG document pipeline for internal knowledge base.',
      budgetRange: '$5,000 - $10,000',
      timeline: '1 Month',
      status: 'Under Review',
      submittedDate: 'Aug 08, 2026',
    },
  ]);
  const [cart, setCart] = useState(() => getStoredValue('zephyrix-cart', []));
  const [wishlist, setWishlist] = useState(() => getStoredValue('zephyrix-wishlist', []));
  const [orders, setOrders] = useState(() => getStoredValue('zephyrix-orders', []));
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    const queryToken = params.get('authToken');

    if (queryToken) {
      setToken(queryToken);
      setStoredValue('zephyrix-auth-token', queryToken);
      params.delete('authToken');
      const nextUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}${window.location.hash || ''}`;
      window.history.replaceState({}, document.title, nextUrl);
    }
  }, []);

  useEffect(() => {
    if (!token) {
      setUser(null);
      removeStoredValue('zephyrix-user');
      return;
    }

    const fetchMe = async () => {
      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Session expired');
        }

        const data = await response.json();
        setUser(data.user);
        setStoredValue('zephyrix-user', data.user);
      } catch {
        setUser(null);
        setToken(null);
        removeStoredValue('zephyrix-auth-token');
        removeStoredValue('zephyrix-user');
      }
    };

    fetchMe();
  }, [token]);

  useEffect(() => {
    setStoredValue('zephyrix-cart', cart);
  }, [cart]);

  useEffect(() => {
    setStoredValue('zephyrix-wishlist', wishlist);
  }, [wishlist]);

  useEffect(() => {
    setStoredValue('zephyrix-orders', orders);
  }, [orders]);

  const login = useCallback(async (email, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    setToken(data.token);
    setUser(data.user);
    setStoredValue('zephyrix-auth-token', data.token);
    setStoredValue('zephyrix-user', data.user);
    setAuthModalOpen(false);
    return data.user;
  }, []);

  const signup = useCallback(async (name, email, company, role, password) => {
    const response = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, company, role, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Signup failed');
    }

    setToken(data.token);
    setUser(data.user);
    setStoredValue('zephyrix-auth-token', data.token);
    setStoredValue('zephyrix-user', data.user);
    setAuthModalOpen(false);
    return data.user;
  }, []);

  const oauthLogin = useCallback((provider) => {
    if (!provider) return;
    window.location.href = `${API_URL}/auth/${provider}`;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setCart([]);
    setWishlist([]);
    setAuthModalOpen(false);
    removeStoredValue('zephyrix-auth-token');
    removeStoredValue('zephyrix-user');
  }, []);

  const submitProjectRequest = useCallback((requestData) => {
    const newRequest = {
      id: `req-${Date.now().toString().slice(-4)}`,
      serviceType: requestData.projectType,
      description: requestData.description,
      budgetRange: requestData.budgetRange,
      timeline: requestData.timeline,
      status: 'Pending Review',
      submittedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };

    setQuoteRequests((prev) => [newRequest, ...prev]);
    return newRequest;
  }, []);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      return exists ? prev.filter((item) => item.id !== product.id) : [...prev, product];
    });
  }, []);

  const placeOrder = useCallback(() => {
    if (!user || cart.length === 0) return null;

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = {
      id: `ord-${Date.now().toString().slice(-4)}`,
      items: cart,
      total,
      placedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Packed',
    };

    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return order;
  }, [cart, user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        oauthLogin,
        logout,
        clientProjects,
        quoteRequests,
        submitProjectRequest,
        authModalOpen,
        setAuthModalOpen,
        cart,
        wishlist,
        orders,
        addToCart,
        removeFromCart,
        toggleWishlist,
        placeOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
