import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';

const LoginForm: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const success = await login(username, password);
        if (!success) {
          setError('Invalid username or password');
        }
      } else {
        if (!email || !username || !password) {
          setError('All fields are required');
          return;
        }
        const success = await signup(username, email, password);
        if (!success) {
          setError('Username or email already exists, or invalid email format');
        } else {
          setError('');
          setIsLogin(true);
          setUsername('');
          setEmail('');
          setPassword('');
          alert('Account created successfully! Please login.');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-lime-50 to-lime-100 p-4">
      <Card className="w-full max-w-md border-lime-200 shadow-xl">
        <CardHeader className="text-center bg-gradient-to-r from-lime-500 to-lime-600 text-white rounded-t-lg">
          <CardTitle className="text-2xl font-bold">
            {isLogin ? 'Login' : 'Sign Up'}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="username" className="text-lime-700">Username</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="border-lime-300 focus:border-lime-500"
                required
              />
            </div>
            
            {!isLogin && (
              <div>
                <Label htmlFor="email" className="text-lime-700">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-lime-300 focus:border-lime-500"
                  required
                />
              </div>
            )}
            
            <div>
              <Label htmlFor="password" className="text-lime-700">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-lime-300 focus:border-lime-500"
                required
              />
            </div>

            {error && (
              <div className="text-red-600 text-sm bg-red-50 p-2 rounded border border-red-200">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-lime-600 hover:bg-lime-700 text-white"
            >
              {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-lime-600 hover:text-lime-800 text-sm underline"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
            </button>
          </div>


        </CardContent>
      </Card>
    </div>
  );
};

export default LoginForm;