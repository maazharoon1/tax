import React, { useState } from 'react';
import { 
  Users, Award, ShieldCheck, Mail, ArrowRight, 
  CheckCircle2, Sparkles, Phone, Calendar 
} from 'lucide-react';
import { PageId, TeamMember } from '../types';
import { TEAM_MEMBERS } from '../data/mockData';
import { TeamCard } from '../components/TeamCard';

interface TeamViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
  onSelectAdvisor?: (member: TeamMember) => void;
}

export const TeamView: React.FC<TeamViewProps> = ({
  onNavigate,
  onOpenBooking,
  onSelectAdvisor,
}) => {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');

  const specialties = ['All', 'Tax Strategy', 'Corporate Accounting', 'Enrolled Agent', 'Financial Modeling', 'Client Operations'];

  const filteredMembers = TEAM_MEMBERS.filter((m) => {
    if (selectedSpecialty === 'All') return true;
    return m.role.toLowerCase().includes(selectedSpecialty.toLowerCase()) || 
           m.specialization.toLowerCase().includes(selectedSpecialty.toLowerCase());
  });

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            Advisory Leadership
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight">
            Meet the Partners & Senior Advisors.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Our multi-disciplinary team unites Certified Public Accountants (CPAs), Enrolled Agents (EAs), and Chartered Financial Analysts (CFAs) dedicated to rigorous fiduciary service.
          </p>

          {/* Specialties Filter */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {specialties.map((spec) => (
              <button
                key={spec}
                type="button"
                onClick={() => setSelectedSpecialty(spec)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  selectedSpecialty === spec
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredMembers.map((member) => (
            <TeamCard
              key={member.id}
              member={member}
              onContact={(m) => {
                if (onSelectAdvisor) onSelectAdvisor(m);
                onOpenBooking();
              }}
            />
          ))}
        </div>

        {/* Professional Standards Banner */}
        <div className="bg-navy-900 text-white rounded-3xl p-8 sm:p-12 mb-16 shadow-xl border border-navy-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs font-mono uppercase text-gold-400 font-bold tracking-wider">
                Fiduciary & Regulatory Standards
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                Every client is paired with a credentialed principal advisor.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Unlike mass-market tax franchises that outsource data entry to seasonal clerks, every Vantage client file is personally supervised and reviewed by a licensed CPA or EA before submission.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                onClick={onOpenBooking}
                className="w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-3.5 px-6 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Consultation With an Advisor</span>
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full bg-navy-800 hover:bg-navy-750 text-slate-200 font-semibold py-3 px-6 rounded-xl text-xs flex items-center justify-center gap-2 transition border border-navy-700"
              >
                <span>Contact Firm Operations</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
