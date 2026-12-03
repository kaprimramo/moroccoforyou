import { notFound } from 'next/navigation';

// Any URL that matches no page lands here, so the 404 is shown inside this
// language's root layout (with the right <html lang>) instead of Next's
// unstyled default page.
export default function Missing() {
  notFound();
}
