import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const JWT_SECRET = process.env.JWT_SECRET || 'zephyrix-secret';
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5001';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

const buildUserResponse = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  company: user.company,
  role: user.role,
  avatar: user.avatar,
  provider: user.provider,
  providerId: user.providerId,
  createdAt: user.createdAt,
});

const signToken = (user) => jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });

const getTokenFromHeader = (req) => {
  const authHeader = req.headers.authorization || '';
  const match = authHeader.match(/Bearer\s+(.+)/i);
  return match ? match[1] : null;
};

export const signup = async (req, res) => {
  const { name, email, password, company, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required.' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    return res.status(409).json({ message: 'An account with this email already exists.' });
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    company: company?.trim() || 'Independent',
    role: role?.trim() || 'Client',
    avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name.trim())}`,
    provider: 'local',
  });

  const token = signToken(user);

  res.status(201).json({ user: buildUserResponse(user), token });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user || !user.password) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const token = signToken(user);
  res.json({ user: buildUserResponse(user), token });
};

export const getCurrentUser = async (req, res) => {
  const token = getTokenFromHeader(req);

  if (!token) {
    return res.status(401).json({ message: 'Authorization token is required.' });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(payload.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.json({ user: buildUserResponse(user) });
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};

const createOrUpdateOAuthUser = async ({ provider, providerId, name, email, avatar }) => {
  const normalizedEmail = email?.trim().toLowerCase();

  if (!normalizedEmail) {
    throw new Error('OAuth provider did not return a valid email address.');
  }

  let user = await User.findOne({ provider, providerId });

  if (!user) {
    user = await User.findOne({ email: normalizedEmail });
  }

  if (user) {
    user.provider = provider;
    user.providerId = providerId;
    user.name = name || user.name;
    user.avatar = avatar || user.avatar;
    await user.save();
    return user;
  }

  return User.create({
    name: name || normalizedEmail.split('@')[0],
    email: normalizedEmail,
    password: undefined,
    company: 'Independent',
    role: 'Client',
    avatar: avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name || normalizedEmail)}`,
    provider,
    providerId,
  });
};

const redirectWithToken = (res, token) => {
  const redirectUrl = new URL(FRONTEND_URL);
  redirectUrl.searchParams.set('authToken', token);
  res.redirect(redirectUrl.toString());
};

export const googleAuth = async (req, res) => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const redirectUri = `${BACKEND_URL}/api/auth/google/callback`;

  if (!clientId) {
    return res.status(500).json({ message: 'Google client ID is not configured.' });
  }

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    access_type: 'offline',
    prompt: 'consent',
  });

  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
};

export const googleCallback = async (req, res) => {
  const code = req.query.code;
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = `${BACKEND_URL}/api/auth/google/callback`;

  if (!code || !clientId || !clientSecret) {
    return res.status(400).json({ message: 'Google OAuth is not configured correctly.' });
  }

  const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
    }),
  });

  const tokenData = await tokenResponse.json();

  if (!tokenResponse.ok || tokenData.error) {
    return res.status(400).json({ message: 'Google OAuth token exchange failed.', details: tokenData });
  }

  const profileResponse = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });

  const profile = await profileResponse.json();

  if (!profile.email) {
    return res.status(400).json({ message: 'Google profile did not return an email address.' });
  }

  const user = await createOrUpdateOAuthUser({
    provider: 'google',
    providerId: profile.id,
    name: profile.name,
    email: profile.email,
    avatar: profile.picture,
  });

  const token = signToken(user);
  redirectWithToken(res, token);
};

export const githubAuth = async (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const redirectUri = `${BACKEND_URL}/api/auth/github/callback`;

  if (!clientId) {
    return res.status(500).json({ message: 'GitHub client ID is not configured.' });
  }

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: 'user:email',
  });

  res.redirect(`https://github.com/login/oauth/authorize?${params.toString()}`);
};

export const githubCallback = async (req, res) => {
  const code = req.query.code;
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;
  const redirectUri = `${BACKEND_URL}/api/auth/github/callback`;

  if (!code || !clientId || !clientSecret) {
    return res.status(400).json({ message: 'GitHub OAuth is not configured correctly.' });
  }

  const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      redirect_uri: redirectUri,
    }),
  });

  const tokenData = await tokenResponse.json();

  if (!tokenResponse.ok || tokenData.error) {
    return res.status(400).json({ message: 'GitHub OAuth token exchange failed.', details: tokenData });
  }

  const profileResponse = await fetch('https://api.github.com/user', {
    headers: { Authorization: `Bearer ${tokenData.access_token}`, 'User-Agent': 'ZephyrixApp' },
  });

  const profile = await profileResponse.json();

  let email = profile.email;

  if (!email) {
    const emailsResponse = await fetch('https://api.github.com/user/emails', {
      headers: { Authorization: `Bearer ${tokenData.access_token}`, 'User-Agent': 'ZephyrixApp' },
    });
    const emails = await emailsResponse.json();
    const primary = Array.isArray(emails) ? emails.find((item) => item.primary && item.verified) : null;
    email = primary?.email || emails?.[0]?.email;
  }

  if (!email) {
    return res.status(400).json({ message: 'GitHub profile did not return an email address.' });
  }

  const user = await createOrUpdateOAuthUser({
    provider: 'github',
    providerId: profile.id?.toString(),
    name: profile.name || profile.login,
    email,
    avatar: profile.avatar_url,
  });

  const token = signToken(user);
  redirectWithToken(res, token);
};
