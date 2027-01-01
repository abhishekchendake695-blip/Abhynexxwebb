/* Free stock photos from Pexels. Swap in your own when you have them. */
export const photo = (id: number, width = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

const HEADERS = [1181316, 574071, 1181467, 5474282, 1181354, 12899188, 7439138, 1181341, 5496463, 574077, 1181335];

/* A different photo for each page label. */
export const headerPhoto = (label: string) =>
  photo(HEADERS[[...label].reduce((n, c) => n + c.charCodeAt(0), 0) % HEADERS.length], 1600);
