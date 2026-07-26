import { LightningElement } from 'lwc';

export default class Education extends LightningElement {
  entries = [
    {
      id: 'e1',
      degree: "Master's of Computer Applications",
      school: 'Indira Gandhi National Open University, Delhi',
      dates: 'Present',
      note: 'Project submission in progress'
    },
    {
      id: 'e2',
      degree: 'Post Graduation Diploma in Computer Applications',
      school: 'Indira Gandhi National Open University, Delhi',
      dates: 'Jul 2019 — Dec 2021'
    },
    {
      id: 'e3',
      degree: "Bachelor's of Computer and Applications",
      school: 'Institute of Applied Medicines and Research, Ghaziabad',
      dates: 'Aug 2015 — Aug 2018'
    },
    {
      id: 'e4',
      degree: 'Senior Secondary',
      school: 'Tulsi Ram Maheshwari Public School, Ghaziabad',
      dates: 'Apr 2014 — Mar 2015'
    },
    {
      id: 'e5',
      degree: 'Higher Secondary',
      school: 'Tulsi Ram Maheshwari Public School, Ghaziabad',
      dates: 'Apr 2012 — Mar 2013'
    }
  ];
}
