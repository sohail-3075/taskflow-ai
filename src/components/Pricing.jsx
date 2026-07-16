import React from 'react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Hobby",
    price: "$0",
    description: "Perfect for individuals starting out with automated task management.",
    features: [
      "Up to 3 active projects",
      "Basic AI task prioritization",
      "Standard templates",
      "Community support"
    ],
    cta: "Start Free",
    action: () => alert("Hobby Account Created! Welcome to TaskFlow."),
    popular: false
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "Ideal for power users and growing teams needing advanced scheduling.",
    features: [
      "Unlimited active projects",
      "Advanced AI auto-scheduling",
      "Custom integrations (Slack, Notion)",
      "Weekly analytics & reports",
      "Priority email support"
    ],
    cta: "Get Started Pro",
    action: () => alert("Redirecting to Pro Checkout Gateway ($19/mo)..."),
    popular: true
  },
  {
    name: "Enterprise",
    price: "$49",
    period: "/month",
    description: "For organizations demanding premium collaboration and maximum security.",
    features: [
      "Everything in Pro plan",
      "Unlimited team members",
      "Custom API access",
      "SAML SSO & Dedicated database",
      "24/7 Phone & Account support"
    ],
    cta: "Contact Sales",
    action: () => alert("Opening sales contact form..."),
    popular: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-indigo-400 font-semibold tracking-wide uppercase">Pricing Plans</h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Fair Pricing, No Hidden Fees.
          </p>
          <p className="mt-4 text-lg text-slate-400">
            Choose the workspace level that matches your speed. Scale up or down at any time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 relative ${
                plan.popular 
                  ? 'bg-slate-900 border-2 border-indigo-500 shadow-xl shadow-indigo-500/10 -translate-y-2' 
                  : 'bg-slate-900/30 border border-slate-800 hover:border-slate-700/80'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-semibold px-4 py-1.5 rounded-full tracking-wider uppercase">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-6 min-h-[40px]">{plan.description}</p>
                <div className="flex items-baseline mb-8">
                  <span className="text-4xl md:text-5xl font-extrabold text-white">{plan.price}</span>
                  {plan.period && <span className="text-slate-400 text-lg ml-1">{plan.period}</span>}
                </div>

                <div className="h-[1px] bg-slate-800 mb-8"></div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3 text-slate-300 text-sm">
                      <Check size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Functional CTA Button */}
              <button 
                onClick={plan.action}
                className={`w-full py-3.5 px-4 rounded-xl font-semibold transition-all duration-200 ${
                  plan.popular 
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;