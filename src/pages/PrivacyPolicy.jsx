import LegalPage from '../components/LegalPage.jsx'
import { contact } from '../data.js'

const sections = [
  {
    heading: '1. Introduction',
    paragraphs: [
      `This Privacy Policy explains how ${contact.address[0]}, ${contact.address[1]} ("Mohavi Group", "we", "us", or "our") collects, uses, stores and protects personal information obtained through this website and our business operations.`,
      'We process personal information in accordance with the Protection of Personal Information Act, 2013 (POPIA), the Promotion of Access to Information Act, 2000 (PAIA), and other applicable South African laws.',
      'By using this website or submitting personal information through it, you acknowledge that you have read and understood this policy.',
    ],
  },
  {
    heading: '2. Information We Collect',
    paragraphs: ['We may collect the following categories of personal information:'],
    list: [
      'Contact details you provide through forms (name, email address, phone number, company name, and message content).',
      'Technical information such as your IP address, browser type, device type, and pages visited, collected automatically through cookies and similar technologies.',
      'Any other information you voluntarily provide to us.',
    ],
  },
  {
    heading: '3. How We Use Your Information',
    paragraphs: ['We use personal information to:'],
    list: [
      'Respond to your enquiries and provide requested information or services.',
      'Process and manage business relationships, partnerships, and agreements.',
      'Comply with legal and regulatory obligations.',
      'Improve and maintain this website and our services.',
      'Send communications you have requested or consented to (you may opt out at any time).',
      'Detect, prevent and address fraud, security issues and technical problems.',
    ],
  },
  {
    heading: '4. Legal Basis for Processing',
    paragraphs: [
      'We process personal information only where we have a lawful basis to do so, including where processing is necessary to perform a contract, comply with a legal obligation, pursue our legitimate interests, or where you have given your consent.',
    ],
  },
  {
    heading: '5. Cookies and Tracking',
    paragraphs: [
      'This website may use cookies and similar technologies to remember your preferences and understand how the site is used. You can control cookies through your browser settings; disabling cookies may affect site functionality.',
    ],
  },
  {
    heading: '6. Sharing of Information',
    paragraphs: [
      'We do not sell your personal information. We may share it with trusted service providers who assist us in operating the website or our business, subject to confidentiality and data protection obligations, or where required by law or a competent authority.',
    ],
  },
  {
    heading: '7. Data Retention',
    paragraphs: [
      'We retain personal information only for as long as necessary to fulfil the purposes for which it was collected, comply with legal obligations, resolve disputes, and enforce our agreements. Retention periods vary depending on the type of information and applicable law.',
    ],
  },
  {
    heading: '8. Security',
    paragraphs: [
      'We implement reasonable technical and organisational measures to protect personal information against loss, misuse, unauthorised access, disclosure, alteration and destruction. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.',
    ],
  },
  {
    heading: '9. Your Rights',
    paragraphs: [
      'Subject to applicable law, you have the right to request access to your personal information, request correction or deletion of inaccurate or outdated information, object to certain processing, and withdraw consent where processing is based on consent.',
      'To exercise these rights, contact us using the details below. We may require proof of identity before responding to a request.',
    ],
  },
  {
    heading: '10. Children\u2019s Privacy',
    paragraphs: [
      'This website is not directed at children under 18, and we do not knowingly collect personal information from children without appropriate parental or guardian consent.',
    ],
  },
  {
    heading: '11. Third-Party Links',
    paragraphs: [
      'This website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. We encourage you to review their privacy policies.',
    ],
  },
  {
    heading: '12. Changes to This Policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised "Last updated" date. Continued use of the website after changes take effect constitutes acceptance of the updated policy.',
    ],
  },
  {
    heading: '13. Contact Us',
    paragraphs: [
      `For any privacy-related questions or requests, contact us at ${contact.email}, ${contact.phone}, or at ${contact.address.join(', ')}.`,
    ],
  },
]

export default function PrivacyPolicy() {
  return <LegalPage title="Privacy Policy" updated="30 November 2026" sections={sections} />
}
