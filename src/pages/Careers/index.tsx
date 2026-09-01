import React from 'react';
import { Hero } from '../../components/shared/Hero';
import { Section, SectionHeader } from '../../components/shared/Section';
import { Button } from '../../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';
import { ImageCard } from '../../components/shared/ImageCard';

export const Careers = () => {
  const navigate = useNavigate();
  
  return (
    <div className="bg-[#FAF9F6]">
      <Hero
        image="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop"
        status="Careers"
        title="Build Your Future With JW Marriott"
        subtitle="Discover opportunities to grow, learn and create exceptional experiences with a world-class hospitality team."
        buttons={
          <div className="flex flex-col sm:flex-row items-center gap-6 mt-8">
            <Button 
              size="lg" 
              onClick={() => navigate('/careers/jobs')}
              className="border-white text-white hover:bg-white hover:text-charcoal tracking-[0.15em]"
            >
              SEARCH CURRENT OPPORTUNITIES
            </Button>
            <Button 
              size="lg" 
              variant="ghost" 
              onClick={() => {
                const el = document.getElementById('life-at-jw');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-white hover:bg-white/10 tracking-[0.15em]"
            >
              DISCOVER LIFE AT JW MARRIOTT
            </Button>
          </div>
        }
        height="large"
      />

      <Section background="cream" className="border-b border-black/10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8">
            <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50">Why JW Marriott</p>
            <h2 className="text-4xl md:text-[56px] font-serif leading-[0.9] tracking-tight">A World of<br/>Opportunity</h2>
            <p className="text-lg leading-relaxed font-serif italic text-black/70">
              At JW Marriott, we believe that when you take care of your associates, they will take care of the guests. 
              We offer a world of opportunity for personal growth, wellbeing, and teamwork. 
            </p>
            <p className="font-medium text-sm leading-relaxed text-black/60">
              Join a team dedicated to genuine guest service, where your development is recognized and international opportunities await.
            </p>
          </div>
          <div className="lg:w-1/2">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop" 
                alt="JW Marriott Team" 
                className="w-full h-full object-cover "
              />
            </div>
          </div>
        </div>
      </Section>

      <Section id="life-at-jw" background="cream" className="border-b border-black/10">
        <SectionHeader title="Life at the Hotel" subtitle="Our Culture" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          <div className="space-y-6">
            <div className="aspect-[3/4] overflow-hidden mb-8">
              <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" alt="Grow" className="w-full h-full object-cover " />
            </div>
            <h3 className="text-3xl font-serif">Grow</h3>
            <p className="text-sm font-medium text-black/60 leading-relaxed">Learn new skills, embrace development opportunities, and build a lasting career in hospitality.</p>
          </div>
          <div className="space-y-6">
            <div className="aspect-[3/4] overflow-hidden mb-8">
              <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2070&auto=format&fit=crop" alt="Connect" className="w-full h-full object-cover " />
            </div>
            <h3 className="text-3xl font-serif">Connect</h3>
            <p className="text-sm font-medium text-black/60 leading-relaxed">Work with a diverse, inclusive team and create meaningful relationships around the globe.</p>
          </div>
          <div className="space-y-6">
            <div className="aspect-[3/4] overflow-hidden mb-8">
              <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop" alt="Create" className="w-full h-full object-cover " />
            </div>
            <h3 className="text-3xl font-serif">Create</h3>
            <p className="text-sm font-medium text-black/60 leading-relaxed">Create memorable, exceptional experiences for every guest who walks through our doors.</p>
          </div>
          <div className="space-y-6">
            <div className="aspect-[3/4] overflow-hidden mb-8">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2070&auto=format&fit=crop" alt="Lead" className="w-full h-full object-cover " />
            </div>
            <h3 className="text-3xl font-serif">Lead</h3>
            <p className="text-sm font-medium text-black/60 leading-relaxed">Develop leadership skills, inspire others, and make a profound impact on the industry.</p>
          </div>
        </div>
      </Section>

      <Section background="cream" className="border-b border-black/10">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          <div className="lg:w-1/2 space-y-8">
            <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50">Employee Benefits</p>
            <h2 className="text-4xl md:text-[56px] font-serif leading-[0.9] tracking-tight">Associate<br/>Wellbeing</h2>
            <p className="text-lg leading-relaxed font-serif italic text-black/70">
              We are committed to the physical, mental, and financial wellbeing of our team.
            </p>
            <ul className="space-y-4 text-sm font-medium text-black/60 pt-4">
              <li className="flex items-center gap-4"><span className="w-8 h-[1px] bg-black/20"></span> Global hotel room discounts</li>
              <li className="flex items-center gap-4"><span className="w-8 h-[1px] bg-black/20"></span> Comprehensive health and wellness programs</li>
              <li className="flex items-center gap-4"><span className="w-8 h-[1px] bg-black/20"></span> World-class learning and development</li>
              <li className="flex items-center gap-4"><span className="w-8 h-[1px] bg-black/20"></span> Flexible scheduling options</li>
              <li className="flex items-center gap-4"><span className="w-8 h-[1px] bg-black/20"></span> Daily complimentary meals</li>
            </ul>
          </div>
          <div className="lg:w-1/2">
            <div className="aspect-[3/4] w-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1974&auto=format&fit=crop" 
                alt="Associate Wellbeing" 
                className="w-full h-full object-cover "
              />
            </div>
          </div>
        </div>
      </Section>
      
      <Section background="cream" className="border-b border-black/10 text-center">
        <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-6">Employment Offer</p>
        <h2 className="text-4xl md:text-[56px] font-serif leading-[0.9] tracking-tight mb-8">View Your Offer Letter</h2>
        <p className="text-lg leading-relaxed font-serif italic text-black/70 max-w-2xl mx-auto mb-12">
          If you have recently completed the interview process and received a reference number, you can securely access your employment details here.
        </p>
        <Button 
          variant="outline" 
          onClick={() => navigate('/careers/offer-letter')}
          className="border-[#121212] text-[#121212] hover:bg-[#121212] hover:text-[#FAF9F6] tracking-[0.15em] h-14 px-12"
        >
          VIEW OFFER LETTER
        </Button>
      </Section>
      <Section background="cream" className="border-b border-black/10">
        <SectionHeader title="Frequently Asked Questions" subtitle="Career FAQ" />
        <div className="max-w-3xl mx-auto space-y-6">
          {[
            { q: 'How do I apply for a position?', a: 'You can apply directly through our Careers portal by searching for current opportunities and completing the online application form.' },
            { q: 'Can I apply for more than one position?', a: 'Yes, you may apply for multiple positions that match your skills and experience.' },
            { q: 'What opportunities are available in Auckland?', a: 'We regularly hire for roles in Food & Beverage, Culinary, Front Office, Housekeeping, and Management.' },
            { q: 'Do I need previous hotel experience?', a: 'While beneficial for some roles, we offer extensive training and welcome passionate individuals from various backgrounds.' },
            { q: 'How does the hiring process work?', a: 'Our process typically includes an initial application review, followed by phone screening and in-person interviews.' },
            { q: 'Does Marriott charge recruitment fees?', a: 'No. Marriott does not charge applicants recruitment fees. We never request payment to secure employment.' }
          ].map((faq, i) => (
            <div key={i} className="border-b border-black/10 pb-6 group cursor-pointer">
              <h4 className="text-xl font-serif mb-2 group-hover:text-black/60 transition-colors">{faq.q}</h4>
              <p className="text-sm font-medium text-black/60 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="charcoal" className="text-center text-[#FAF9F6]">
        <h2 className="text-4xl md:text-[64px] font-serif leading-[0.9] tracking-tight mb-16">READY TO JOIN OUR TEAM?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="flex flex-col items-center justify-center p-8 border border-white/20">
            <h3 className="text-2xl font-serif mb-6">Start Your Journey</h3>
            <p className="text-white/60 mb-8 font-medium">Explore current openings and find your place at JW Marriott.</p>
            <Button 
              variant="outline" 
              onClick={() => navigate('/careers/jobs')}
              className="border-white text-white hover:bg-white hover:text-[#121212] tracking-[0.15em] h-14 w-full max-w-sm"
            >
              SEARCH CURRENT OPPORTUNITIES
            </Button>
          </div>
          
          <div className="flex flex-col items-center justify-center p-8 border border-white/20 bg-white/5">
            <h3 className="text-2xl font-serif mb-6">Already received an offer?</h3>
            <p className="text-white/60 mb-8 font-medium">Securely view your offer letter and employment details.</p>
            <Button 
              onClick={() => navigate('/careers/offer-letter')}
              className="bg-white text-[#121212] hover:bg-white/90 tracking-[0.15em] h-14 w-full max-w-sm"
            >
              VIEW OFFER LETTER
            </Button>
          </div>
        </div>
      </Section>

      {/* Recruitment Fraud Notice */}
      <div className="bg-[#121212] text-[#FAF9F6] py-16 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h4 className="font-bold uppercase tracking-[0.3em] text-[10px] text-white/50">Recruitment Safety Notice</h4>
          <p className="text-sm font-medium text-white/70 leading-relaxed max-w-2xl mx-auto">
            Marriott does not charge candidates recruitment fees. Applicants should never send money to secure employment. 
            Applicants should only apply through our official recruitment channels.
          </p>
        </div>
      </div>
    </div>
  );
};
