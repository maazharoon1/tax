import React from 'react';
import { Mail, Linkedin, Award, Briefcase, ChevronRight } from 'lucide-react';
import { TeamMember } from '../types';

interface TeamCardProps {
  member: TeamMember;
  onContact?: (member: TeamMember) => void;
}

export const TeamCard: React.FC<TeamCardProps> = ({ member, onContact }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Advisor Image with clean overlay */}
        <div className="relative h-64 overflow-hidden bg-slate-100">
          <img
            src={member.image}
            alt={member.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-bold block">
              {member.credentials}
            </span>
            <h3 className="text-xl font-serif font-bold text-white tracking-tight">
              {member.name}
            </h3>
          </div>
        </div>

        {/* Info Body */}
        <div className="p-6 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-navy-900">{member.role}</span>
            <span className="text-slate-500 font-mono text-[11px]">{member.experience}</span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {member.bio}
          </p>

          <div className="pt-2 border-t border-slate-100">
            <span className="text-[11px] font-semibold text-slate-700 block mb-1">
              Core Specialization:
            </span>
            <span className="text-xs text-slate-600 leading-snug block bg-slate-50 p-2 rounded-lg border border-slate-200/60">
              {member.specialization}
            </span>
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3 text-slate-500">
          <a
            href={`mailto:${member.email}`}
            className="hover:text-navy-900 transition flex items-center gap-1"
            title={member.email}
          >
            <Mail className="w-4 h-4" />
          </a>
          <span className="text-slate-300">|</span>
          <span className="text-[11px] text-slate-500 font-mono">Senior Partner</span>
        </div>

        {onContact && (
          <button
            type="button"
            onClick={() => onContact(member)}
            className="text-xs font-semibold text-navy-900 hover:text-gold-600 flex items-center gap-1 transition"
          >
            <span>Consult</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
