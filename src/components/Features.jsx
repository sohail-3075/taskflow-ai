import React from 'react';
import { Brain, Calendar, BarChart3, Users, Zap, CheckCircle } from 'lucide-react';

const featuresList = [
  {
    icon: <Brain className="h-8 w-8 text-indigo-400" />,
    title: "AI Smart Prioritization",
    description: "Our machine learning brain automatically ranks your daily tasks based on deadlines and task importance."
  },
  {
    icon: <Calendar className="h-8 w-8 text-purple-400" />,
    title: "Auto-Scheduling",
    description: "Say goodbye to calendar chaos. TaskFlow AI schedules meetings and deep-work blocks automatically."
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-pink-400" />,
    title: "Insightful Analytics",
    description: "Track your productivity trends and team velocity with highly visual, easy-to-read weekly reports."
  },
  {
    icon: <Users className="h-8 w-8 text-indigo-400" />,
    title: "Seamless Collaboration",
    description: "Keep everyone in sync. Assign tasks, share project boards, and chat instantly inside the workspace."
  },
  {
    icon: <Zap className="h-8 w-8 text-purple-400" />,
    title: "Instant Integrations",
    description: "Connect easily with the tools you already use like Slack, GitHub, Notion, and Google Workspace."
  },
  {
    icon: <CheckCircle className="h-8 w-8 text-pink-400" />,
    title: "Progress Auto-Tracking",
    description: "Keep projects moving forward. TaskFlow tracks workflow completions and updates stakeholders automatically."
  }
];

const Features = () => {
  return (
    <section id="features" className="py-20 md:py-28 bg-slate-950 relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute bottom-0 right-1/4 w-100 h-100 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Content */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="text-base text-indigo-400 font-semibold tracking-wide uppercase">Features</h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How TaskFlow AI Elevates Your Workspace
          </p>
          <p className="mt-4 text-lg text-slate-400">
            Everything you need to streamline and scale your workflows without micromanaging.
          </p>
        </div>

        {/* Reusable Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((feature, index) => (
            <div 
              key={index} 
              className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-slate-700/80 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/5 group"
            >
              <div className="mb-5 p-3 bg-slate-900 rounded-xl inline-block group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;