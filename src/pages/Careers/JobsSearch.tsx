import React, { useState } from 'react';
import { Section } from '../../components/shared/Section';
import { Hero } from '../../components/shared/Hero';
import { JOBS } from '../../data';
import { Search, MapPin, Briefcase, Filter, X, ChevronRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Link } from 'react-router-dom';

export const JobsSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const departments = ['All', ...new Set(JOBS.map(job => job.department))];

  const filteredJobs = JOBS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = departmentFilter === 'All' || job.department === departmentFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Hero */}
      <Hero 
        image="https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=2070&auto=format&fit=crop"
        status="CAREERS"
        title="OPPORTUNITIES"
        subtitle="Find your next opportunity at JW Marriott Auckland."
        height="60vh"
      />

      {/* Search Bar Container */}
      <div className="relative z-30 -mt-10 max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="bg-[#FCFBF8] border border-black/10 shadow-sm p-4 md:p-6 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by job title, keyword or department" 
              className="w-full pl-12 pr-4 py-4 bg-transparent border border-black/10 text-[#121212] placeholder:text-black/40 focus:outline-none focus:border-black/30 font-serif italic text-lg transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative md:w-1/3 hidden md:block">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40 w-5 h-5" />
            <input 
              type="text" 
              value="Auckland, New Zealand" 
              disabled
              className="w-full pl-12 pr-4 py-4 bg-black/5 border border-transparent text-black/50 cursor-not-allowed font-serif italic text-lg"
            />
          </div>
          <Button 
            className="py-4 px-10 h-auto tracking-[0.15em] border-[#121212] bg-[#121212] text-[#FAF9F6] hover:bg-transparent hover:text-[#121212] transition-colors whitespace-nowrap"
            onClick={() => {}} 
          >
            SEARCH
          </Button>
        </div>
      </div>

      <Section className="py-16 lg:py-24" background="transparent">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          
          <div className="flex flex-col lg:flex-row gap-12 xl:gap-16">
            
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden">
              <Button variant="outline" className="w-full flex items-center justify-center gap-2 border-[#121212] text-[#121212] h-14 tracking-[0.15em]" onClick={() => setIsFilterOpen(true)}>
                <Filter className="w-4 h-4" /> FILTERS
              </Button>
            </div>

            {/* Sidebar Filters */}
            <div className={`
              fixed inset-0 z-50 bg-[#FAF9F6] p-6 lg:p-0 transform transition-transform duration-300 overflow-y-auto 
              lg:static lg:bg-transparent lg:transform-none lg:w-[280px] shrink-0
              ${isFilterOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
              <div className="flex justify-between items-center lg:hidden mb-10 border-b border-black/10 pb-6">
                <h2 className="font-serif text-2xl text-[#121212]">Filters</h2>
                <button onClick={() => setIsFilterOpen(false)} className="text-black/50 hover:text-black transition-colors"><X className="w-6 h-6" /></button>
              </div>

              <div className="space-y-12">
                <div>
                  <h3 className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 border-b border-black/10 pb-4 mb-6">Career Area</h3>
                  <div className="space-y-4">
                    {departments.map(dept => (
                      <label key={dept} className="flex items-center space-x-4 cursor-pointer group">
                        <input 
                          type="radio" 
                          name="department" 
                          value={dept}
                          checked={departmentFilter === dept}
                          onChange={(e) => {
                            setDepartmentFilter(e.target.value);
                            if (window.innerWidth < 1024) setIsFilterOpen(false);
                          }}
                          className="w-4 h-4 text-[#121212] border-black/20 focus:ring-0 focus:ring-offset-0 appearance-none checked:bg-[#121212] rounded-full border transition-colors cursor-pointer"
                        />
                        <span className={`text-sm font-medium transition-colors ${departmentFilter === dept ? 'text-[#121212]' : 'text-black/60 group-hover:text-black'}`}>
                          {dept}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div className="hidden lg:block">
                  <h3 className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 border-b border-black/10 pb-4 mb-6">Location</h3>
                  <div className="space-y-4">
                    <label className="flex items-center space-x-4 cursor-not-allowed opacity-50">
                      <input type="checkbox" checked readOnly className="w-4 h-4 text-[#121212] border-black/20 bg-[#121212] rounded-none appearance-none" />
                      <span className="text-sm font-medium text-[#121212]">JW Marriott Auckland</span>
                    </label>
                  </div>
                </div>

                <div className="hidden lg:block">
                  <h3 className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 border-b border-black/10 pb-4 mb-6">Job Type</h3>
                  <div className="space-y-4">
                    <label className="flex items-center space-x-4 cursor-not-allowed opacity-50">
                      <input type="checkbox" checked readOnly className="w-4 h-4 text-[#121212] border-black/20 bg-[#121212] rounded-none appearance-none" />
                      <span className="text-sm font-medium text-[#121212]">Full Time</span>
                    </label>
                  </div>
                </div>

              </div>

              <div className="mt-12 lg:hidden">
                <Button className="w-full h-14 border-[#121212] bg-[#121212] text-[#FAF9F6] tracking-[0.15em]" onClick={() => setIsFilterOpen(false)}>APPLY FILTERS</Button>
              </div>
            </div>

            {/* Job Listings */}
            <div className="flex-1 min-w-0">
              <div className="mb-10 pb-6 border-b border-black/10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-serif text-[#121212] mb-2 uppercase tracking-tight">Current Opportunities</h2>
                  <p className="font-serif italic text-lg text-black/60">
                    {filteredJobs.length} {filteredJobs.length === 1 ? 'Opportunity' : 'Opportunities'}
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                {filteredJobs.length === 0 ? (
                  <div className="py-20 text-center border border-black/10 bg-[#FCFBF8] p-6">
                    <h3 className="text-2xl font-serif text-[#121212] mb-4 uppercase tracking-tight">No Opportunities Found</h3>
                    <p className="text-black/60 font-serif italic mb-8 max-w-md mx-auto text-lg">
                      Try adjusting your search or filters.
                    </p>
                    <Button 
                      onClick={() => {
                        setSearchTerm(''); 
                        setDepartmentFilter('All');
                      }}
                      className="tracking-[0.15em] h-12 px-8 border-[#121212] bg-transparent text-[#121212] hover:bg-[#121212] hover:text-[#FAF9F6] transition-colors"
                    >
                      CLEAR FILTERS
                    </Button>
                  </div>
                ) : (
                  filteredJobs.map(job => (
                    <Link 
                      key={job.id} 
                      to={`/careers/job/${job.id}`}
                      className="block group focus:outline-none focus:ring-2 focus:ring-[#121212] focus:ring-offset-4 focus:ring-offset-[#FAF9F6]"
                    >
                      <div className="bg-[#FCFBF8] border border-black/10 hover:border-black/30 p-6 md:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative overflow-hidden">
                        
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-2xl md:text-[28px] font-serif leading-tight mb-2 text-[#121212] group-hover:text-black/70 transition-colors">
                              {job.title}
                            </h3>
                            <div className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/40 mb-6">{job.department}</div>
                            
                            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-sm font-medium text-black/60 mb-8">
                              <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 opacity-50" /> {job.location || 'JW Marriott Auckland'}</span>
                              <span className="flex items-center"><Briefcase className="w-4 h-4 mr-2 opacity-50" /> {job.type || 'Full Time'}</span>
                            </div>
                            
                            <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-widest text-black/40 font-bold">
                              <span>REF: {job.id}</span>
                              {job.posted && (
                                <>
                                  <span className="text-black/20 hidden sm:inline">|</span> 
                                  <span className="hidden sm:inline">POSTED: {new Date(job.posted).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                </>
                              )}
                            </div>
                          </div>
                          
                          <div className="mt-4 md:mt-0 flex items-center md:h-full pt-2 md:pl-8 shrink-0 border-t border-black/5 md:border-t-0 md:border-l">
                            <span className="inline-flex items-center uppercase text-[11px] tracking-[0.2em] font-bold text-[#121212] group-hover:text-black/60 transition-colors">
                              VIEW POSITION 
                              <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                            </span>
                          </div>
                        </div>

                      </div>
                    </Link>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};
