export interface Review {
  id: string;
  name: string;
  role: "Property Owner" | "Guest";
  location: string;
  rating: number;
  quote: string;
}

export const reviews: Review[] = [
  {
    id: "1",
    name: "Sarah M.",
    role: "Property Owner",
    location: "Toronto, ON",
    rating: 5,
    quote:
      "AstroBnB transformed my vacant condo into a consistent income stream. I went from $2,100/month long-term to averaging $4,800/month. The team handles everything seamlessly.",
  },
  {
    id: "2",
    name: "James K.",
    role: "Property Owner",
    location: "Vancouver, BC",
    rating: 5,
    quote:
      "I was skeptical about short-term rentals until AstroBnB took over. Their guest screening is top-notch and my property has never looked better. Truly hands-off income.",
  },
  {
    id: "3",
    name: "Emily & David R.",
    role: "Guest",
    location: "Montreal, QC",
    rating: 5,
    quote:
      "Every AstroBnB property we've stayed at has been immaculate. The check-in process is smooth, and the local recommendations were a wonderful touch. We always look for their listings now.",
  },
  {
    id: "4",
    name: "Michael T.",
    role: "Property Owner",
    location: "Ottawa, ON",
    rating: 5,
    quote:
      "The monthly reports are incredibly detailed. I can see exactly how my property is performing, and the revenue has consistently exceeded their initial estimates. Best decision I've made.",
  },
  {
    id: "5",
    name: "Linda P.",
    role: "Property Owner",
    location: "Calgary, AB",
    rating: 5,
    quote:
      "After a bad experience with long-term tenants, I switched to AstroBnB. The difference is night and day. My property is maintained beautifully and the income is significantly higher.",
  },
  {
    id: "6",
    name: "Alex & Priya S.",
    role: "Guest",
    location: "Blue Mountains, ON",
    rating: 5,
    quote:
      "We booked the Stargazer's Haven for our anniversary and it was absolutely perfect. The attention to detail, from the welcome basket to the spotless interior, made it unforgettable.",
  },
];
