export interface TVShowFormValues {
  title: string;
  type: string; // e.g., "Movie" | "TV Show"
  director: string;
  budget: string; // You can use number if you're not using formatted currency input
  location: string;
  duration: string; // e.g., "2h 30min"
}
export interface TVShow {
  id: number;
  title: string;
  type: string;
  director: string;
  budget: string;
  location: string;
  duration: string;
  createdAt: string; // ISO date string
}
