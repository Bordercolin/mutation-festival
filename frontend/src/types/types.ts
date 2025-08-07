export interface Image {
  documentId: string;
  formats: any; 
  url: string;
  name: string;
}

export interface HeroComponent {
  id: string;
  image?: Image;
  title?: string;
  description?: string;
  heading?: string;
  componentName?: string;
  text?: string;
  path?: string;
}

export interface HomePage {
  sections: any[]; 
  hero: HeroComponent[];
  documentId: string;
  About_us: any[];
}

export interface HomePageData {
  homePage: HomePage;
}

export interface FooterResponse {
  footer: {
    documentId: string;
    Logo: Array<{
      id: string;
      image: Image;
    }>;
    navigation: Link[];
    Contact: {
      id: string;
      componentName?: string;
      description?: string;
      title?: string;
      path?: string;
      image?: Image;
    }[];
    Policies: Link[];
    Sponsors: Array<{
      id: string;
      image: Image;
    }>;
  };
}

export interface FooterData {
  documentId: string;
  logo: Image; // Updated to match the structure
  navigation: {
    id: string;
    title: string;
    path: string;
    openNewPage: boolean;
    show?: boolean; // Optional to match GraphQL response
  }[];
  contact: {
    id: string;
    componentName?: string;
    description?: string;
    title?: string;
    path?: string;
    image?: Image;
  }[];
  policies: {
    id: string;
    title: string;
    path: string;
    openNewPage: boolean;
    show?: boolean; // Optional to match GraphQL response
  }[];
  sponsors: {
    documentId: string;
    name: string;
    url: string;
    alternativeText?: string;
  }[];
}

export interface Link {
  id: string;
  title: string;
  path: string;
  openNewPage: boolean;
  show?: boolean;
}

export interface NavigationLogo {
  image: Image; // Reflects that `logo` contains an `image` object
}

export interface Navigation {
  documentId: string;
  logo: NavigationLogo; // Updated to reflect nested `image` structure
  navigation_link: Link[];
  outline: string;
}

export interface NavigationData {
  navigationBar: { navigation: Navigation };
}

export interface FaqItem {
  question: string;
  answer: string;
  documentId: string;
}

export interface Day {
  documentId?: string;
  date: string;
  start_time: string;
  end_time: string;
}

export interface Location {
  title: string;
  documentId: string;
}