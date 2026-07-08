import { supabase } from "@/lib/supabase";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import Header from "../features/dashboard/Header";
import ChatInput from "../features/dashboard/image-analysis/components/ChatInput";
import Sidebar from "../features/dashboard/Sidebar";
import {
  EngineSelector,
  ResponseCard,
} from "../features/dashboard/image-analysis";

import {
  History as HistoryIcon,
  Shield,
  User,
  Key,
  Check,
  Trash2,
} from "lucide-react";
const Dashboard = () => {
  // App States
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const navigate = useNavigate();

  // Image Analysis States
  const [image, setImage] = useState(null);
  const [engine, setEngine] = useState("openrouter");
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState("idle");
  const [responseText, setResponseText] = useState("");

  // History List State (to record previous analyses)
  const [historyList, setHistoryList] = useState([]);

  // Handle Theme Toggle
  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Sync theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/", { replace: true });
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  // Actions
  const handleNewAnalysis = () => {
    setImage(null);
    setQuestion("");
    setStatus("idle");
    setResponseText("");
    setActiveTab("dashboard");
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      toast.error(error.message);
      return;
    }

    navigate("/");
  };

  const fetchHistory = async () => {

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("analyses")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setHistoryList(data);
  };

  const deleteAnalysis = async (id) => {
    console.log("Deleting:", id);

    const { data, error } = await supabase
      .from("analyses")
      .delete()
      .eq("id", id)
      .select();

    console.log("Deleted rows:", data);
    console.log("Delete error:", error);

    await fetchHistory();
  };

  const triggerAnalysis = async () => {

    if (!question.trim()) {

      toast.warning("Enter a prompt.");

      return;

    }

    setStatus("loading");

    try {

      const res = await api.post("/analyze", {

        engine,

        question,

        imageUrl: image?.imageUrl || null,

        storagePath: image?.storagePath || null,

      });
      setResponseText(res.data.response);
      toast.success("Analysis completed successfully!");
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { error } = await supabase
        .from("analyses")
        .insert({
          user_id: user.id,
          image_url: image?.imageUrl ?? null,
          question,
          engine,
          response: res.data.response,
        });

      if (error) {
        console.error("Supabase Insert Error:", error);
      }

      await fetchHistory();
      setStatus("success");

    } catch (err) {

      console.error(err);

      setStatus("idle");

      toast.error("Analysis failed.");

    }

  };

  return (
    <div className={`min-h-screen bg-background text-on-surface ${isDarkMode ? "dark" : ""}`}>
      {/* Sidebar Panel */}
      <Sidebar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onNewAnalysis={handleNewAnalysis}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div className="md:ml-[280px] min-h-screen flex flex-col transition-all duration-300">
        {/* Header (TopAppBar) */}
        <Header
          setMenuOpen={setMenuOpen}
          isDarkMode={isDarkMode}
          toggleTheme={toggleTheme}
        />

        {/* Dynamic Route Pages based on Sidebar Tabs */}
        <main className="flex-1 p-gutter max-w-container-max mx-auto w-full">
          {activeTab === "dashboard" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter animate-fade-in">
              {/* Left Column: Input and Setup */}
              <div className="lg:col-span-7 space-y-lg">

                <ChatInput
                  question={question}
                  onQuestionChange={setQuestion}
                  onAnalyze={triggerAnalysis}
                  loading={status === "loading"}
                  image={image}
                  onImageUpload={(imgData) => setImage(imgData)}
                  onRemoveImage={() => setImage(null)}
                />

                <EngineSelector
                  selectedEngine={engine}
                  onEngineChange={(engId) => setEngine(engId)}
                  hasImage={!!image}
                />

              </div>

              {/* Right Column: Preview and Output */}
              <div className="lg:col-span-5 space-y-lg">

                <ResponseCard status={status} responseText={responseText} />
              </div>
            </div>
          )}

          {activeTab === "history" && (
            <div className="space-y-lg max-w-4xl mx-auto animate-fade-in">
              <div className="flex items-center gap-md border-b border-outline-variant pb-md">
                <HistoryIcon className="text-primary w-8 h-8" />
                <div>
                  <h2 className="font-headline-md text-headline-md font-bold">
                    Analysis History
                  </h2>
                  <p className="font-label-md text-label-md text-on-surface-variant">
                    Review and search your past visual analysis runs.
                  </p>
                </div>
              </div>

              {historyList.length > 0 ? (
                <div className="space-y-md">
                  {historyList.map((item) => (
                    <div
                      key={item.id}
                      className="bg-surface-container-lowest border border-outline-variant rounded-xl p-md flex flex-col sm:flex-row gap-md hover:shadow-md transition-all cursor-pointer"
                      onClick={() => {
                        setImage({
                          imageUrl: item.image_url,
                        });

                        setQuestion(item.question);

                        setEngine(
                          item.engine.toLowerCase().includes("ollama")
                            ? "ollama"
                            : item.engine.toLowerCase().includes("yolo")
                              ? "yolo"
                              : "openrouter"
                        );

                        setResponseText(item.response);

                        setStatus("success");
                        setActiveTab("dashboard");
                      }}
                    >
                      <div className="w-full sm:w-28 aspect-video sm:aspect-square bg-surface-container rounded-lg overflow-hidden border border-outline-variant shrink-0">
                        <img
                          src={item.image_url}
                          alt="History item preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-xs">
                            <div className="flex justify-between items-start mb-xs">

                              <span className="font-label-sm text-label-sm text-primary font-semibold">
                                {item.engine}
                              </span>

                              <div className="flex items-center gap-3">

                                <span className="font-label-sm text-label-sm text-outline">
                                  {new Date(item.created_at).toLocaleString()}
                                </span>

                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteAnalysis(item.id);
                                  }}
                                  className="text-red-500 hover:text-red-700"
                                >
                                  <Trash2 size={18} />
                                </button>

                              </div>

                            </div>
                          </div>
                          <h3 className="font-label-md text-label-md font-bold mb-xs">
                            {item.question}
                          </h3>
                          <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                            {item.response}
                          </p>
                        </div>
                        <span className="text-primary font-label-sm text-label-sm mt-sm hover:underline">
                          Reload into Workspace &rarr;
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-2xl bg-surface-container-lowest border border-outline-variant rounded-xl">
                  <HistoryIcon className="w-16 h-16 opacity-25 mx-auto mb-md" />
                  <p className="font-body-md text-body-md">No history items found.</p>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;