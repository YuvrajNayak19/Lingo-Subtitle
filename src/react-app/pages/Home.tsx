import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Languages, ExternalLink, Loader2, Plus, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/react-app/components/ui/card";
import { Badge } from "@/react-app/components/ui/badge";
import type { SubtitleAnalysis } from "@/shared/types";

export default function Home() {
  const [analyses, setAnalyses] = useState<SubtitleAnalysis[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnalyses() {
      try {
        const response = await fetch("/api/analyses");
        if (response.ok) {
          const data = await response.json();
          setAnalyses(data);
        }
      } catch (error) {
        console.error("Failed to fetch analyses:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchAnalyses();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50/30 to-pink-50">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxMzksIDkyLCAyNDYsIDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center space-y-6 py-12 sm:py-20">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur-xl opacity-30 animate-pulse"></div>
              <div className="relative p-5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg">
                <Languages className="w-14 h-14 text-white" />
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black">
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Lingo-Subtitle
              </span>
            </h1>
            <div className="flex items-center justify-center gap-2 text-indigo-600">
              <Sparkles className="w-5 h-5" />
              <p className="text-sm font-semibold tracking-wide uppercase">Powered by AI Translation</p>
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          
          <p className="text-xl sm:text-2xl text-gray-700 max-w-3xl mx-auto font-medium leading-relaxed">
            <span className="text-red-600 font-bold line-through decoration-2">Word-to-word translations are broken.</span> We fix them by revealing the <span className="text-indigo-600 font-bold">meaning</span>, 
            <span className="text-purple-600 font-bold"> context</span>, and 
            <span className="text-pink-600 font-bold"> cultural nuance</span> behind every word.
          </p>
          
          <Link to="/create">
            <Button size="lg" className="mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all text-base px-8 py-6">
              <Plus className="w-5 h-5 mr-2" />
              Create Your First Analysis
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>

        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Your Analyses
              </h2>
              <p className="text-gray-600">Explore your saved subtitle breakdowns</p>
            </div>
            <Link to="/create">
              <Button variant="outline" className="shadow-sm hover:shadow-md transition-shadow">
                <Plus className="w-4 h-4 mr-2" />
                New Analysis
              </Button>
            </Link>
          </div>
          
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mb-4" />
              <p className="text-gray-500">Loading analyses...</p>
            </div>
          ) : analyses.length === 0 ? (
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-2 border-dashed border-gray-300">
              <CardContent className="py-16 text-center">
                <div className="mb-4">
                  <div className="inline-block p-4 bg-gray-100 rounded-full">
                    <Languages className="w-10 h-10 text-gray-400" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No analyses yet</h3>
                <p className="text-gray-600 mb-6">Get started by creating your first subtitle analysis</p>
                <Link to="/create">
                  <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Analysis
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {analyses.map((analysis) => (
                <Link key={analysis.id} to={`/analysis/${analysis.id}`} className="group">
                  <Card className="h-full bg-white/95 backdrop-blur-sm hover:bg-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer border-gray-200 hover:border-indigo-300 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <CardHeader className="relative">
                      <div className="flex items-start justify-between mb-3">
                        <CardTitle className="text-lg font-bold line-clamp-2 group-hover:text-indigo-600 transition-colors">
                          {analysis.title}
                        </CardTitle>
                        {analysis.video_url && (
                          <a
                            href={analysis.video_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-gray-400 hover:text-indigo-600 transition-colors flex-shrink-0 ml-2"
                          >
                            <ExternalLink className="w-5 h-5" />
                          </a>
                        )}
                      </div>
                      <div className="flex gap-2 items-center flex-wrap">
                        <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 font-medium text-xs">
                          {analysis.source_language}
                        </Badge>
                        <ArrowRight className="w-3 h-3 text-gray-400" />
                        <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200 font-medium text-xs">
                          {analysis.target_language}
                        </Badge>
                        {analysis.source_language_auto_detected === 1 && (
                          <Badge variant="outline" className="text-xs border-green-300 text-green-700 bg-green-50">
                            Auto-detected
                          </Badge>
                        )}
                        {analysis.input_type && analysis.input_type !== 'text' && (
                          <Badge variant="outline" className="text-xs capitalize">
                            {analysis.input_type}
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="relative">
                      <CardDescription className="line-clamp-3 text-sm text-gray-600 leading-relaxed">
                        {analysis.original_text}
                      </CardDescription>
                      <div className="mt-4 flex items-center text-indigo-600 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        View Analysis
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
