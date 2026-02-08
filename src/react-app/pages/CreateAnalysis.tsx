import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { ArrowLeft, Loader2, Save, Sparkles, FileText, Youtube, FileUp } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/react-app/components/ui/card";
import { Input } from "@/react-app/components/ui/input";
import { Label } from "@/react-app/components/ui/label";
import { Textarea } from "@/react-app/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/react-app/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/react-app/components/ui/tabs";

const LANGUAGES = [
  "English",
  "Spanish",
  "French",
  "German",
  "Italian",
  "Portuguese",
  "Russian",
  "Japanese",
  "Korean",
  "Chinese",
  "Arabic",
  "Hindi",
  "Dutch",
  "Swedish",
  "Norwegian",
  "Danish",
  "Finnish",
  "Polish",
  "Turkish",
  "Vietnamese",
  "Thai",
];

export default function CreateAnalysis() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [inputType, setInputType] = useState<"text" | "youtube" | "document">("text");
  const [formData, setFormData] = useState({
    title: "",
    target_language: "",
    original_text: "",
    video_url: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!formData.title || !formData.target_language || !formData.original_text) {
      setError("Please fill in all required fields");
      return;
    }

    setLoading(true);
    
    try {
      const response = await fetch("/api/analyses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          target_language: formData.target_language,
          original_text: formData.original_text,
          video_url: formData.video_url || undefined,
          input_type: inputType,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        navigate(`/analysis/${data.id}`);
      } else {
        setError("Failed to create analysis");
      }
    } catch (err) {
      setError("An error occurred");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50/30 to-pink-50">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxMzksIDkyLCAyNDYsIDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <Link to="/">
            <Button variant="ghost" size="lg" className="hover:bg-white/50">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-2">
            <Sparkles className="w-4 h-4" />
            Auto-Detects Source Language
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900">
            Create Subtitle Analysis
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Add content from text, YouTube videos, or documents to unlock word-by-word translation with contextual meanings
          </p>
        </div>

        <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-gray-200">
          <CardHeader className="bg-gradient-to-r from-indigo-500/5 to-purple-500/5 border-b border-gray-200">
            <CardTitle className="text-2xl font-bold">Analysis Details</CardTitle>
            <CardDescription className="text-base">
              Choose your input type and enter the content below
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="space-y-3">
                <Label className="text-base font-semibold text-gray-900">
                  Input Type <span className="text-red-500">*</span>
                </Label>
                <Tabs value={inputType} onValueChange={(value) => setInputType(value as typeof inputType)} className="w-full">
                  <TabsList className="grid w-full grid-cols-3 h-auto p-1">
                    <TabsTrigger value="text" className="flex flex-col items-center gap-2 py-3">
                      <FileText className="w-5 h-5" />
                      <span className="text-sm">Text</span>
                    </TabsTrigger>
                    <TabsTrigger value="youtube" className="flex flex-col items-center gap-2 py-3">
                      <Youtube className="w-5 h-5" />
                      <span className="text-sm">YouTube</span>
                    </TabsTrigger>
                    <TabsTrigger value="document" className="flex flex-col items-center gap-2 py-3">
                      <FileUp className="w-5 h-5" />
                      <span className="text-sm">Document</span>
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="space-y-3">
                <Label htmlFor="title" className="text-base font-semibold text-gray-900">
                  Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="e.g., Japanese Cooking Tutorial - Episode 1"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="text-base h-12 shadow-sm"
                />
              </div>

              {inputType === "youtube" && (
                <div className="space-y-3">
                  <Label htmlFor="video_url" className="text-base font-semibold text-gray-900">
                    YouTube URL <span className="text-gray-500 font-normal">(optional)</span>
                  </Label>
                  <Input
                    id="video_url"
                    type="url"
                    placeholder="https://youtube.com/watch?v=..."
                    value={formData.video_url}
                    onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
                    className="text-base h-12 shadow-sm"
                  />
                </div>
              )}

              <div className="space-y-3">
                <Label htmlFor="target_language" className="text-base font-semibold text-gray-900">
                  Translate To <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.target_language}
                  onValueChange={(value) => setFormData({ ...formData, target_language: value })}
                >
                  <SelectTrigger id="target_language" className="h-12 text-base shadow-sm">
                    <SelectValue placeholder="Select target language" />
                  </SelectTrigger>
                  <SelectContent>
                    {LANGUAGES.map((lang) => (
                      <SelectItem key={lang} value={lang}>
                        {lang}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-sm text-gray-500 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Source language will be auto-detected from your content
                </p>
              </div>

              <div className="space-y-3">
                <Label htmlFor="original_text" className="text-base font-semibold text-gray-900">
                  {inputType === "text" && "Subtitle Text"}
                  {inputType === "youtube" && "YouTube Subtitle/Transcript"}
                  {inputType === "document" && "Document Text"}
                  {" "}<span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="original_text"
                  placeholder={
                    inputType === "text" 
                      ? "Paste the subtitle text here..."
                      : inputType === "youtube"
                      ? "Paste YouTube subtitles or transcript here..."
                      : "Paste document text here..."
                  }
                  value={formData.original_text}
                  onChange={(e) => setFormData({ ...formData, original_text: e.target.value })}
                  rows={8}
                  required
                  className="text-base shadow-sm resize-none"
                />
              </div>

              {error && (
                <div className="bg-red-50 border-2 border-red-200 text-red-700 px-5 py-4 rounded-lg text-base font-medium">
                  {error}
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={loading}
                  size="lg"
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all text-base h-14"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Creating Analysis...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      Create Analysis
                    </>
                  )}
                </Button>
                <Link to="/" className="flex-1">
                  <Button type="button" variant="outline" size="lg" className="w-full shadow-sm hover:shadow-md transition-shadow text-base h-14">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6 shadow-sm">
          <div className="flex gap-3">
            <Sparkles className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-base text-blue-900 font-medium mb-1">
                See the Difference
              </p>
              <p className="text-sm text-blue-800 mb-2">
                Our AI provides both literal word-to-word translations AND contextual meanings that explain the cultural nuances, emotional intent, and deeper significance of each phrase.
              </p>
              <p className="text-sm text-blue-800">
                For example: "美味しい" literally means "delicious," but contextually it encompasses taste, texture, aroma, and visual appeal - the complete essence of Japanese culinary appreciation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
