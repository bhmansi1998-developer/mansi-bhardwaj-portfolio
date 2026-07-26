import { LightningElement } from 'lwc';

export default class Clouds extends LightningElement {
  clouds = [
    {
      id: 'cl1',
      name: 'Sales Cloud',
      description: 'Custom business logic and automation with Apex, Triggers, and Flows for core sales processes.'
    },
    {
      id: 'cl2',
      name: 'Service Cloud',
      description: 'Scalable service solutions built with Apex and LWC, integrated with external systems via APIs.'
    },
    {
      id: 'cl3',
      name: 'Experience Cloud',
      description: 'Built a Student-Parent Portal (grades, scheduling, counseling) and a Real Estate portal with MLS integration.'
    },
    {
      id: 'cl4',
      name: 'Commerce Cloud',
      description: 'SFCC (SFRA) storefronts — Cart, Wishlist, User Dashboard, Quick View, and payment pages with responsive UI.'
    }
  ];
}
