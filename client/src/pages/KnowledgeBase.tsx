import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  BookOpen,
  Search,
  Star,
  ThumbsUp,
  Eye,
  Calendar,
  User,
  Tag,
  FolderOpen,
  FileText,
  Video,
  Image as ImageIcon,
  Download,
  Share2,
  Bookmark,
  ChevronRight,
  TrendingUp,
  Clock,
} from "lucide-react";

export default function KnowledgeBase() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "Tất cả", icon: FolderOpen, count: 45, color: "text-blue-600" },
    { id: "kpi-setup", name: "Thiết lập KPI", icon: FileText, count: 12, color: "text-green-600" },
    { id: "tutorials", name: "Hướng dẫn", icon: Video, count: 18, color: "text-purple-600" },
    { id: "best-practices", name: "Best Practices", icon: Star, count: 8, color: "text-orange-600" },
    { id: "faq", name: "FAQ", icon: BookOpen, count: 7, color: "text-red-600" },
  ];

  const articles = [
    {
      id: "1",
      title: "Hướng dẫn tạo KPI SMART hiệu quả",
      description: "Tìm hiểu cách thiết lập các KPI theo phương pháp SMART để đảm bảo tính khả thi và đo lường được.",
      category: "kpi-setup",
      type: "article",
      author: "Nguyễn Văn A",
      publishDate: "15/12/2024",
      views: 1247,
      likes: 89,
      readTime: "8 phút",
      tags: ["KPI", "SMART", "Thiết lập"],
      featured: true,
    },
    {
      id: "2",
      title: "Video: Cách sử dụng Dashboard phân tích",
      description: "Video hướng dẫn chi tiết về các tính năng phân tích và báo cáo trong hệ thống.",
      category: "tutorials",
      type: "video",
      author: "Trần Thị B",
      publishDate: "12/12/2024",
      views: 2156,
      likes: 134,
      readTime: "15 phút",
      tags: ["Dashboard", "Analytics", "Video"],
      featured: true,
    },
    {
      id: "3",
      title: "Best Practices: Đánh giá KPI định kỳ",
      description: "Các phương pháp tốt nhất để review và điều chỉnh KPI theo từng quý/năm.",
      category: "best-practices",
      type: "article",
      author: "Lê Văn C",
      publishDate: "10/12/2024",
      views: 856,
      likes: 67,
      readTime: "10 phút",
      tags: ["Review", "Best Practices", "Đánh giá"],
      featured: false,
    },
    {
      id: "4",
      title: "Cách phân quyền và quản lý team hiệu quả",
      description: "Hướng dẫn thiết lập vai trò, phân quyền và quản lý nhóm trong hệ thống KPI.",
      category: "tutorials",
      type: "article",
      author: "Phạm Văn D",
      publishDate: "08/12/2024",
      views: 1432,
      likes: 98,
      readTime: "12 phút",
      tags: ["Phân quyền", "Team", "Quản lý"],
      featured: false,
    },
    {
      id: "5",
      title: "FAQ: Câu hỏi thường gặp về KPI",
      description: "Tổng hợp các câu hỏi phổ biến và giải đáp về hệ thống quản lý KPI.",
      category: "faq",
      type: "article",
      author: "Hoàng Thị E",
      publishDate: "05/12/2024",
      views: 3241,
      likes: 256,
      readTime: "5 phút",
      tags: ["FAQ", "Hỗ trợ"],
      featured: false,
    },
    {
      id: "6",
      title: "Tích hợp API với các hệ thống bên ngoài",
      description: "Hướng dẫn tích hợp KPI Management System với ERP, CRM và các công cụ khác.",
      category: "tutorials",
      type: "article",
      author: "Nguyễn Văn A",
      publishDate: "01/12/2024",
      views: 672,
      likes: 45,
      readTime: "20 phút",
      tags: ["API", "Integration", "Technical"],
      featured: false,
    },
  ];

  const popularTags = [
    { name: "KPI", count: 24 },
    { name: "Dashboard", count: 18 },
    { name: "Analytics", count: 15 },
    { name: "Tutorial", count: 12 },
    { name: "Best Practices", count: 10 },
    { name: "FAQ", count: 8 },
    { name: "API", count: 6 },
    { name: "Team Management", count: 5 },
  ];

  const recentArticles = articles.slice(0, 3);
  const featuredArticles = articles.filter(a => a.featured);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="w-4 h-4" />;
      case "image":
        return <ImageIcon className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "video":
        return <Badge className="bg-purple-600 text-white">Video</Badge>;
      case "article":
        return <Badge variant="outline">Bài viết</Badge>;
      default:
        return <Badge>{type}</Badge>;
    }
  };

  const filteredArticles = articles.filter(article => {
    const matchesCategory = activeCategory === "all" || article.category === activeCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-knowledge-base"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Cơ sở Kiến thức</h1>
          <p className="text-muted-foreground mt-1">
            Tài liệu, hướng dẫn và best practices
          </p>
        </div>
        <Button>
          <Share2 className="w-4 h-4 mr-2" />
          Chia sẻ
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Tìm kiếm bài viết, hướng dẫn..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-lg"
            />
          </div>
        </CardContent>
      </Card>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <div>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-orange-600" />
            Bài viết nổi bật
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredArticles.map((article) => (
              <Card key={article.id} className="border-primary hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    {getTypeBadge(article.type)}
                    <Bookmark className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{article.title}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{article.description}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {article.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {article.publishDate}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4 text-muted-foreground" />
                      <span>{article.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4 text-muted-foreground" />
                      <span>{article.likes}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Danh mục</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      activeCategory === category.id
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${activeCategory === category.id ? "text-white" : category.color}`} />
                      <span className="text-sm font-medium">{category.name}</span>
                    </div>
                    <Badge variant={activeCategory === category.id ? "secondary" : "outline"}>
                      {category.count}
                    </Badge>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Tags phổ biến</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="cursor-pointer hover:bg-primary hover:text-white transition-colors">
                    {tag.name} ({tag.count})
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Bài viết mới</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentArticles.map((article) => (
                <div key={article.id} className="flex items-start gap-2 p-2 hover:bg-muted rounded-lg cursor-pointer transition-colors">
                  {getTypeIcon(article.type)}
                  <div className="flex-1">
                    <p className="text-sm font-medium line-clamp-2">{article.title}</p>
                    <p className="text-xs text-muted-foreground">{article.publishDate}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Articles List */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Tìm thấy {filteredArticles.length} bài viết
            </p>
          </div>

          {filteredArticles.map((article) => (
            <Card key={article.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    {getTypeIcon(article.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {getTypeBadge(article.type)}
                          {article.featured && (
                            <Badge className="bg-orange-600 text-white">
                              <Star className="w-3 h-3 mr-1" />
                              Nổi bật
                            </Badge>
                          )}
                        </div>
                        <h3 className="text-lg font-bold mb-1">{article.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{article.description}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {article.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {article.publishDate}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {article.readTime}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {article.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4 text-muted-foreground" />
                          <span>{article.views}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <ThumbsUp className="w-4 h-4 text-muted-foreground" />
                          <span>{article.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
