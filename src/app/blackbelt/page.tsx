import type { Metadata } from 'next';
import React from 'react';
import { course, ld } from '@/lib/structured-data';
import { EnrolModal } from '@/components/blackbelt/Enrol';
import { Page3D } from '@/components/blackbelt/Page3D';
import './bb3d.css';

const title = 'Black Belt in Motion Design | Motion Dojo';
const description =
  'The complete smartphone motion design course. Master Alight Motion and create pro animations on your phone. ₦40,000, or two payments of ₦20,000.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blackbelt' },
  openGraph: { title, description, url: '/blackbelt' },
  twitter: { title, description },
};

/* The 3D version of the course page (Page3D). The earlier sections in
   components/blackbelt are kept and can be brought back from git history. */
export default function BlackBeltPage() {
  return (
    <>
      <a href="#story" className="skip-link">
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(course) }} />
      <Page3D />
      <EnrolModal />
    </>
  );
}
