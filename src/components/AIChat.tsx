import React, { useState } from 'react';
import { Bot, User, Send, Sparkles, AlertTriangle, ShieldCheck, DollarSign, Clock, HelpCircle } from 'lucide-react';
import { CandidateRoute, DisruptionState, JourneyQueryParams } from '../types/journey';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  metadata?: {
    recommendedRouteName?: string;
    expectedArrival?: string;
    riskLevel?: string;
    cost?: number;
  };
}

interface AIChatProps {
  recommendedRoute: CandidateRoute | null;
  allRoutes: CandidateRoute[];
  disruptionState: DisruptionState;
  queryParams: JourneyQueryParams;
}

export const AIChat: React.FC<AIChatProps> = ({
  recommendedRoute,
  allRoutes,
  disruptionState,
  queryParams
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'ai',
      text: `Hello! I am your Smart Journey AI Assistant. I continuously monitor real-time transport schedules, historical disruption risks, and user travel priorities.\n\nCurrently monitoring ${allRoutes.length} candidate routes from ${queryParams.origin} to ${queryParams.destination} (Arrive by ${queryParams.targetArrivalTime}). How can I assist you?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      metadata: recommendedRoute ? {
        recommendedRouteName: recommendedRoute.title,
        expectedArrival: recommendedRoute.expectedArrivalTime,
        riskLevel: recommendedRoute.riskLevel,
        cost: recommendedRoute.totalCostINR
      } : undefined
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');

  const suggestedQuestions = [
    "Why did you choose this route?",
    "My train is delayed. What should I do?",
    "What is the cheapest route?",
    "Which route is safest?"
  ];

  const handleSendMessage = (queryText: string) => {
    if (!queryText.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');

    // Generate dynamic response using actual engine state
    setTimeout(() => {
      const response = generateAIResponse(queryText, recommendedRoute, allRoutes, disruptionState, queryParams);
      setMessages(prev => [...prev, response]);
    }, 400);
  };

  return (
    <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              AI Journey Assistant
              <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 text-[10px] font-mono font-bold">
                CONTEXT-AWARE ENGINE
              </span>
            </h3>
            <p className="text-xs text-slate-400">Ask questions regarding active disruptions, route ranking math, or delay advice.</p>
          </div>
        </div>
      </div>

      {/* Suggested Questions Pills */}
      <div className="space-y-1.5">
        <p className="text-[11px] font-mono text-slate-400 uppercase">Suggested Prompts:</p>
        <div className="flex flex-wrap gap-2">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-cyan-300 text-xs font-medium transition-all"
            >
              "{q}"
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Feed */}
      <div className="h-[360px] overflow-y-auto space-y-4 p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
              msg.sender === 'user'
                ? 'bg-blue-600 text-white'
                : 'bg-cyan-600 text-white'
            }`}>
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`space-y-2 max-w-[85%] ${msg.sender === 'user' ? 'text-right' : ''}`}>
              <div className={`p-4 rounded-2xl text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : 'bg-slate-800 text-slate-100 border border-slate-700/80 rounded-tl-none'
              }`}>
                <p className="whitespace-pre-line">{msg.text}</p>
              </div>

              {msg.metadata && (
                <div className="p-3 rounded-xl bg-slate-900 border border-cyan-500/30 text-xs space-y-1.5 text-left">
                  <div className="flex items-center justify-between text-[11px] text-cyan-400 font-mono font-bold">
                    <span>LIVE ENGINE RECOMMENDATION</span>
                    <span>{msg.metadata.riskLevel} RISK</span>
                  </div>
                  <p className="font-bold text-white">{msg.metadata.recommendedRouteName}</p>
                  <div className="flex items-center gap-4 text-[11px] text-slate-400">
                    <span>Arrival: <strong className="text-white">{msg.metadata.expectedArrival}</strong></span>
                    <span>Fare: <strong className="text-white">₹{msg.metadata.cost}</strong></span>
                  </div>
                </div>
              )}

              <span className="text-[10px] text-slate-400 font-mono block px-1">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputQuery);
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={inputQuery}
          onChange={e => setInputQuery(e.target.value)}
          placeholder="Ask AI Assistant about route choices, delays, or costs..."
          className="flex-1 px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all"
        />
        <button
          type="submit"
          disabled={!inputQuery.trim()}
          className="px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-2 transition-all"
        >
          <Send className="w-4 h-4" />
          Send
        </button>
      </form>

    </div>
  );
};

