'use client';

import { motion } from 'framer-motion';

type Achievement = {
  id: number;
  title: string;
  organization: string;
  type: string;
  date: string;
  logo?: string;
  logoBackground?: string;
  logoWide?: boolean;
  description: string;
};

export default function Achievements() {
  const achievements: Achievement[] = [
    {
      id: 3,
      title: 'Mitacs Globalink Internship — Interview Invitation',
      organization: 'University of Guelph · School of Computer Science',
      type: 'Research Internship',
      date: 'Nov 2026',
      logo: '/achievements/mitacs-logo.png',
      logoBackground: 'bg-black',
      logoWide: true,
      description: 'Invited to interview with Prof. Yulia Kotseruba after review of my application for the Mitacs Globalink Internship Program.',
    },
    {
      id: 1,
      title: 'Aspire Leaders Program',
      organization: 'HBS & Aspire Institute',
      type: 'Leadership',
      date: 'Oct 2025',
      logo: '/aspire_leaders_program_logo.jpg',
      description: 'Global Finalist selected from 45,228 applicants, participating in global leadership development and cross-cultural collaboration.',
    },
    {
      id: 2,
      title: 'Mentorship Program',
      organization: 'Global Mentorship Initiative',
      type: 'Professional',
      date: '2025',
      logo: '/gmi_logo.png',
      description: 'Selected for the 2025 cohort, receiving structured mentorship for professional growth and career development in technology.',
    },
  ];

  return (
    <div className="space-y-12 font-sans">
      <div className="space-y-4 text-center">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Key <span className="text-gradient">Achievements</span>
        </h2>
        <div className="mx-auto h-1 w-20 rounded-full bg-black/10" />
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {achievements.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative h-full"
          >
            <div className="glass flex h-full min-h-[320px] flex-col items-center rounded-[2.5rem] p-7 text-center transition-all duration-700 hover-glow sm:rounded-[3rem] sm:p-8">
              <div className="mb-5 flex h-16 w-full items-center justify-center">
                {item.logo && (
                  <div className={`${item.logoWide ? 'h-12 w-28 rounded-xl' : 'h-14 w-14 rounded-2xl'} ${item.logoBackground ?? 'bg-white'} flex shrink-0 items-center justify-center border border-black/5 p-2.5 shadow-sm transition-transform duration-300 group-hover:scale-105`}>
                    <img src={item.logo} alt={item.organization} className="w-full h-full object-contain" />
                  </div>
                )}
              </div>

              <h3 className="flex min-h-12 items-center justify-center font-display text-lg font-bold leading-snug text-black sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-black sm:text-[11px]">
                {item.type}
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-secondary">
                {item.organization}
              </p>
              <p className="mt-4 flex-grow text-sm leading-relaxed text-secondary">
                {item.description}
              </p>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                {item.date}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
