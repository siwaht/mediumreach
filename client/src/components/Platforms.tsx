import React from 'react';
import { MessageCircle, Phone, BarChart3, ScanEye, Zap, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    name: 'Messaging AI Agents',
    icon: <MessageCircle className="h-8 w-8" />,
    description:
      'Personal, one-to-one conversations with every customer on the apps they already use. One agent remembers each customer across every channel.',
    channels: ['WhatsApp', 'Instagram', 'Messenger', 'Telegram', 'RCS & SMS', 'Website chat'],
    points: [
      'Replies in seconds to DMs, comments, and story replies',
      'Personalised follow-ups, reminders, and opt-in campaigns',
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
      'Natural, real-time voice agents that answer and make calls, then follow up by message so nothing gets lost between a call and a chat.',
    channels: ['Phone lines', 'WhatsApp calls', 'Web voice', 'Call + message'],
    points: [
      'Inbound reception, bookings, and order taking, 24/7',
      'Outbound reminders, lead follow-up, and surveys',
      'Handles interruptions and switches languages mid-call',
      'Sends a WhatsApp or SMS summary after every call',
    ],
    color: 'bg-indigo-500',
    textColor: 'text-indigo-600',
  },
  {
    name: 'Data & Analytics for AI',
    icon: <BarChart3 className="h-8 w-8" />,
    description:
      'Most AI projects fail on messy data. We get your data AI-ready and turn every conversation and record into answers you can act on.',
    channels: ['AI-ready data', 'Knowledge bases', 'Ask-your-data', 'Conversation insights'],
    points: [
      'Clean, structure, and connect data from your CRM, files, and tools',
      'Private knowledge bases (RAG) so agents answer from your facts',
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
      'AI that reads documents, understands images, and watches video, then takes the next step: raising a ticket, updating a record, or alerting your team.',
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
    name: 'Workflow Automation Agents',
    icon: Zap,
    description: 'Background agents that update your CRM, chase leads, and route tasks between your tools.',
  },
  {
    name: 'Custom AI Agents',
    icon: Settings,
    description: 'Internal assistants or a process unique to your business, designed around how you work.',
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
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
            data-testid="text-platforms-title"
          >
            AI for Messaging, Voice, Data, and Vision
          </h2>
          <p 
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0"
            data-testid="text-platforms-description"
          >
            Agents that talk to your customers on every channel, see what they send, and learn from your data. One knowledge base and one customer history behind all of it.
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
              className="group bg-white rounded-2xl p-5 sm:p-7 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-transparent hover:-translate-y-1 relative overflow-hidden"
              data-testid={`platform-card-${index}`}
              aria-labelledby={`platform-title-${index}`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500" aria-hidden="true"></div>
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
                className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-md border border-gray-100"
                data-testid={`platform-extra-${extra.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="bg-gradient-to-br from-blue-500 to-purple-500 w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0" aria-hidden="true">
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
