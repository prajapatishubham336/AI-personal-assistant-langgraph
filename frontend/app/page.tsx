import {
  Activity,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Database,
  GitBranch,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { AssistantPanel } from "@/components/AssistantPanel";

const agents = [
  { name: "Chat Agent", detail: "Conversation & reasoning", status: "Ready", icon: BrainCircuit },
  { name: "Research Agent", detail: "Web research & summaries", status: "Ready", icon: Activity },
  { name: "Coding Agent", detail: "Code & development help", status: "Ready", icon: GitBranch },
  { name: "File Agent", detail: "Markdown document creation", status: "Ready", icon: Database },
];

export default function HomePage() {
  return (
    <main className="app-shell">
      <Sidebar />
      <div className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> Overview</div>
          <div className="topbar-right">
            <span className="secure-label"><ShieldCheck size={15} /> Private workspace</span>
            <div className="top-avatar" title="Shubham">S</div>
          </div>
        </header>

        <div className="dashboard-content">
          <AssistantPanel />

          <section className="agents-section">
            <div className="section-heading">
              <div>
                <h2>Your agent team</h2>
                <p>Specialist agents ready to take on different kinds of work.</p>
              </div>
              <a href="#" className="view-all">View agents <ArrowUpRight size={15} /></a>
            </div>
            <div className="agent-grid">
              {agents.map((agent) => {
                const Icon = agent.icon;
                return (
                  <div className="agent-card" key={agent.name}>
                    <div className="agent-card-top">
                      <div className="agent-icon"><Icon size={19} /></div>
                      <span className="agent-status"><i /> {agent.status}</span>
                    </div>
                    <strong>{agent.name}</strong>
                    <p>{agent.detail}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <footer className="dashboard-footer">
            <div><Zap size={15} /> Powered by <strong>Groq</strong> and <strong>LangGraph</strong></div>
            <div><Bot size={15} /> Long-term memory: <strong>Pinecone (optional)</strong></div>
            <span>Created by Shubham</span>
          </footer>
        </div>
      </div>
    </main>
  );
}
