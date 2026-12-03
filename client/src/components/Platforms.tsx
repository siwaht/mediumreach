import React from 'react';
import { MessageCircle, Phone, BarChart3, ScanEye, Zap, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    name: 'Messaging AI Agents',
    icon: <MessageCircle className="h-8 w-8" />,
    description:
      'Personal, one-to-one conversations on the apps your customers already use. Agentic flows qualify, book, and take payment in-chat, with one memory across every channel.',
    channels: ['WhatsApp', 'Instagram', 'Messenger', 'Telegram', 'RCS & SMS', 'Website chat'],
    points: [
      'Replies in seconds to DMs, comments, and story replies',
      'Follow-ups, reminders, and opt-in campaigns that finish the task',
      'In-chat catalogues, bookings, and payments',
      'Understands voice notes, photos, and documents customers send',
    ],
    color: 'bg-green-500',
    textColor: 'text-green-600',
  },
  {
    name: 'Voice AI Agents',
    icon: <Phone className="h-8 w-8" />,
    description:
      'Real-time, human-like voice agents that answer and make calls, handle interruptions naturally, and follow up by message so nothing gets lost between a call and a chat.',
    channels: ['Phone lines', 'WhatsApp calls', 'Web voice', 'Call + message'],
    points: [
      'Inbound reception, bookings, and order taking, 24/7',
      'Outbound reminders, lead follow-up, and surveys',
      'Low-latency, natural speech with mid-call language switching',
      'Sends a WhatsApp or SMS summary after every call',
    ],
    color: 'bg-indigo-500',
    textColor: 'text-indigo-600',
  },
  {
    name: 'Data & Analytics for AI',
    icon: <BarChart3 className="h-8 w-8" />,
    description:
      'Agents are only as good as their context. We make your data AI-ready and give every agent reliable knowledge, memory, and answers you can act on.',
    channels: ['AI-ready data', 'Knowledge bases (RAG)', 'Agent memory', 'Conversation insights'],
    points: [
      'Clean, structure, and connect data from your CRM, files, and tools',
      'Private RAG knowledge bases so agents answer from your facts',
      'Ask questions about your business in plain language and get charts back',
      'Intent, sentiment, and lead trends across every chat and call',
    ],
    color: 'bg-orange-500',
    textColor: 'text-orange-600',
  },
  {
    name: 'Vision AI',
    icon: <ScanEye className="h-8 w-8" />,
    description:
      'Multimodal agents that read documents, understand images, and watch video, then take the next step: raising a ticket, updating a record, or alerting your team.',
    channels: ['Document AI', 'Image understanding', 'Video analytics', 'Visual inspection'],
    points: [
      'Extract data from invoices, IDs, receipts, and forms',
      'Visual product search and damage or claim photo checks',
      'Camera analytics for footfall, queues, and safety alerts',
      'Quality and defect checks on products and stock',
    ],
    color: 'bg-pink-500',
    textColor: 'text-pink-600',
  },
];

const extras = [
  {
    name: 'Agentic Workflow Automation',
    icon: Zap,
    description: 'Background agents that plan, use your tools, and finish multi-step work: updating your CRM, chasing leads, and routing tasks.',
  },
  {
    name: 'Custom AI Agents',
    icon: Settings,
    description: 'Internal copilots, multi-agent teams, or a process unique to your business, designed around how you work.',
  },
];

const Platforms = () => {
  return (
    <section 
      id="platforms"
      className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-white via-gray-50/30 to-white relative"
      aria-labelledby="platforms-heading"
      data-testid="platforms-section"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 
            id="platforms-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 sm:mb-6 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent"
            data-testid="text-platforms-title"
          >
            Agentic AI for Messaging, Voice, Data, and Vision
          </h2>
          <p 
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0"
            data-testid="text-platforms-description"
          >
            Agents that don't just reply — they reason, use your tools, and finish the job. Messaging, voice, data, and vision on one knowledge base and one customer history.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.article
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl p-5 sm:p-7 shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-200/70 hover:border-transparent hover:-translate-y-1 relative overflow-hidden"
              data-testid={`platform-card-${index}`}
              aria-labelledby={`platform-title-${index}`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-indigo-500/5 to-violet-500/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500" aria-hidden="true"></div>
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div 
                  className={`${service.color} w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}
                  aria-hidden="true"
                >
                  {service.icon}
                </div>
                <h3 
                  id={`platform-title-${index}`}
                  className={`text-lg sm:text-xl font-bold ${service.textColor}`}
                  data-testid={`text-platform-title-${index}`}
                >
                  {service.name}
                </h3>
              </div>
              <p 
                className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4 relative z-10"
                data-testid={`text-platform-description-${index}`}
              >
                {service.description}
              </p>
              <ul className="flex flex-wrap gap-2 mb-4 relative z-10" aria-label={`${service.name} channels and capabilities`}>
                {service.channels.map((channel) => (
                  <li
                    key={channel}
                    className="text-xs font-medium text-gray-700 bg-gray-100 rounded-full px-3 py-1"
                  >
                    {channel}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2 relative z-10">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start text-sm sm:text-base text-gray-600">
                    <span className={`${service.color} w-1.5 h-1.5 rounded-full mt-2 mr-3 flex-shrink-0`} aria-hidden="true"></span>
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-6xl mx-auto mt-6 sm:mt-8">
          {extras.map((extra) => {
            const Icon = extra.icon;
            return (
              <div
                key={extra.name}
                className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-md border border-slate-200/70"
                data-testid={`platform-extra-${extra.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="bg-gradient-to-br from-indigo-500 to-violet-500 w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0" aria-hidden="true">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">{extra.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{extra.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Platforms;
