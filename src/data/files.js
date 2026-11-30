// Downloadable PDF files used on the site. Each file is listed once here, and
// every page that shows it reads the same entry. To update a file, replace the
// PDF in static/files/ (and the thumbnail in static/img/ if the first page
// changed), keeping the same file names. Every page picks up the change.
//
// If the file size or page count changes, update `details` too.

export const SHELTER_SETUP = {
  id: 'setting-up-your-cat-shelter',
  title: 'Setting up your cat shelter',
  pdf: '/files/cat-shelter-setup.pdf',
  downloadName: 'Connecticut Cat Shelters - Setting Up Your Cat Shelter.pdf',
  thumbnail: '/img/cat-shelter-setup-thumb.jpg',
  thumbnailWidth: 640,
  thumbnailHeight: 828,
  details: 'PDF, 1 page, 1.1 MB',
};

export const DONATION_FLYER = {
  id: 'donation-flyer',
  title: 'Donation flyer',
  pdf: '/files/donation-flyer.pdf',
  downloadName: 'Connecticut Cat Shelters - Donation Flyer.pdf',
  thumbnail: '/img/donation-flyer-thumb.jpg',
  thumbnailWidth: 640,
  thumbnailHeight: 829,
  details: 'PDF, 1 page, 700 KB',
};
