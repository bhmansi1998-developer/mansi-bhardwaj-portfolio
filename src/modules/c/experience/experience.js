import { LightningElement } from 'lwc';

export default class Experience extends LightningElement {
  roles = [
    {
      id: 'r1',
      title: 'Salesforce Tech Lead',
      company: 'Cloudsheer Consulting',
      location: 'Noida',
      dates: 'Dec 2024 — Present',
      current: true,
      bullets: [
        'Leads a team of developers, managing daily tasks to keep delivery smooth and on time',
        'Works directly with clients to scope requirements, propose solutions, and own end-to-end communication',
        'Plans and assigns work, reviews code, and enforces best practices across the team',
        'Tracks project timelines and clears blockers to keep delivery on schedule',
        'Collaborates cross-functionally to design scalable, efficient solutions',
        'Still ships hands-on development work alongside leading the team'
      ],
      highlights: [
        'Student-Parent Portal on Experience Cloud — grades tracking, scheduling, counseling management',
        'Real Estate platform with MLS integration via Email Services, connected to HubSpot, Groove, Conga, and DocuSign'
      ]
    },
    {
      id: 'r2',
      title: 'Salesforce Developer',
      company: 'Cloudsheer Consulting',
      location: 'Noida',
      dates: 'Jan 2024 — Dec 2024',
      current: false,
      bullets: [
        'Designed and built Salesforce solutions across Sales, Service, and Experience Cloud',
        'Integrated Salesforce with external systems, automating data ingestion through Email Services',
        'Partnered with cross-functional teams to translate business needs into scalable solutions',
        'Built automation and custom business logic with Apex, LWC, Triggers, and Flows',
        'Integrated Conga and DocuSign to automate agreement creation and e-signing'
      ],
      highlights: [
        'HubSpot ↔ Salesforce integration, including data sync and marketing setup',
        'Advanced billing and invoice automation with DocuSign integration',
        'Client-specific portals and business models',
        'Third-party system integrations via external APIs',
        'Automation for data processing, agreement generation, and user workflows'
      ]
    },
    {
      id: 'r3',
      title: 'Salesforce Developer',
      company: 'Cloud Analogy',
      location: 'Noida',
      dates: '2021 — 2023',
      current: false,
      bullets: [
        'Authored and maintained documentation for Salesforce development processes and best practices',
        'Built Apex and Trigger classes with unit test coverage for custom objects and fields',
        'Developed and maintained integrations between Salesforce and third-party web services/APIs',
        'Worked as frontend developer, designing UI via Salesforce components — content assets and content slots',
        'Implemented Job Framework work on custom and system objects per business requirements'
      ],
      highlights: [
        'eCommerce build — Cart, Wishlist, User Dashboard, and responsive UI',
        'Add-to-Cart, Quick View, and payment-related pages',
        'API and service integration for dynamic UI data',
        'Responsive pages built with HTML, CSS, SCSS, and Page Designer'
      ]
    }
  ];
}
