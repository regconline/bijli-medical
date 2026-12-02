// Only add genuine testimonials that the patient has approved for publication
// (HPCSA guidelines discourage solicited or unverifiable testimonials).
export type Testimonial = { quote: string; name: string; date?: string };
export const testimonials: Testimonial[] = [];
