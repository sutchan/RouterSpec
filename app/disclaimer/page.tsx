// Filename: app/disclaimer/page.tsx
// Version: v0.7.1

import type { Metadata } from 'next';
import { DisclaimerContent } from './disclaimer-content';

export const metadata: Metadata = {
  title: '免责声明',
  description: 'RouterSpec 免责声明和使用条款',
};

export default function DisclaimerPage() {
  return <DisclaimerContent />;
}
