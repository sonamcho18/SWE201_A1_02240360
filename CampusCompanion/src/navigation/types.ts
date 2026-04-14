// Type definitions for navigation parameters
export type RootStackParamList = {
  MainTabs: undefined;
  ContactDetail: { contact: Contact };
};

export type TabParamList = {
  Home: undefined;
  Contacts: undefined;
  Schedule: undefined;
  NoticeBoard: undefined;
};

// Contact type definition
export interface Contact {
  id: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  office: string;
  icon: string;
}