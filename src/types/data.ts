export interface NavbarLink {
  label: string;
  path: string;
}

export interface Navbar {
  links: NavbarLink[];
}

export interface HomeSections {
  banner: boolean;
  skills: boolean;
  experience: boolean;
  project: boolean;
  education: boolean;
  contact: boolean;
}

export interface Home {
  sections: HomeSections;
}

type Visual = {
  navbar: Navbar;
  home: Home;
};

export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  bio: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Language {
  name: string;
  level: string;
}

export interface ProjectDetail {
  tagline: string;
  status: string;
  overview: string;
  myRole: string;
  stats?: { value: string; label: string }[];
  problemsTitle?: string;
  problems?: string[];
  flowTitle?: string;
  flow?: string[];
  flowCaption?: string;
  modulesTitle?: string;
  modules?: { name: string; description: string }[];
  rolesTitle?: string;
  roles?: { name: string; description: string }[];
  architectureTitle?: string;
  architecture?: {
    summary: string;
    stack: { layer: string; items: string[] }[];
  };
  decisionsTitle?: string;
  decisions?: { title: string; description: string }[];
  deliverableTitle?: string;
  deliverable?: string;
  gallery?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }[];
}

export interface Project {
  id: string;
  title: string;
  period: string;
  description: string;
  technologies: string[];
  live_url?: string;
  code_repo_url?: string;
  slug?: string;
  detail?: ProjectDetail;
}

export interface WorkExperience {
  id: string;
  company: string;
  companyWebsite: string;
  role: string;
  startDate: string;
  endDate: string;
  keyResponsibilities: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  description: string;
  startDate: string;
  endDate: string;
}

export interface Data {
  personalInfo: PersonalInfo;
  contactInfo: ContactInfo;
  skills: SkillGroup[];
  softSkills: string[];
  languages: Language[];
  projects: Project[];
  workExperience: WorkExperience[];
  education: Education[];
  visual: Visual;
}
