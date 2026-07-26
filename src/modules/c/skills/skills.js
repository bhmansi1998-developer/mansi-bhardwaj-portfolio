import { LightningElement } from 'lwc';

export default class Skills extends LightningElement {
  groups = [
    {
      id: 'g1',
      name: 'Platform & Logic',
      chips: ['Apex', 'Trigger', 'SOQL', 'Automation Flows', 'LWC']
    },
    {
      id: 'g2',
      name: 'Commerce & Integration',
      chips: ['SFCC — SFRA', 'Commerce Cloud (B2C)', 'AJAX']
    },
    {
      id: 'g3',
      name: 'Frontend',
      chips: ['JavaScript', 'HTML & CSS', 'jQuery', 'Bootstrap']
    },
    {
      id: 'g4',
      name: 'Process & Language',
      chips: ['Agile Framework', 'Java']
    }
  ];
}
