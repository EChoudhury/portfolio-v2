export interface SubProject {
  title: string;
  image: string;
  link: string;
  tags: string[];
  description: string;
}

export interface ResumeItem {
  year: string;
  role: string;
  company: string;
}

export interface Page {
  id: string;
  color: string;
  leftTextColor: string;
  // Section 1: About
  sectionOneTextColor: string;
  aboutTitle: string;
  aboutText: string;
  aboutStack: string;
  // Section 2: Grid
  sectionTwoTextColor: string;
  gridTitle: string;
  subProjects: SubProject[];
  // Section 3: Resume
  sectionThreeTextColor: string;
  resumeTitle: string;
  resumeItems: ResumeItem[];
  resumeItemsEdu: ResumeItem[]; 
  // Section 4: Gallery
  sectionFourTextColor: string;
}