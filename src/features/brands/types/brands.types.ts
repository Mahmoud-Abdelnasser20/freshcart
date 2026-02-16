export interface Brand {
    _id: string;
    name: string;
    slug: string;
    image: string; // URL string
    createdAt: string; // ISO Date string
    updatedAt: string; // ISO Date string
}

export interface PaginationMetadata {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage?: number; // Optional as it might not exist on the last page
}

export interface BrandResponse {
  results: number;
  metadata: PaginationMetadata;
  data: Brand[];
}

export interface SingleBrandResponse {
    data: Brand;
}