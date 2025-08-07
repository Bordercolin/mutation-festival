export type NavigationLink = {
  id: string;
  title: string;
  path: string;
};

export type NavigationLogo = {
  documentId: string;
  formats: any; // Update to the correct type if formats have a known structure
  url: string;
  name: string;
};

export type Navigation = {
  logo: NavigationLogo;
  navigation_link: NavigationLink[];
  outline?: string; // Optional field
};

export type NavigationData = {
  navigationBar: {
    documentId: string;
    navigation: Navigation;
  };
};
