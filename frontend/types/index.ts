export interface ProductModel {
  id: string | number;
  title: string;
  subtitle: string;
  price: string | number;
  image_url: string;
  status: 'Active' | 'Passive';
  created_at: string;
}