function generateAIResponse(
  query: string,
  recommendedRoute: CandidateRoute | null,
  allRoutes: CandidateRoute[],
  disruptionState: DisruptionState,
  queryParams: JourneyQueryParams
): Message {
  const lower = query.toLowerCase();
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // 1. Why did you choose this route?
  if (lower.includes('why') || lower.includes('choose') || lower.includes('rationale')) {
    if (!recommendedRoute) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: "Please plan a journey first using the Journey Planner to receive custom route scoring explanations.",
        timestamp
      };
    }

    return {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      text: `I recommended **${recommendedRoute.title}** because it yielded the highest mathematical utility score (${recommendedRoute.utilityScore}/100) based on your selected "${queryParams.priority.toUpperCase()}" priority.\n\n${recommendedRoute.explanation}`,
      timestamp,
      metadata: {
        recommendedRouteName: recommendedRoute.title,
        expectedArrival: recommendedRoute.expectedArrivalTime,
        riskLevel: recommendedRoute.riskLevel,
        cost: recommendedRoute.totalCostINR
      }
    };
  }

  // 2. Train delayed / what should I do?
  if (lower.includes('delayed') || lower.includes('what should i do') || lower.includes('disruption')) {
    if (disruptionState.trainDelayMinutes > 0) {
      const bestAlternative = allRoutes.find(r => !r.deadlineBreached && !r.segments.some(s => s.mode === 'train'));
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: `⚠️ **Active Disruption Detected**: Train T101 is currently delayed by ${disruptionState.trainDelayMinutes} minutes.\n\nI evaluated ${allRoutes.length} available multimodal candidate routes.\n\nBecause train arrival is pushed back, I recommend switching to **${bestAlternative ? bestAlternative.title : recommendedRoute?.title}**. This route bypasses the congested rail corridor and reaches Vellore safely before your ${queryParams.targetArrivalTime} deadline.`,
        timestamp,
        metadata: bestAlternative ? {
          recommendedRouteName: bestAlternative.title,
          expectedArrival: bestAlternative.expectedArrivalTime,
          riskLevel: bestAlternative.riskLevel,
          cost: bestAlternative.totalCostINR
        } : undefined
      };
    }

    return {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      text: `Currently, train services are operating normally with 0 min active delays. However, historical disruption probability on the Arakkonam track section is 62%. If a delay occurs, our risk engine will automatically reroute you to the TNSTC Deluxe Bus or Metro Express bypass.`,
      timestamp
    };
  }

  // 3. Cheapest route query
  if (lower.includes('cheap') || lower.includes('cost') || lower.includes('fare')) {
    const cheapestRoute = [...allRoutes].sort((a, b) => a.totalCostINR - b.totalCostINR)[0];
    return {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      text: `The absolute cheapest option available is **${cheapestRoute.title}** costing only **₹${cheapestRoute.totalCostINR}**.\n\nExpected arrival: ${cheapestRoute.expectedArrivalTime} (Duration: ${cheapestRoute.totalTimeMinutes} min).`,
      timestamp,
      metadata: {
        recommendedRouteName: cheapestRoute.title,
        expectedArrival: cheapestRoute.expectedArrivalTime,
        riskLevel: cheapestRoute.riskLevel,
        cost: cheapestRoute.totalCostINR
      }
    };
  }

  // 4. Safest / most reliable query
  if (lower.includes('safe') || lower.includes('reliable') || lower.includes('risk')) {
    const safestRoute = [...allRoutes].sort((a, b) => a.riskScore - b.riskScore)[0];
    return {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      text: `The safest and most reliable option with the lowest disruption probability is **${safestRoute.title}** (Risk Score: ${safestRoute.riskScore}%, Level: ${safestRoute.riskLevel}).\n\nIt features dedicated highway transit with a historical delay probability of only ${safestRoute.historicalDelayProbability}%.`,
      timestamp,
      metadata: {
        recommendedRouteName: safestRoute.title,
        expectedArrival: safestRoute.expectedArrivalTime,
        riskLevel: safestRoute.riskLevel,
        cost: safestRoute.totalCostINR
      }
    };
  }

  // Fallback default response
  return {
    id: `ai-${Date.now()}`,
    sender: 'ai',
    text: `I have analyzed your query against the live transport dataset (${allRoutes.length} candidate options for ${queryParams.origin} → ${queryParams.destination}).\n\nCurrently, **${recommendedRoute?.title}** is ranked #1 with an expected arrival time of ${recommendedRoute?.expectedArrivalTime} (Risk: ${recommendedRoute?.riskLevel}). Let me know if you would like me to compare costs or simulate disruptions!`,
    timestamp,
    metadata: recommendedRoute ? {
      recommendedRouteName: recommendedRoute.title,
      expectedArrival: recommendedRoute.expectedArrivalTime,
      riskLevel: recommendedRoute.riskLevel,
      cost: recommendedRoute.totalCostINR
    } : undefined
  };
}
