export type Car = {
  id: string;
  _id?: string;
  _rev?: string;
  title: string;
  description: string;
  image?:string;
  image_url?: string; 
};

export type CouchDocument = Car | null;