import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { feedbackService } from '@/services/feedbackService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Layout } from '@/components/Layout';
import { Star, Edit, Trash2, Plus, CheckCircle } from 'lucide-react';
import { Feedback } from '@/types/feedback';
import { useToast } from '@/hooks/use-toast';

const FeedbackPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingFeedback, setEditingFeedback] = useState<Feedback | null>(null);
  
  // Form state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      loadUserFeedback();
    }
  }, [user]);

  const loadUserFeedback = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const userFeedback = await feedbackService.getUserFeedback(user.id);
      setFeedback(userFeedback);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load your feedback",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setSubmitting(true);
    try {
      if (editingFeedback) {
        await feedbackService.updateFeedback(editingFeedback.id, {
          rating,
          comment
        });
        toast({
          title: "Success",
          description: "Feedback updated successfully",
        });
      } else {
        await feedbackService.createFeedback({
          userId: user.id,
          userName: user.name,
          userEmail: user.email,
          rating,
          comment
        });
        toast({
          title: "Success",
          description: "Feedback submitted successfully",
        });
      }
      
      // Reset form
      setRating(5);
      setComment('');
      setShowForm(false);
      setEditingFeedback(null);
      loadUserFeedback();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit feedback",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (fb: Feedback) => {
    setEditingFeedback(fb);
    setRating(fb.rating);
    setComment(fb.comment);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await feedbackService.deleteFeedback(id);
      toast({
        title: "Success",
        description: "Feedback deleted successfully",
      });
      loadUserFeedback();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete feedback",
        variant: "destructive",
      });
    }
  };

  const renderStars = (rating: number, interactive = false) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
            onClick={interactive ? () => setRating(star) : undefined}
          />
        ))}
      </div>
    );
  };

  const getSentimentBadge = (sentiment: string) => {
    const variants = {
      POSITIVE: { variant: 'success' as const, label: 'Positive' },
      NEGATIVE: { variant: 'destructive' as const, label: 'Negative' },
      NEUTRAL: { variant: 'secondary' as const, label: 'Neutral' }
    };
    
    const config = variants[sentiment as keyof typeof variants] || variants.NEUTRAL;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Feedback</h1>
            <p className="text-muted-foreground">
              Manage your feedback and reviews
            </p>
          </div>
          
          <Button
            variant="hero"
            onClick={() => {
              setShowForm(true);
              setEditingFeedback(null);
              setRating(5);
              setComment('');
            }}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Feedback
          </Button>
        </div>

        {showForm && (
          <Card className="shadow-elegant border-0">
            <CardHeader>
              <CardTitle>
                {editingFeedback ? 'Edit Feedback' : 'Submit New Feedback'}
              </CardTitle>
              <CardDescription>
                Share your experience and help us improve our service
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label>Rating</Label>
                  <div className="flex items-center space-x-2">
                    {renderStars(rating, true)}
                    <span className="text-sm text-muted-foreground">
                      ({rating} star{rating !== 1 ? 's' : ''})
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="comment">Your Feedback</Label>
                  <Textarea
                    id="comment"
                    placeholder="Tell us about your experience..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    rows={4}
                    className="transition-all duration-300 focus:shadow-md"
                  />
                </div>

                <div className="flex space-x-3">
                  <Button
                    type="submit"
                    variant="hero"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2 animate-pulse" />
                        {editingFeedback ? 'Updating...' : 'Submitting...'}
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        {editingFeedback ? 'Update Feedback' : 'Submit Feedback'}
                      </>
                    )}
                  </Button>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowForm(false);
                      setEditingFeedback(null);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6">
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="mt-2 text-muted-foreground">Loading your feedback...</p>
            </div>
          ) : feedback.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <div className="text-muted-foreground">
                  <Star className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium mb-2">No feedback yet</h3>
                  <p>You haven't submitted any feedback. Click "Add Feedback" to get started!</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            feedback.map((fb) => (
              <Card key={fb.id} className="shadow-card hover:shadow-elegant transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        {renderStars(fb.rating)}
                        {getSentimentBadge(fb.sentiment)}
                      </div>
                      
                      <p className="text-foreground mb-3">{fb.comment}</p>
                      
                      <p className="text-sm text-muted-foreground">
                        Submitted on {new Date(fb.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    
                    <div className="flex space-x-2 ml-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(fb)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(fb.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default FeedbackPage;