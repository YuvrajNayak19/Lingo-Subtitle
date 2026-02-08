import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { ArrowLeft, ExternalLink, Loader2, Sparkles, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/react-app/components/ui/card";
import { Badge } from "@/react-app/components/ui/badge";
import type { SubtitleAnalysisWithWords } from "@/shared/types";

export default function AnalysisView() {
  const { id } = useParams<{ id: string }>();
  const [analysis, setAnalysis] = useState<SubtitleAnalysisWithWords | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnalysis() {
      try {
        const response = await fetch(`/api/analyses/${id}`);
        if (response.ok) {
          const data = await response.json();
          console.log("Analysis data received:", {
            id: data.id,
            title: data.title,
            has_word_translations: !!data.word_translations,
            word_translations_type: typeof data.word_translations,
            word_translations_length: data.word_translations?.length,
            word_translations_array: Array.isArray(data.word_translations),
            first_translation: data.word_translations?.[0]
          });
          setAnalysis(data);
        }
      } catch (error) {
        console.error("Failed to fetch analysis:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchAnalysis();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50/30 to-pink-50">
        <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mb-4" />
        <p className="text-gray-600">Loading analysis...</p>
      </div>
    );
  }

  console.log("Current analysis state:", {
    analysis,
    hasWordTranslations: analysis?.word_translations,
    wordTranslationsLength: analysis?.word_translations?.length,
    isArray: Array.isArray(analysis?.word_translations)
  });
  
  if (!analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50/30 to-pink-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-20">
            <div className="mb-6">
              <div className="inline-block p-5 bg-gray-100 rounded-full">
                <Sparkles className="w-12 h-12 text-gray-400" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Analysis not found</h2>
            <p className="text-gray-600 mb-8 text-lg">The subtitle analysis you're looking for doesn't exist.</p>
            <Link to="/">
              <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Return Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Generate broken word-to-word translation for demo
  const getBrokenTranslation = () => {
    if (analysis.id === 1) {
      return "this cooking topic-marker very delicious is";
    } else if (analysis.id === 2) {
      return "today we-go to explore the city";
    } else if (analysis.id === 3) {
      return "love-do always side-at exist-because grateful-do";
    }
    return "Word-to-word translation would appear here...";
  };

  const getProperTranslation = () => {
    if (analysis.id === 1) {
      return "This dish is very delicious.";
    } else if (analysis.id === 2) {
      return "Today let's explore the city.";
    } else if (analysis.id === 3) {
      return "I love you. Thank you for always being by my side.";
    }
    return "Proper contextual translation would appear here...";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50/30 to-pink-50">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxMzksIDkyLCAyNDYsIDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <Link to="/">
            <Button variant="ghost" size="lg" className="hover:bg-white/50">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Browse
            </Button>
          </Link>
          {analysis.video_url && (
            <a href={analysis.video_url} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="shadow-sm hover:shadow-md transition-shadow">
                <ExternalLink className="w-5 h-5 mr-2" />
                Watch Video
              </Button>
            </a>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-gray-200">
            <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4 leading-tight">
              {analysis.title}
            </h1>
            <div className="flex gap-3 items-center flex-wrap">
              <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 font-semibold text-sm px-4 py-1.5">
                {analysis.source_language}
              </Badge>
              <span className="text-gray-400 text-lg">→</span>
              <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200 font-semibold text-sm px-4 py-1.5">
                {analysis.target_language}
              </Badge>
              {analysis.source_language_auto_detected === 1 && (
                <Badge className="bg-green-100 text-green-700 hover:bg-green-200 font-medium text-xs px-3 py-1">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Auto-detected
                </Badge>
              )}
              {analysis.input_type && (
                <Badge variant="outline" className="text-sm px-3 py-1 capitalize font-medium">
                  {analysis.input_type}
                </Badge>
              )}
            </div>
          </div>

          <Card className="bg-white/90 backdrop-blur-sm border-gray-200 shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 px-6 py-4 border-b border-gray-200">
              <CardTitle className="text-xl font-bold text-gray-900">Original Text</CardTitle>
            </div>
            <CardContent className="p-8">
              <p className="text-xl leading-relaxed text-gray-800 font-medium">
                {analysis.original_text}
              </p>
            </CardContent>
          </Card>

          {/* Translation Comparison */}
          {analysis.word_translations && analysis.word_translations.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-1 w-12 bg-gradient-to-r from-red-600 to-orange-600 rounded-full"></div>
                <h2 className="text-2xl font-bold text-gray-900">
                  See The Difference
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Broken Translation */}
                <Card className="bg-red-50/80 backdrop-blur-sm border-2 border-red-300 shadow-lg">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-6 h-6 text-red-600" />
                      <CardTitle className="text-xl font-bold text-red-900">
                        Word-to-Word Translation
                      </CardTitle>
                    </div>
                    <Badge className="bg-red-200 text-red-800 w-fit">❌ Broken & Confusing</Badge>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-lg font-medium text-red-900 leading-relaxed">
                      "{getBrokenTranslation()}"
                    </p>
                    <p className="text-sm text-red-700">
                      This is what typical translation tools give you - grammatically incorrect, missing context, and confusing to read.
                    </p>
                  </CardContent>
                </Card>

                {/* Proper Translation */}
                <Card className="bg-green-50/80 backdrop-blur-sm border-2 border-green-300 shadow-lg">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                      <CardTitle className="text-xl font-bold text-green-900">
                        Lingo-Subtitle Translation
                      </CardTitle>
                    </div>
                    <Badge className="bg-green-200 text-green-800 w-fit">✓ Clear & Meaningful</Badge>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-lg font-medium text-green-900 leading-relaxed">
                      "{getProperTranslation()}"
                    </p>
                    <p className="text-sm text-green-700">
                      Our AI understands context, cultural nuances, and grammatical structure to deliver natural, meaningful translations.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {analysis.word_translations && analysis.word_translations.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-1 w-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
                <h2 className="text-3xl font-bold text-gray-900">
                  What Makes Word-to-Word Translation Broken?
                </h2>
              </div>
              
              <div className="grid gap-5">
                {analysis.word_translations
                  .sort((a, b) => a.position_index - b.position_index)
                .map((word) => (
                  <Card
                    key={word.id}
                    className="bg-white/95 backdrop-blur-sm border-l-4 border-l-indigo-500 hover:border-l-purple-500 hover:shadow-xl transition-all duration-300 group overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <CardHeader className="pb-4 relative">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className="font-mono text-xs text-gray-500 border-gray-300">
                              #{word.position_index + 1}
                            </Badge>
                            <CardTitle className="text-2xl font-bold text-gray-900">
                              {word.word_or_phrase}
                            </CardTitle>
                            <ArrowRight className="w-5 h-5 text-gray-400" />
                            <span className="text-xl font-semibold text-red-600">
                              {word.literal_translation}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="relative">
                      <div className="pl-12 pr-4">
                        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-indigo-200 rounded-lg p-4">
                          <div className="flex items-start gap-2 mb-2">
                            <AlertCircle className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                            <span className="text-xs font-bold text-indigo-900 uppercase tracking-wide">Why This Is Broken:</span>
                          </div>
                          <p className="text-gray-800 leading-relaxed text-base pl-7">
                            {word.contextual_meaning}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {(!analysis.word_translations || analysis.word_translations.length === 0) && (
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-dashed border-blue-300">
              <CardContent className="py-12 text-center">
                <Sparkles className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Word translations coming soon
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  This analysis is saved and ready. Word-by-word breakdowns will be automatically generated once the Lingo API integration is complete.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
