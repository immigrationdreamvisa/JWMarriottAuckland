import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { JOBS } from '../../data';
import { Section } from '../../components/shared/Section';
import { Button } from '../../components/ui/Button';
import { ChevronLeft } from 'lucide-react';

export const JobDetail = () => {
  const { referenceId } = useParams<{ referenceId: string }>();
  const job = JOBS.find(j => j.id === referenceId);
  const navigate = useNavigate();

  if (!job) {
    return (
      <Section background="cream" className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-serif mb-4">JOB NOT FOUND</h1>
          <Button onClick={() => navigate('/careers')}>BACK TO CAREERS</Button>
        </div>
      </Section>
    );
  }

  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12 pt-12">
        
        <Link to="/careers/jobs" className="inline-flex items-center text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 hover:text-black transition-colors mb-12">
          <ChevronLeft className="w-4 h-4 mr-1" /> BACK TO SEARCH
        </Link>

        <div className="bg-transparent border border-black/10 p-8 md:p-16">
          
          <div className="border-b border-black/10 pb-12 mb-12">
            <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-4">{job.department}</p>
            <h1 className="text-4xl md:text-6xl font-serif leading-[0.9] tracking-tight mb-8">{job.title}</h1>
            
            <div className="flex flex-wrap gap-x-6 gap-y-4 text-sm font-medium text-black/60">
              <div>{job.property}</div>
              <div className="hidden sm:block text-black/20">|</div>
              <div>{job.location}</div>
              <div className="hidden sm:block text-black/20">|</div>
              <div>{job.type}</div>
              <div className="hidden sm:block text-black/20">|</div>
              <div>Posted: {new Date(job.posted).toLocaleDateString()}</div>
            </div>

            <div className="mt-12">
               <Button onClick={() => navigate(`/careers/apply/${job.id}`)} size="lg" className="w-full sm:w-auto h-14 px-12 tracking-[0.15em] border-[#121212] text-[#121212] hover:bg-[#121212] hover:text-[#FAF9F6]">APPLY NOW</Button>
            </div>
          </div>

          <div className="space-y-12 text-black/70 font-medium leading-relaxed">
            <section>
              <h2 className="text-2xl font-serif text-[#121212] mb-6">Position Summary</h2>
              <div className="space-y-4">
                {job.description.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#121212] mb-4">Key Responsibilities</h2>
              <ul className="list-disc pl-5 space-y-2">
                {job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#121212] mb-4">Qualifications & Requirements</h2>
              <ul className="list-disc pl-5 space-y-2">
                {job.qualifications.map((q, i) => <li key={i}>{q}</li>)}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#121212] mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((s, i) => (
                  <span key={i} className="px-4 py-2 border border-black/10 text-xs font-medium uppercase tracking-widest">{s}</span>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#121212] mb-4">Benefits</h2>
              <ul className="list-disc pl-5 space-y-2">
                {job.benefits.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </section>
          </div>

          <div className="mt-16 pt-12 border-t border-black/10">
               <Button onClick={() => navigate(`/careers/apply/${job.id}`)} size="lg" className="w-full sm:w-auto h-14 px-12 tracking-[0.15em] border-[#121212] text-[#121212] hover:bg-[#121212] hover:text-[#FAF9F6]">APPLY NOW</Button>
          </div>
          
        </div>
      </div>
    </div>
  );
};
