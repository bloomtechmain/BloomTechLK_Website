// Policy documents required by PayHere / partner banks for online payment activation.
// Adapted from PayHere's sample documents for BloomTech.lk's software, services and subscriptions.

import type { LegalDoc } from './legalTypes';
import { privacyPolicy } from './privacyPolicy';
import { termsAndConditions } from './termsAndConditions';

export interface PolicySection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  after?: string[];
}

export interface Policy {
  slug: string;
  seoKey: string;
  title: string;
  /** Short-form policy (Refund Policy) */
  intro?: string;
  sections?: PolicySection[];
  /** Full legal document converted from Word (Privacy Policy, Terms and Conditions) */
  doc?: LegalDoc;
}

export const POLICY_LAST_UPDATED = '9 December 2026';

export const policies: Record<string, Policy> = {
  refund: {
    slug: 'refund-policy',
    seoKey: 'refundPolicy',
    title: 'Refund Policy',
    intro: 'This Refund Policy explains when BloomTech (PVT) Ltd refunds fees for its products and services, including BloomSwift POS, BloomAudit, Suwela Medical Hub, custom software and hardware. It summarizes the refund rules in our Terms and Conditions. If this policy and the Terms and Conditions differ, the Terms and Conditions apply.',
    sections: [
      {
        heading: 'When we give refunds',
        paragraphs: ['Fees are non-refundable, except in these cases (Terms, Clause 6.10):'],
        list: [
          'We make a material change to the Terms and you end your subscription before it takes effect: we refund prepaid fees for the unused days (Clause 3.4).',
          'We end a subscription service for our convenience, including when we discontinue a product, with at least ninety (90) days\' written notice: we refund prepaid fees for the unused days (Clause 20.2).',
          'You end the contract because of our material breach that we have not remedied within thirty (30) days of your written notice: we refund prepaid fees for the unused days (Clause 20.3).',
          'A paid subscription service does not perform as warranted and we cannot correct it within thirty (30) days of your written notice: you may end the subscription and we refund prepaid fees for the unused days (Clause 21.4).',
          'A force majeure event prevents a service for more than thirty (30) consecutive days and either party ends it: we refund prepaid fees for the unused days (Clause 25.3).',
          'Any refund that the law requires and that cannot be excluded by contract (Clauses 6.10 and 21.7).',
        ],
      },
      {
        heading: 'Cancelling a subscription',
        paragraphs: [
          'You can cancel a subscription at any time from your account\'s billing settings or by written notice. Cancellation takes effect at the end of the current subscription term, and you keep access until then. Fees already paid or committed for that term are not refunded, except in the cases above (Clause 5.5).',
          'Subscriptions renew automatically. To stop a renewal, give notice at least one (1) day before the renewal date for monthly plans, or at least thirty (30) days before for annual plans (Clause 5.4).',
          'A downgrade takes effect at the start of the next subscription term and does not create a refund for the current term (Clause 5.6).',
        ],
      },
      {
        heading: 'Free trials',
        paragraphs: [
          'A free trial lasts for the period stated when it starts, or fourteen (14) days if no period is stated. At the end of the trial, the account converts to the paid plan you selected, or is suspended if you did not select one. Cancel before the trial ends if you do not want to be charged (Clause 5.7).',
        ],
      },
      {
        heading: 'Service credits',
        paragraphs: [
          'If a paid subscription service falls below the availability commitment in Schedule A of the Terms, you receive service credits. Credits are applied against future invoices and are not paid in cash, unless the contract has ended (Clause 6.10 and Schedule A).',
        ],
      },
      {
        heading: 'Custom software and project work',
        paragraphs: [
          'You may end a Statement of Work for convenience with fourteen (14) days\' written notice. You then pay for milestones already accepted, the work done on the current milestone up to the termination date, and any non-cancellable third-party costs we have incurred. The deposit is non-refundable to the extent it covers those amounts (Clause 20.4).',
          'For ninety (90) days after acceptance of the final deliverable, we correct any defect you report in writing at no extra charge (Clause 10.7).',
        ],
      },
      {
        heading: 'Hardware',
        paragraphs: [
          'Unless your order form states that BloomTech gives its own hardware warranty, printers, scanners, cash drawers, tablets, card terminals and other hardware are covered by their manufacturer\'s warranty, which we pass on to you. We are not responsible for hardware damaged by power surges, liquids, drops, or use contrary to the manufacturer\'s instructions (Clause 14.3).',
          'Your rights as a consumer under the Consumer Affairs Authority Act, No. 9 of 2003, and any other law that cannot be excluded by contract are not affected (Clause 21.7).',
        ],
      },
      {
        heading: 'Payments taken through BloomSwift POS',
        paragraphs: [
          'BloomSwift POS is not a payment provider. Refunds to cardholders for sales a business makes through BloomSwift POS are a matter between that business, its customer and its payment provider (Clauses 14.2 and 14.7).',
        ],
      },
      {
        heading: 'How refunds are paid',
        paragraphs: [
          'Refunds are paid within thirty (30) days by the original payment method, or by bank transfer where that is not possible, less any amounts you owe BloomTech (Clause 6.10). Your bank or card issuer may take extra time to show the refund in your account.',
        ],
      },
      {
        heading: 'Contact Us',
        paragraphs: [
          'To ask for a refund or cancel a service, or if you have questions about this policy, contact us using the details on this page. Please include your account or invoice number.',
        ],
      },
    ],
  },

  privacy: {
    slug: 'privacy-policy',
    seoKey: 'privacyPolicy',
    title: 'Privacy Policy',
    doc: privacyPolicy,
  },

  terms: {
    slug: 'terms-and-conditions',
    seoKey: 'termsAndConditions',
    title: 'Terms and Conditions',
    doc: termsAndConditions,
  },
};
