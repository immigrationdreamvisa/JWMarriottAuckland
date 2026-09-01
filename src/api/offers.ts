export interface OfferLetterData {
  referenceNo?: string;
  candidateName?: string;
  position?: string;
  department?: string;
  location?: string;
  employmentType?: string;
  joiningDate?: string;
  issueDate?: string;
  status?: string;
  reportingManager?: string;
  salary?: string;
  workLocation?: string;
  documentUrl?: string;
  offerContent?: string;
}

export const fetchOfferLetter = async (referenceNo: string): Promise<{ success: boolean; data?: OfferLetterData; message?: string }> => {
  const companyId = (import.meta as any).env.VITE_OFFER_LETTER_COMPANY_ID || '6a95201eab46f276f60d98f9';
  const encodedReference = encodeURIComponent(referenceNo.trim());
  const url = `https://offer-letter-app-one.vercel.app/api/v1/public/offers?companyId=${companyId}&reference=${encodedReference}`;

  try {
    const response = await fetch(url);
    const result = await response.json();

    if (!response.ok || !result.success) {
      return { success: false, message: result.message || "We couldn't find an offer letter associated with this reference number. Please check your reference number and try again." };
    }

    const apiOffer = result.data || result.offer || result;
    const data: OfferLetterData = {};

    data.referenceNo = apiOffer.reference || apiOffer.referenceNo;
    
    // Handle nested employee object
    if (apiOffer.employee) {
      data.candidateName = apiOffer.employee.name;
    } else {
      data.candidateName = apiOffer.name || apiOffer.candidateName;
    }

    // Handle nested employment object
    if (apiOffer.employment) {
      data.position = apiOffer.employment.position;
      data.department = apiOffer.employment.department;
      data.employmentType = apiOffer.employment.employmentType;
      data.workLocation = apiOffer.employment.location;
      
      if (apiOffer.employment.salary !== undefined) {
        data.salary = `${apiOffer.employment.salary} ${apiOffer.employment.currency || ''}`.trim();
      }
      
      if (apiOffer.employment.joiningDate) {
         // Format date simply
         data.joiningDate = new Date(apiOffer.employment.joiningDate).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
      }
    } else {
      data.position = apiOffer.position || apiOffer.jobTitle;
      data.department = apiOffer.department;
      data.employmentType = apiOffer.employmentType;
      data.workLocation = apiOffer.workLocation || apiOffer.location;
      data.salary = apiOffer.salary || apiOffer.compensation;
      data.joiningDate = apiOffer.joiningDate || apiOffer.startDate;
    }

    if (apiOffer.createdAt || apiOffer.issueDate) {
       const dateStr = apiOffer.createdAt || apiOffer.issueDate;
       data.issueDate = new Date(dateStr).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    }

    data.status = apiOffer.status;
    data.reportingManager = apiOffer.reportingManager || apiOffer.manager;
    data.documentUrl = apiOffer.documentUrl || apiOffer.pdfUrl;
    data.offerContent = apiOffer.offerContent;

    // Clean up undefined fields
    Object.keys(data).forEach(key => {
      if (data[key as keyof OfferLetterData] === undefined) {
        delete data[key as keyof OfferLetterData];
      }
    });

    return { success: true, data };
  } catch (error) {
    return { success: false, message: "We couldn't retrieve your offer letter right now. Please try again later." };
  }
};
