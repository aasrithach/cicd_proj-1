import React, { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, BarChart3, Users, Star } from 'lucide-react';

const Index = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate(isAdmin() ? '/admin' : '/feedback');
    }
  }, [user, navigate, isAdmin]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary-glow/5">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-primary to-primary-glow mb-8">
            <MessageSquare className="h-10 w-10 text-white" />
          </div>
          
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent mb-6">
            FeedbackPro
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            The modern feedback management system that helps businesses collect, analyze, and act on customer feedback with AI-powered insights.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="hero"
              size="lg"
              onClick={() => navigate('/signup')}
              className="text-lg px-8 py-6"
            >
              Get Started Free
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/login')}
              className="text-lg px-8 py-6"
            >
              Sign In
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="shadow-elegant border-0 hover:shadow-lg transition-all duration-300">
            <CardHeader className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Smart Feedback Collection</CardTitle>
              <CardDescription>
                Easy-to-use forms with star ratings and sentiment analysis
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="shadow-elegant border-0 hover:shadow-lg transition-all duration-300">
            <CardHeader className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>AI-Powered Analytics</CardTitle>
              <CardDescription>
                Automatic sentiment analysis and detailed insights dashboards
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="shadow-elegant border-0 hover:shadow-lg transition-all duration-300">
            <CardHeader className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Customer Management</CardTitle>
              <CardDescription>
                Organize feedback by customers with role-based access control
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold mb-8">Ready to transform your feedback process?</h2>
          <div className="bg-muted/30 rounded-lg p-6 max-w-md mx-auto">
            <p className="text-sm text-muted-foreground mb-4">Try our demo accounts:</p>
            <div className="space-y-2 text-sm">
              <p><strong>Admin:</strong> admin@feedback.com / admin123</p>
              <p><strong>Customer:</strong> customer@feedback.com / customer123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
