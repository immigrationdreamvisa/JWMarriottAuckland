import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { JOBS } from '../../data';
import { Section } from '../../components/shared/Section';
import { Button } from '../../components/ui/Button';
import { ChevronLeft, CheckCircle, Upload } from 'lucide-react';

export const JobApplication = () => {
  const navigate = useNavigate();
  const { referenceId } = useParams<{ referenceId: string }>();
  const job = JOBS.find(j => j.id === referenceId);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data: any) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Application Submitted:", data);
    setIsSubmitted(true);
  };

  if (!job) return <div>Job Not Found</div>;

  if (isSubmitted) {
    return (
      <Section background="cream" className="min-h-screen flex items-center justify-center pt-24 bg-[#FAF9F6]">
        <div className="bg-transparent p-12 max-w-2xl mx-auto text-center border border-black/10">
          <CheckCircle className="w-16 h-16 text-[#121212] mx-auto mb-8 stroke-1" />
          <h1 className="text-4xl font-serif mb-6 uppercase tracking-tight">Application Submitted</h1>
          <p className="text-black/70 font-serif italic mb-12 leading-relaxed">
            Thank you for your interest in JW Marriott Auckland. Your application for <strong>{job.title}</strong> (Reference ID: {job.id}) has been successfully received. Our recruitment team will review your details and contact you if your qualifications match our needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button variant="outline" className="border-[#121212] tracking-[0.15em] h-12 w-full sm:w-auto" onClick={() => navigate('/careers/jobs')}>VIEW MORE OPPORTUNITIES</Button>
            <Button className="tracking-[0.15em] h-12 w-full sm:w-auto" onClick={() => navigate('/')}>RETURN TO HOME</Button>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-12 lg:pt-24 pb-20">
      <div className="max-w-[800px] mx-auto px-6 lg:px-12">
        <Link to={`/careers/job/${job.id}`} className="inline-flex items-center text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 hover:text-black transition-colors mb-12">
          <ChevronLeft className="w-4 h-4 mr-1" /> BACK TO JOB DESCRIPTION
        </Link>

        <div className="mb-12">
          <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-4">{job.title} (ID: {job.id})</p>
          <h1 className="text-4xl md:text-6xl font-serif leading-[0.9] tracking-tight mb-4">Apply for this Position</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-12 bg-transparent p-8 md:p-16 border border-black/10">
          
          <div className="space-y-8">
            <h2 className="text-2xl font-serif border-b border-black/10 pb-4 text-[#121212]">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">First Name *</label>
                <input 
                  {...register("firstName", { required: true })} 
                  className={`w-full p-4 border bg-transparent text-[#121212] ${errors.firstName ? 'border-red-500' : 'border-black/10'} focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors`}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">Last Name *</label>
                <input 
                  {...register("lastName", { required: true })} 
                  className={`w-full p-4 border bg-transparent text-[#121212] ${errors.lastName ? 'border-red-500' : 'border-black/10'} focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">Email *</label>
                <input 
                  type="email"
                  {...register("email", { required: true, pattern: /^\S+@\S+$/i })} 
                  className={`w-full p-4 border bg-transparent text-[#121212] ${errors.email ? 'border-red-500' : 'border-black/10'} focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors`}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">Phone *</label>
                <input 
                  type="tel"
                  {...register("phone", { required: true })} 
                  className={`w-full p-4 border bg-transparent text-[#121212] ${errors.phone ? 'border-red-500' : 'border-black/10'} focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors`}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">Country *</label>
                <input 
                  {...register("country", { required: true })} 
                  className={`w-full p-4 border bg-transparent text-[#121212] ${errors.country ? 'border-red-500' : 'border-black/10'} focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors`}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">City *</label>
                <input 
                  {...register("city", { required: true })} 
                  className={`w-full p-4 border bg-transparent text-[#121212] ${errors.city ? 'border-red-500' : 'border-black/10'} focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors`}
                />
              </div>
            </div>
          </div>

          <div className="space-y-8 pt-8">
            <h2 className="text-2xl font-serif border-b border-black/10 pb-4 text-[#121212]">Professional Details</h2>
            
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">Resume / CV *</label>
              <div className="border border-dashed border-black/20 p-12 text-center hover:border-black/40 transition-colors cursor-pointer bg-black/5">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-[#121212] mb-1">Click to upload or drag and drop</p>
                <p className="text-[10px] uppercase tracking-widest text-black/40">PDF, DOC, DOCX (Max 10MB)</p>
                <input type="file" className="hidden" {...register("resume", { required: false })} />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">Cover Letter</label>
              <textarea 
                {...register("coverLetter")} 
                rows={5}
                className="w-full p-4 border bg-transparent text-[#121212] border-black/10 focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors"
              ></textarea>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">LinkedIn Profile URL</label>
              <input 
                type="url"
                {...register("linkedin")} 
                className="w-full p-4 border bg-transparent text-[#121212] border-black/10 focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors"
              />
            </div>
          </div>

          <div className="space-y-6 pt-8">
            <h2 className="text-2xl font-serif border-b border-black/10 pb-4 text-[#121212]">Consents</h2>
            
            <div className="flex items-start space-x-4">
              <input 
                type="checkbox" 
                id="workEligibility"
                {...register("workEligibility", { required: true })}
                className="mt-1 w-4 h-4 text-[#121212] border-black/30 rounded-none focus:ring-[#121212]"
              />
              <label htmlFor="workEligibility" className="text-sm font-medium text-black/70 leading-relaxed">
                I confirm that I am eligible to work in New Zealand (e.g. Citizen, Resident, or hold a valid working visa). *
              </label>
            </div>

            <div className="flex items-start space-x-4">
              <input 
                type="checkbox" 
                id="privacy"
                {...register("privacy", { required: true })}
                className="mt-1 w-4 h-4 text-[#121212] border-black/30 rounded-none focus:ring-[#121212]"
              />
              <label htmlFor="privacy" className="text-sm font-medium text-black/70 leading-relaxed">
                I agree to the processing of my personal data for recruitment purposes as described in the Privacy Policy. *
              </label>
            </div>
          </div>

          <div className="pt-12">
            <Button type="submit" size="lg" className="w-full h-14 tracking-[0.15em] border-[#121212] bg-[#121212] text-[#FAF9F6] hover:bg-transparent hover:text-[#121212]" isLoading={isSubmitting}>
              SUBMIT APPLICATION
            </Button>
            {Object.keys(errors).length > 0 && (
              <p className="text-red-500 text-sm mt-4 text-center">Please fill in all required fields correctly.</p>
            )}
          </div>

        </form>
      </div>
    </div>
  );
};
