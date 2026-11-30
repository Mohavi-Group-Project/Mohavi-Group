import LegalPage from '../components/LegalPage.jsx'
import { contact } from '../data.js'

const sections = [
  {
    heading: '1. Acceptance of Terms',
    paragraphs: [
      `These Terms of Use ("Terms") govern your access to and use of this website operated by ${contact.address[0]}, ${contact.address[1]} ("Mohavi Group", "we", "us", or "our"). By accessing or using this website, you agree to be bound by these Terms. If you do not agree, please do not use this website.`,
    ],
  },
  {
    heading: '2. Use of the Website',
    paragraphs: [
      'You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others or restrict or inhibit anyone else\u2019s use of the website.',
      'You must not attempt to gain unauthorised access to any part of the website, introduce malicious code, scrape or harvest data, interfere with the website\u2019s operation, or use the website in any way that could damage, disable, overburden or impair it.',
    ],
  },
  {
    heading: '3. Intellectual Property',
    paragraphs: [
      'All content on this website, including text, graphics, logos, images, trademarks, and software, is the property of Mohavi Group or its licensors and is protected by intellectual property laws. You may view and download content for personal, non-commercial use only. Any other reproduction, distribution or modification without our prior written consent is prohibited.',
    ],
  },
  {
    heading: '4. No Professional Advice',
    paragraphs: [
      'The content of this website is provided for general informational purposes only. Nothing on this website constitutes financial, investment, legal, accounting, tax, medical or other professional advice, and no client or professional relationship is created by your use of the website or by submitting an enquiry through it.',
      'Any reliance you place on information on this website is strictly at your own risk. We strongly recommend seeking advice from a qualified professional before making any financial, legal, medical or investment decision.',
    ],
  },
  {
    heading: '5. No Investment Offers',
    paragraphs: [
      'This website does not constitute an offer, solicitation or recommendation to buy or sell any securities, shares, or other financial instruments, nor does it constitute an offer of employment, franchise or business opportunity. Where investment or business opportunities are mentioned, they are subject to separate documentation, agreements and applicable regulatory requirements.',
    ],
  },
  {
    heading: '6. Accuracy of Information',
    paragraphs: [
      'We make reasonable efforts to keep website content accurate and up to date, but we make no warranties or representations, express or implied, as to the accuracy, completeness, reliability or suitability of any content. Information may change without notice.',
    ],
  },
  {
    heading: '7. Third-Party Content and Links',
    paragraphs: [
      'This website may contain links to third-party websites or services that are not owned or controlled by us. We provide these links for convenience only and are not responsible for the content, accuracy or practices of any third-party site.',
    ],
  },
  {
    heading: '8. Enquiries and Communications',
    paragraphs: [
      'Submitting an enquiry through this website does not create any obligation on our part to respond, engage, or enter into any agreement. All communications are subject to our Privacy Policy.',
    ],
  },
  {
    heading: '9. Limitation of Liability',
    paragraphs: [
      'To the maximum extent permitted by applicable law, Mohavi Group, its directors, officers, employees and agents shall not be liable for any direct, indirect, incidental, consequential or special damages, including loss of profits, data or goodwill, arising out of or in connection with your use of, or inability to use, this website or any content on it.',
    ],
  },
  {
    heading: '10. Disclaimer of Warranties',
    paragraphs: [
      'This website is provided "as is" and "as available" without warranties of any kind, whether express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the website will be uninterrupted, error-free, secure or free of viruses or other harmful components.',
    ],
  },
  {
    heading: '11. Indemnification',
    paragraphs: [
      'You agree to indemnify and hold harmless Mohavi Group and its affiliates from any claims, losses, damages, liabilities and expenses (including legal fees) arising out of your misuse of the website or breach of these Terms.',
    ],
  },
  {
    heading: '12. Changes to These Terms',
    paragraphs: [
      'We may revise these Terms at any time by posting the updated version on this page. Your continued use of the website after changes are posted constitutes acceptance of the revised Terms.',
    ],
  },
  {
    heading: '13. Governing Law',
    paragraphs: [
      'These Terms are governed by the laws of the Republic of South Africa. Any disputes arising out of or relating to these Terms or your use of the website shall be subject to the non-exclusive jurisdiction of the courts of South Africa.',
    ],
  },
  {
    heading: '14. Contact',
    paragraphs: [
      `Questions about these Terms can be directed to ${contact.email}, ${contact.phone}, or ${contact.address.join(', ')}.`,
    ],
  },
]

export default function Terms() {
  return <LegalPage title="Terms of Use" updated="30 November 2026" sections={sections} />
}
