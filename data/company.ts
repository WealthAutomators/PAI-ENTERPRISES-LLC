export const company = {
  name: "PAI ENTERPRISES LLC",
  displayName: "PAI ENTERPRISES",
  tagline: "Thoughtfully selected for contemporary everyday living.",
  description:
    "PAI ENTERPRISES LLC is a contemporary lifestyle retailer offering considered products for the home, table, outdoor living, travel, and everyday routine — chosen for how they live, not how they photograph.",
  address: {
    street: "10125 Coley Dr",
    city: "Huntersville",
    state: "NC",
    zip: "28078",
    country: "United States",
  },
  hours: "Mon–Fri: 9am–6pm EST",
  copyright: `© ${new Date().getFullYear()} PAI ENTERPRISES LLC. All rights reserved.`,
};

export const companyAddressLine = `${company.address.street}, ${company.address.city}, ${company.address.state} ${company.address.zip}`;
