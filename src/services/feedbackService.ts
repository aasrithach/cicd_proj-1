import { Feedback, FeedbackStats } from '@/types/feedback';

// Mock data for demonstration
const mockFeedback: Feedback[] = [
  {
    id: '1',
    userId: '2',
    userName: 'John Customer',
    userEmail: 'customer@feedback.com',
    rating: 5,
    comment: 'Excellent service! Really impressed with the quality and speed.',
    sentiment: 'POSITIVE',
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    userId: '3',
    userName: 'Sarah Johnson',
    userEmail: 'sarah@email.com',
    rating: 2,
    comment: 'Poor experience, took too long and quality was not good.',
    sentiment: 'NEGATIVE',
    createdAt: '2024-01-14T15:45:00Z'
  },
  {
    id: '3',
    userId: '4',
    userName: 'Mike Wilson',
    userEmail: 'mike@email.com',
    rating: 4,
    comment: 'Good overall experience, could be improved in some areas.',
    sentiment: 'POSITIVE',
    createdAt: '2024-01-13T09:20:00Z'
  },
  {
    id: '4',
    userId: '5',
    userName: 'Emily Davis',
    userEmail: 'emily@email.com',
    rating: 3,
    comment: 'Average service, nothing special but gets the job done.',
    sentiment: 'NEUTRAL',
    createdAt: '2024-01-12T14:15:00Z'
  }
];

// Simple sentiment analysis based on rating and keywords
const analyzeSentiment = (rating: number, comment: string): 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' => {
  const positiveWords = ['excellent', 'great', 'amazing', 'good', 'impressed', 'wonderful', 'fantastic'];
  const negativeWords = ['poor', 'bad', 'terrible', 'awful', 'horrible', 'disappointing', 'worst'];
  
  const lowerComment = comment.toLowerCase();
  const hasPositiveWords = positiveWords.some(word => lowerComment.includes(word));
  const hasNegativeWords = negativeWords.some(word => lowerComment.includes(word));
  
  if (rating >= 4 && hasPositiveWords) return 'POSITIVE';
  if (rating <= 2 || hasNegativeWords) return 'NEGATIVE';
  if (rating >= 4) return 'POSITIVE';
  if (rating <= 2) return 'NEGATIVE';
  
  return 'NEUTRAL';
};

class FeedbackService {
  private feedback: Feedback[] = [...mockFeedback];

  async getAllFeedback(): Promise<Feedback[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...this.feedback];
  }

  async getUserFeedback(userId: string): Promise<Feedback[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return this.feedback.filter(f => f.userId === userId);
  }

  async createFeedback(feedback: Omit<Feedback, 'id' | 'sentiment' | 'createdAt'>): Promise<Feedback> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newFeedback: Feedback = {
      ...feedback,
      id: Math.random().toString(36).substr(2, 9),
      sentiment: analyzeSentiment(feedback.rating, feedback.comment),
      createdAt: new Date().toISOString()
    };
    
    this.feedback.unshift(newFeedback);
    return newFeedback;
  }

  async updateFeedback(id: string, updates: Partial<Feedback>): Promise<Feedback | null> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const index = this.feedback.findIndex(f => f.id === id);
    if (index === -1) return null;
    
    const updated = {
      ...this.feedback[index],
      ...updates,
      sentiment: updates.rating || updates.comment 
        ? analyzeSentiment(updates.rating || this.feedback[index].rating, updates.comment || this.feedback[index].comment)
        : this.feedback[index].sentiment
    };
    
    this.feedback[index] = updated;
    return updated;
  }

  async deleteFeedback(id: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const index = this.feedback.findIndex(f => f.id === id);
    if (index === -1) return false;
    
    this.feedback.splice(index, 1);
    return true;
  }

  async getFeedbackStats(): Promise<FeedbackStats> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const totalFeedback = this.feedback.length;
    const averageRating = totalFeedback > 0 
      ? this.feedback.reduce((sum, f) => sum + f.rating, 0) / totalFeedback 
      : 0;
    
    const sentimentBreakdown = this.feedback.reduce(
      (acc, f) => {
        acc[f.sentiment.toLowerCase() as keyof typeof acc]++;
        return acc;
      },
      { positive: 0, negative: 0, neutral: 0 }
    );
    
    const ratingDistribution = this.feedback.reduce(
      (acc, f) => {
        acc[f.rating] = (acc[f.rating] || 0) + 1;
        return acc;
      },
      {} as { [key: number]: number }
    );
    
    return {
      totalFeedback,
      averageRating,
      sentimentBreakdown,
      ratingDistribution
    };
  }
}

export const feedbackService = new FeedbackService();