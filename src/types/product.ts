   export interface Product {
     id: string;
     title: string;
     handle: string;
     description: string;
     imageUrl: string | null;
     imageAlt: string;
     price: number;
     currency: string;
   }