import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  Code,
  Search,
  Copy,
  Check,
  ExternalLink,
  Key,
  Globe,
  Lock,
  Book,
  Terminal,
  Zap,
  Shield,
} from "lucide-react";

export default function ApiDocumentation() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const apiEndpoints = [
    {
      id: "1",
      method: "GET",
      path: "/api/kpis",
      description: "Lấy danh sách tất cả KPI",
      category: "KPI",
    },
    {
      id: "2",
      method: "GET",
      path: "/api/kpis/:id",
      description: "Lấy chi tiết một KPI",
      category: "KPI",
    },
    {
      id: "3",
      method: "POST",
      path: "/api/kpis",
      description: "Tạo KPI mới",
      category: "KPI",
    },
    {
      id: "4",
      method: "PUT",
      path: "/api/kpis/:id",
      description: "Cập nhật KPI",
      category: "KPI",
    },
    {
      id: "5",
      method: "DELETE",
      path: "/api/kpis/:id",
      description: "Xóa KPI",
      category: "KPI",
    },
    {
      id: "6",
      method: "GET",
      path: "/api/users",
      description: "Lấy danh sách người dùng",
      category: "Users",
    },
    {
      id: "7",
      method: "POST",
      path: "/api/users",
      description: "Tạo người dùng mới",
      category: "Users",
    },
    {
      id: "8",
      method: "GET",
      path: "/api/departments",
      description: "Lấy danh sách phòng ban",
      category: "Departments",
    },
    {
      id: "9",
      method: "GET",
      path: "/api/reports",
      description: "Lấy báo cáo",
      category: "Reports",
    },
  ];

  const filteredEndpoints = apiEndpoints.filter(
    (endpoint) =>
      endpoint.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      endpoint.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const getMethodBadge = (method: string) => {
    const variants: Record<string, any> = {
      GET: { className: "bg-blue-600 text-white", label: "GET" },
      POST: { className: "bg-green-600 text-white", label: "POST" },
      PUT: { className: "bg-yellow-600 text-white", label: "PUT" },
      DELETE: { className: "bg-red-600 text-white", label: "DELETE" },
      PATCH: { className: "bg-purple-600 text-white", label: "PATCH" },
    };
    const config = variants[method] || { className: "", label: method };
    return (
      <Badge className={config.className} variant="outline">
        {config.label}
      </Badge>
    );
  };

  const exampleCode = {
    javascript: `// JavaScript / Node.js
const apiKey = 'your_api_key_here';
const baseUrl = 'https://api.kpipilot.com';

async function getKPIs() {
  const response = await fetch(\`\${baseUrl}/api/kpis\`, {
    method: 'GET',
    headers: {
      'Authorization': \`Bearer \${apiKey}\`,
      'Content-Type': 'application/json'
    }
  });
  
  const data = await response.json();
  return data;
}

// Sử dụng
getKPIs().then(kpis => {
  console.log('KPIs:', kpis);
});`,
    python: `# Python
import requests

api_key = 'your_api_key_here'
base_url = 'https://api.kpipilot.com'

def get_kpis():
    headers = {
        'Authorization': f'Bearer {api_key}',
        'Content-Type': 'application/json'
    }
    
    response = requests.get(f'{base_url}/api/kpis', headers=headers)
    return response.json()

# Sử dụng
kpis = get_kpis()
print('KPIs:', kpis)`,
    curl: `# cURL
curl -X GET "https://api.kpipilot.com/api/kpis" \\
  -H "Authorization: Bearer your_api_key_here" \\
  -H "Content-Type: application/json"`,
  };

  const responseExample = `{
  "success": true,
  "data": [
    {
      "id": "kpi_001",
      "name": "Tăng doanh thu Q4 2024",
      "description": "Tăng doanh thu lên 50 tỷ trong quý 4",
      "targetValue": "50000000000",
      "currentProgress": 65,
      "owner": "Nguyễn Văn A",
      "ownerId": "user_001",
      "department": "Kinh doanh",
      "departmentId": "dept_001",
      "status": "in_progress",
      "priority": "high",
      "startDate": "2024-10-01",
      "deadline": "2024-12-31"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45
  }
}`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-api-documentation"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">API Documentation</h1>
        <p className="text-muted-foreground mt-1">
          Tài liệu tích hợp API cho developers
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-50 rounded-lg mx-auto mb-3 flex items-center justify-center">
              <Zap className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-2xl font-bold">REST API</p>
            <p className="text-sm text-muted-foreground">HTTP/JSON</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-green-50 rounded-lg mx-auto mb-3 flex items-center justify-center">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-2xl font-bold">OAuth 2.0</p>
            <p className="text-sm text-muted-foreground">Xác thực</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-50 rounded-lg mx-auto mb-3 flex items-center justify-center">
              <Globe className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-2xl font-bold">99.9%</p>
            <p className="text-sm text-muted-foreground">Uptime</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-orange-50 rounded-lg mx-auto mb-3 flex items-center justify-center">
              <Book className="w-6 h-6 text-orange-600" />
            </div>
            <p className="text-2xl font-bold">25+</p>
            <p className="text-sm text-muted-foreground">Endpoints</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="quickstart" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="quickstart">
            <Zap className="w-4 h-4 mr-2" />
            Quick Start
          </TabsTrigger>
          <TabsTrigger value="endpoints">
            <Terminal className="w-4 h-4 mr-2" />
            Endpoints
          </TabsTrigger>
          <TabsTrigger value="authentication">
            <Key className="w-4 h-4 mr-2" />
            Authentication
          </TabsTrigger>
          <TabsTrigger value="examples">
            <Code className="w-4 h-4 mr-2" />
            Examples
          </TabsTrigger>
        </TabsList>

        <TabsContent value="quickstart" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Bắt đầu nhanh</CardTitle>
              <CardDescription>
                Hướng dẫn tích hợp API trong vài phút
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Lấy API Key</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Truy cập trang Cài đặt → API Keys để tạo API key mới
                    </p>
                    <Button size="sm" variant="outline">
                      <Key className="w-4 h-4 mr-2" />
                      Tạo API Key
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Base URL</h3>
                    <div className="flex items-center gap-2 p-3 bg-muted rounded-lg font-mono text-sm">
                      <code className="flex-1">
                        https://api.kpipilot.com
                      </code>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          copyToClipboard(
                            "https://api.kpipilot.com",
                            "base-url"
                          )
                        }
                      >
                        {copiedCode === "base-url" ? (
                          <Check className="w-4 h-4 text-green-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Gọi API đầu tiên</h3>
                    <div className="relative">
                      <pre className="p-4 bg-slate-900 text-slate-50 rounded-lg overflow-x-auto text-sm">
                        <code>{exampleCode.curl}</code>
                      </pre>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="absolute top-2 right-2"
                        onClick={() =>
                          copyToClipboard(exampleCode.curl, "curl-example")
                        }
                      >
                        {copiedCode === "curl-example" ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="endpoints" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>API Endpoints</CardTitle>
                  <CardDescription>
                    Danh sách các endpoint có sẵn
                  </CardDescription>
                </div>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm endpoint..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredEndpoints.map((endpoint) => (
                  <div
                    key={endpoint.id}
                    className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3 flex-1">
                        {getMethodBadge(endpoint.method)}
                        <code className="font-mono text-sm font-semibold">
                          {endpoint.path}
                        </code>
                      </div>
                      <Button size="sm" variant="ghost">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2 ml-20">
                      {endpoint.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="authentication" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Xác thực API</CardTitle>
              <CardDescription>
                Sử dụng Bearer Token để xác thực request
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-3">Header yêu cầu</h3>
                <div className="p-4 bg-slate-900 text-slate-50 rounded-lg font-mono text-sm">
                  <div className="space-y-1">
                    <div>
                      <span className="text-blue-400">Authorization:</span>{" "}
                      <span className="text-green-400">Bearer</span>{" "}
                      <span className="text-yellow-300">your_api_key_here</span>
                    </div>
                    <div>
                      <span className="text-blue-400">Content-Type:</span>{" "}
                      <span className="text-yellow-300">application/json</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-blue-900 text-sm mb-1">
                      Bảo mật API Key
                    </p>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Không public API key trong code</li>
                      <li>• Sử dụng environment variables</li>
                      <li>• Rotate key định kỳ</li>
                      <li>• Giới hạn IP nếu có thể</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Rate Limiting</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg text-center">
                    <p className="text-2xl font-bold">1000</p>
                    <p className="text-sm text-muted-foreground">
                      Requests/hour
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <p className="text-2xl font-bold">100</p>
                    <p className="text-sm text-muted-foreground">
                      Requests/minute
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <p className="text-2xl font-bold">10000</p>
                    <p className="text-sm text-muted-foreground">
                      Requests/day
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="examples" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Code Examples</CardTitle>
              <CardDescription>
                Ví dụ code tích hợp API với các ngôn ngữ khác nhau
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Tabs defaultValue="javascript">
                <TabsList>
                  <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                  <TabsTrigger value="python">Python</TabsTrigger>
                  <TabsTrigger value="curl">cURL</TabsTrigger>
                </TabsList>

                {Object.entries(exampleCode).map(([lang, code]) => (
                  <TabsContent key={lang} value={lang}>
                    <div className="relative">
                      <pre className="p-4 bg-slate-900 text-slate-50 rounded-lg overflow-x-auto text-sm">
                        <code>{code}</code>
                      </pre>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="absolute top-2 right-2"
                        onClick={() => copyToClipboard(code, `example-${lang}`)}
                      >
                        {copiedCode === `example-${lang}` ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>

              <div>
                <h3 className="font-semibold mb-3">Response Example</h3>
                <div className="relative">
                  <pre className="p-4 bg-slate-900 text-slate-50 rounded-lg overflow-x-auto text-sm">
                    <code>{responseExample}</code>
                  </pre>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="absolute top-2 right-2"
                    onClick={() =>
                      copyToClipboard(responseExample, "response-example")
                    }
                  >
                    {copiedCode === "response-example" ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
