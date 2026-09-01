import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Hero } from '../../components/shared/Hero';
import { Section } from '../../components/shared/Section';
import { Button } from '../../components/ui/Button';
import { fetchOfferLetter } from '../../api/offers';
import { OfferLetterData } from '../../api/offers';
import { ChevronLeft, FileText, Download } from 'lucide-react';

export const OfferLetter = () => {
  const { referenceNo } = useParams<{ referenceNo?: string }>();
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [offerData, setOfferData] = useState<OfferLetterData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (referenceNo) {
      loadOfferLetter(referenceNo);
    } else {
      setOfferData(null);
      setError(null);
      setSearchInput('');
      setValidationError(null);
    }
  }, [referenceNo]);

  const loadOfferLetter = async (ref: string) => {
    setLoading(true);
    setError(null);
    setValidationError(null);
    try {
      const response = await fetchOfferLetter(ref);
      if (response.success && response.data) {
        setOfferData(response.data);
      } else {
        setOfferData(null);
        setError(response.message || "Offer letter not found");
      }
    } catch (err) {
      setError("We couldn't retrieve your offer letter right now. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    const trimmed = searchInput.trim();
    if (!trimmed) {
      setValidationError("Please enter your reference number.");
      return;
    }
    navigate(`/careers/offer-letter/${encodeURIComponent(trimmed)}`);
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <Hero 
        title="View Your Offer Letter"
        subtitle="Enter your reference number to view your offer letter details."
        image="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop"
        height="60vh"
        status="Careers"
      />

      <Section background="cream" className="py-20">
        <div className="max-w-[800px] mx-auto px-4 md:px-8">
          
          {loading ? (
            <div className="text-center py-20 border border-black/10 bg-transparent">
              <div className="w-12 h-12 border-2 border-black/20 border-t-black rounded-full animate-spin mx-auto mb-6"></div>
              <p className="text-[11px] uppercase tracking-[0.2em] font-medium text-black/60">SEARCHING FOR YOUR OFFER LETTER...</p>
            </div>
          ) : offerData ? (
            <div className="bg-transparent border border-black/10 p-8 md:p-16">
              <div className="text-center mb-16 border-b border-black/10 pb-12">
                <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-4">JW Marriott Auckland</p>
                <h2 className="text-4xl md:text-5xl font-serif text-[#121212] mb-6">Offer Letter</h2>
                {offerData.status && (
                  <div className="inline-block px-4 py-1 bg-green-100 text-green-800 text-[10px] uppercase tracking-[0.2em] font-bold">
                    {offerData.status}
                  </div>
                )}
              </div>

              <div className="space-y-12">
                {(offerData.candidateName || offerData.referenceNo) && (
                  <section>
                    <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-black/40 mb-6 border-b border-black/10 pb-4">Candidate Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      {offerData.candidateName && (
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Candidate Name</p>
                          <p className="font-serif text-xl">{offerData.candidateName}</p>
                        </div>
                      )}
                      {offerData.referenceNo && (
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Reference Number</p>
                          <p className="font-serif text-xl">{offerData.referenceNo}</p>
                        </div>
                      )}
                    </div>
                  </section>
                )}

                {(offerData.position || offerData.department || offerData.employmentType || offerData.workLocation) && (
                  <section>
                    <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-black/40 mb-6 border-b border-black/10 pb-4">Position Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      {offerData.position && (
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Position</p>
                          <p className="font-serif text-xl">{offerData.position}</p>
                        </div>
                      )}
                      {offerData.department && (
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Department</p>
                          <p className="font-serif text-xl">{offerData.department}</p>
                        </div>
                      )}
                      {offerData.employmentType && (
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Employment Type</p>
                          <p className="font-serif text-xl">{offerData.employmentType}</p>
                        </div>
                      )}
                      {offerData.workLocation && (
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Work Location</p>
                          <p className="font-serif text-xl">{offerData.workLocation}</p>
                        </div>
                      )}
                    </div>
                  </section>
                )}

                {(offerData.joiningDate || offerData.issueDate || offerData.reportingManager || offerData.salary) && (
                  <section>
                    <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-black/40 mb-6 border-b border-black/10 pb-4">Employment Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      {offerData.joiningDate && (
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Joining Date</p>
                          <p className="font-serif text-xl">{offerData.joiningDate}</p>
                        </div>
                      )}
                      {offerData.issueDate && (
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Offer Issue Date</p>
                          <p className="font-serif text-xl">{offerData.issueDate}</p>
                        </div>
                      )}
                      {offerData.reportingManager && (
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Reporting Manager</p>
                          <p className="font-serif text-xl">{offerData.reportingManager}</p>
                        </div>
                      )}
                      {offerData.salary && (
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Compensation</p>
                          <p className="font-serif text-xl">{offerData.salary}</p>
                        </div>
                      )}
                    </div>
                  </section>
                )}

                {offerData.offerContent && (
                  <section>
                    <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-black/40 mb-6 border-b border-black/10 pb-4">Offer Letter Content</h3>
                    <div className="bg-[#FCFBF8] border border-black/10 p-6 md:p-12">
                      <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }} className="font-serif text-[#121212] text-base md:text-lg">
                        {offerData.offerContent}
                      </div>
                    </div>
                  </section>
                )}
              </div>

              {offerData.documentUrl && (
                <div className="mt-16 pt-12 border-t border-black/10 flex flex-col sm:flex-row gap-4">
                  <Button 
                    className="flex-1 tracking-[0.15em] h-14 border-[#121212] bg-[#121212] text-[#FAF9F6] hover:bg-transparent hover:text-[#121212]"
                    onClick={() => window.open(offerData.documentUrl, '_blank')}
                  >
                    <FileText className="w-4 h-4 mr-2" /> VIEW FULL OFFER LETTER
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-none sm:w-auto tracking-[0.15em] h-14 border-[#121212] text-[#121212]"
                    onClick={() => window.open(offerData.documentUrl, '_blank')}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          ) : error ? (
            <div className="text-center py-20 border border-black/10 bg-transparent px-6">
              <h2 className="text-3xl font-serif text-[#121212] mb-6 uppercase tracking-tight">
                {error.toLowerCase().includes("not found") ? "Offer Letter Not Found" : "Offer Letter Error"}
              </h2>
              <p className="text-black/70 font-serif italic mb-12 max-w-md mx-auto leading-relaxed">
                {error}
              </p>
              <Button onClick={() => navigate('/careers/offer-letter')} className="tracking-[0.15em] h-14 px-8 border-[#121212] bg-[#121212] text-[#FAF9F6] hover:bg-transparent hover:text-[#121212]">
                TRY ANOTHER REFERENCE
              </Button>
            </div>
          ) : (
            <div className="max-w-[600px] mx-auto border border-black/10 p-8 md:p-12 bg-transparent">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-serif text-[#121212] mb-4">View Offer Letter</h2>
                <p className="text-black/60 font-medium">Please enter your secure reference number to access your employment offer.</p>
              </div>
              
              {validationError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 text-sm font-medium">
                  {validationError}
                </div>
              )}

              <form onSubmit={handleSearch} className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">
                    Reference Number
                  </label>
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Enter reference number"
                    className="w-full p-4 border border-black/10 bg-transparent text-[#121212] focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full tracking-[0.15em] h-14 border-[#121212] bg-[#121212] text-[#FAF9F6] hover:bg-transparent hover:text-[#121212] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  VIEW OFFER LETTER
                </Button>
              </form>
            </div>
          )}

          <div className="mt-16 text-center">
            <button 
              onClick={() => navigate('/careers')} 
              className="inline-flex items-center text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 hover:text-black transition-colors"
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> BACK TO CAREERS
            </button>
          </div>
          
        </div>
      </Section>
    </div>
  );
};
