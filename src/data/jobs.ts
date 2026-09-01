import { Job } from "../types";
import { HOTEL_INFO } from "./hotel";

export const JOBS: Job[] = [
  {
    id: "JW-2024-001",
    title: "Director of Finance",
    brand: "JW Marriott",
    property: HOTEL_INFO.name,
    location: "Auckland, New Zealand",
    address: HOTEL_INFO.address,
    department: "Finance & Accounting",
    type: "Full Time",
    posted: "2024-10-15",
    shortDescription: "Lead the financial operations of our luxury property, ensuring strategic growth and compliance.",
    description: [
      "As the Director of Finance, you will function as the property's strategic financial business leader. As a member of the Executive Committee, you will champion, develop and implement property-wide strategies that deliver products and services to meet or exceed the needs and expectations of the brand's target customer and property employees."
    ],
    responsibilities: [
      "Develop and implement financial strategies aligned with business goals",
      "Oversee all accounting and financial operations",
      "Ensure compliance with standard operating procedures and financial regulations",
      "Lead and develop the finance team"
    ],
    qualifications: [
      "Bachelor's degree in Finance, Accounting or related major",
      "Minimum 4 years experience in the finance and accounting or related professional area",
      "Previous experience in a luxury hotel environment preferred"
    ],
    skills: ["Financial Analysis", "Leadership", "Strategic Planning", "Hospitality Management"],
    benefits: ["Competitive Salary", "Comprehensive Health Insurance", "Global Hotel Discounts", "Professional Development Programs"]
  },
  {
    id: "JW-2024-002",
    title: "Executive Sous Chef",
    brand: "JW Marriott",
    property: HOTEL_INFO.name,
    location: "Auckland, New Zealand",
    address: HOTEL_INFO.address,
    department: "Food & Beverage & Culinary",
    type: "Full Time",
    posted: "2024-10-18",
    shortDescription: "Drive culinary excellence and innovation across our diverse dining outlets.",
    description: [
      "We are seeking an inspired and passionate Executive Sous Chef to assist in leading our culinary team. You will play a crucial role in maintaining our high standards of culinary excellence, incorporating local New Zealand produce into exceptional dining experiences."
    ],
    responsibilities: [
      "Assist the Executive Chef in daily kitchen operations",
      "Develop innovative menus for Trivet and banquet events",
      "Ensure quality consistency and food safety standards",
      "Train and mentor culinary staff"
    ],
    qualifications: [
      "Culinary degree or equivalent experience",
      "Extensive experience in luxury or fine dining establishments",
      "Strong leadership and communication skills"
    ],
    skills: ["Menu Development", "Team Management", "Food Safety", "Inventory Control"],
    benefits: ["Competitive Salary", "Uniform and Meals Provided", "Global Hotel Discounts", "Career Advancement Opportunities"]
  },
  {
    id: "JW-2024-003",
    title: "Bar Manager - Forum",
    brand: "JW Marriott",
    property: HOTEL_INFO.name,
    location: "Auckland, New Zealand",
    address: HOTEL_INFO.address,
    department: "Food & Beverage & Culinary",
    type: "Full Time",
    posted: "2024-10-20",
    shortDescription: "Curate exceptional beverage experiences in our elegant lobby bar.",
    description: [
      "The Bar Manager will oversee the operations of Forum Bar, curating a premium beverage program that transitions seamlessly from artisanal coffee by day to handcrafted cocktails by evening."
    ],
    responsibilities: [
      "Manage daily bar operations and staff",
      "Develop innovative cocktail menus and wine lists",
      "Ensure exceptional guest service and satisfaction",
      "Manage inventory and control beverage costs"
    ],
    qualifications: [
      "Proven experience as a Bar Manager in a premium venue",
      "Extensive knowledge of spirits, wines, and mixology",
      "Current LCQ and Managers Certificate (New Zealand)"
    ],
    skills: ["Mixology", "Customer Service", "Inventory Management", "Team Leadership"],
    benefits: ["Competitive Salary", "Health Benefits", "Global Hotel Discounts", "Ongoing Training"]
  }
];
