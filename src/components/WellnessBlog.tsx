import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calendar, Clock } from "lucide-react";

const WellnessBlog = () => {
  const blogPosts = [
    {
      title: "The Transformative Benefits of Yoga",
      excerpt: "Discover how a regular yoga practice can improve flexibility, reduce stress, and enhance overall well-being through mindful movement and breathing.",
      category: "Yoga Benefits",
      readTime: "5 min read",
      date: "2024-01-15",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
    },
    {
      title: "Building a Healthy Lifestyle: Daily Habits That Matter",
      excerpt: "Learn essential habits for maintaining long-term health, from consistent sleep patterns to balanced nutrition and regular physical activity.",
      category: "Healthy Lifestyle",
      readTime: "7 min read",
      date: "2024-01-12",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    },
    {
      title: "Mindfulness Practices for Daily Peace",
      excerpt: "Explore simple mindfulness techniques you can incorporate into your routine to reduce anxiety, improve focus, and cultivate inner calm.",
      category: "Mindfulness Habits",
      readTime: "6 min read",
      date: "2024-01-10",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    },
    {
      title: "Nutrition for Yogis: Foods That Support Your Practice",
      excerpt: "Understand which foods enhance flexibility, provide sustained energy, and support recovery for an optimal yoga practice.",
      category: "Yoga Nutrition",
      readTime: "8 min read",
      date: "2024-01-08",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
    },
    {
      title: "Yoga Philosophy: Beyond the Physical Practice",
      excerpt: "Dive into the ancient wisdom behind yoga, exploring concepts like ahimsa (non-violence) and how they apply to modern life.",
      category: "Yoga Benefits",
      readTime: "10 min read",
      date: "2024-01-05",
      image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&q=80",
    },
    {
      title: "Creating Your Mindful Morning Routine",
      excerpt: "Design a morning ritual that sets a positive tone for your day with meditation, journaling, and gentle movement practices.",
      category: "Mindfulness Habits",
      readTime: "6 min read",
      date: "2024-01-03",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-muted/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <BookOpen className="w-4 h-4 mr-2" />
            Wellness Resources
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Wellness Blog
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Expert insights on yoga, mindfulness, nutrition, and living a balanced life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
                    {post.category}
                  </Badge>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WellnessBlog;
