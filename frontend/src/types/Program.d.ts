import { Image } from "./Image";

export interface Program {
  id: number;
  title: string;
  description?: string;
  start_time: string;
  end_time: string;
  location: {
    title: string;
    documentId: string;
  };
  featured_image?: Image;
  images?: Image[];
  attendance_type: {
    name: string;
    documentId: string;
  };
  documentId: string;
  categories: {
    documentId: string;
    title: string;
  }[];
  day: {
    date: string;
    documentId: string;
  };
}
