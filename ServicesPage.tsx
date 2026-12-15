import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from './components/Icons';

const services = [
  {
    Icon: Icons.IconIT,
    title: 'Dedicated Developers',
    slug: '/dedicated-developers',
    description: 'Recruit remote software developers to support your product team, applications and internal tools. Your team defines the stack, priorities and delivery process.',
    benefits: ['Web and backend development', 'Full stack and mobile roles', 'Feature and maintenance work', 'Team-led code review'],
  },
  {
    Icon: Icons.IconMagnify,
    title: 'QA & Testing',
    slug: '/qa-testing',
    description: 'Find QA professionals to help plan and run manual or automated checks within your existing development and release workflow.',
    benefits: ['Test case design', 'Functional and regression checks', 'Automation support', 'Clear defect reporting'],
  },
  {
    Icon: Icons.IconSatellite,
    title: 'DevOps Engineering',
    slug: '/devops-engineering',
    description: 'Recruit DevOps talent for CI/CD, cloud operations, infrastructure automation and monitoring under your engineering team’s direction.',
    benefits: ['CI/CD workflows', 'Cloud operations', 'Infrastructure as code', 'Monitoring and runbooks'],
  },
];

export const ServicesPage: React.FC<{ onAction: (t: 'Employer') => void }> = ({ onAction }) => (
  <section id="services" className="pt-32 md:pt-48 pb-20 md:pb-32 w-full overflow-x-hidden scroll-mt-24">
    <div className="container mx-auto px-6">
      <header className="text-center max-w-4xl mx-auto mb-14 md:mb-20">
        <p className="font-manrope text-[#64FFDA] text-xs font-bold uppercase tracking-[0.35em] mb-5">Technical Staffing</p>
        <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">Engineering talent for your team</h2>
        <p className="text-base md:text-xl text-slate-400 leading-relaxed">ConnectCare helps businesses recruit remote technical professionals from India. Your team chooses the hire and owns technical direction, access and delivery.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {services.map(({ Icon, title, slug, description, benefits }, index) => (
          <motion.article key={slug} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="glass-card border border-white/10 rounded-3xl p-7 md:p-9 flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-[#64FFDA]/10 flex items-center justify-center text-[#64FFDA] mb-6"><Icon size={30} /></div>
            <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
            <p className="text-slate-400 leading-relaxed mb-6">{description}</p>
            <ul className="space-y-3 text-sm text-slate-300 mb-8 flex-grow">{benefits.map((benefit) => <li key={benefit} className="flex gap-3"><span className="text-[#64FFDA]" aria-hidden="true">✓</span><span>{benefit}</span></li>)}</ul>
            <a href={slug} className="inline-flex items-center justify-center rounded-xl border border-[#64FFDA]/40 text-[#64FFDA] px-5 py-4 font-bold hover:bg-[#64FFDA] hover:text-black transition-colors">Explore {title}</a>
          </motion.article>
        ))}
      </div>
      <div className="mt-14 text-center">
        <p className="text-slate-400 mb-5">Tell us about the technical role you need to fill.</p>
        <button onClick={() => onAction('Employer')} className="bg-[#64FFDA] text-[#020617] px-8 py-4 rounded-xl font-bold hover:brightness-110">Enquire about technical staffing</button>
      </div>
    </div>
  </section>
);
