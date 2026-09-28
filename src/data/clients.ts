export interface ClientItem {
  id: string;
  name: string;
  sector: 'public-sector' | 'private-sector' | 'international-ngos' | 'local-ngos';
  logo: string;
  alt: string;
}

export interface ClientSector {
  id: 'public-sector' | 'private-sector' | 'international-ngos' | 'local-ngos';
  number: string;
  title: string;
  direction: 'left' | 'right';
  clients: ClientItem[];
}

export const clientSectors: ClientSector[] = [
  {
    id: "public-sector",
    number: "01",
    title: "PUBLIC SECTOR",
    direction: "left",
    clients: [
      {
        id: "wasaaradda-shaqada",
        name: "Wasaaradda Shaqada, Arrimaha Bulshada & Qoyska JSL",
        sector: "public-sector",
        logo: "/assets/clients/public-sector/wasaaradda-shaqada.webp",
        alt: "Wasaaradda Shaqada, Arrimaha Bulshada & Qoyska JSL logo",
      },
      {
        id: "wasaaradda-xidhiidhka-goleyaasha",
        name: "Wasaaradda Xidhiidhka Goleyaasha Iyo Arrimaha Dastuurka JSL",
        sector: "public-sector",
        logo: "/assets/clients/public-sector/wasaaradda-xidhiidhka-goleyaasha.webp",
        alt: "Wasaaradda Xidhiidhka Goleyaasha Iyo Arrimaha Dastuurka JSL logo",
      },
      {
        id: "bank-of-somaliland",
        name: "Bank of Somaliland",
        sector: "public-sector",
        logo: "/assets/clients/public-sector/bank-of-somaliland.webp",
        alt: "Bank of Somaliland logo",
      },
      {
        id: "wasaaradda-ganacsiga",
        name: "Wasaaradda Ganacsiga iyo Dalxiiska Jamhuuriyadda Somaliland",
        sector: "public-sector",
        logo: "/assets/clients/public-sector/wasaaradda-ganacsiga.webp",
        alt: "Wasaaradda Ganacsiga iyo Dalxiiska Jamhuuriyadda Somaliland logo",
      },
      {
        id: "wasaaradda-hawlaha-guud",
        name: "Wasaaradda Hawlaha Guud Dhulka iyo Guriyeynta, Somaliland",
        sector: "public-sector",
        logo: "/assets/clients/public-sector/wasaaradda-hawlaha-guud.webp",
        alt: "Wasaaradda Hawlaha Guud Dhulka iyo Guriyeynta, Somaliland logo",
      },
    ],
  },
  {
    id: "private-sector",
    number: "02",
    title: "PRIVATE SECTOR",
    direction: "right",
    clients: [
      {
        id: "sanabil-company",
        name: "Sanabil Company",
        sector: "private-sector",
        logo: "/assets/clients/private-sector/sanabil-company.webp",
        alt: "Sanabil Company logo",
      },
      {
        id: "golis-university",
        name: "Golis University",
        sector: "private-sector",
        logo: "/assets/clients/private-sector/golis-university.webp",
        alt: "Golis University logo",
      },
    ],
  },
  {
    id: "international-ngos",
    number: "03",
    title: "INTERNATIONAL NGOs",
    direction: "left",
    clients: [
      {
        id: "save-the-children",
        name: "Save the Children",
        sector: "international-ngos",
        logo: "/assets/clients/international-ngos/save-the-children.webp",
        alt: "Save the Children logo",
      },
      {
        id: "plan-international-laos",
        name: "Plan International Laos",
        sector: "international-ngos",
        logo: "/assets/clients/international-ngos/plan-international-laos.webp",
        alt: "Plan International Laos logo",
      },
      {
        id: "erc-international",
        name: "ERC International",
        sector: "international-ngos",
        logo: "/assets/clients/international-ngos/erc-international.webp",
        alt: "ERC International logo",
      },
      {
        id: "concern-worldwide",
        name: "Concern Worldwide",
        sector: "international-ngos",
        logo: "/assets/clients/international-ngos/concern-worldwide.webp",
        alt: "Concern Worldwide logo",
      },
      {
        id: "african-relief-fund",
        name: "African Relief Fund",
        sector: "international-ngos",
        logo: "/assets/clients/international-ngos/african-relief-fund.webp",
        alt: "African Relief Fund logo",
      },
    ],
  },
  {
    id: "local-ngos",
    number: "04",
    title: "LOCAL NGOs",
    direction: "right",
    clients: [
      {
        id: "sonyo-umbrella",
        name: "SONYO Umbrella",
        sector: "local-ngos",
        logo: "/assets/clients/local-ngos/sonyo-umbrella.webp",
        alt: "SONYO Umbrella logo",
      },
      {
        id: "candle-light",
        name: "Candle Light",
        sector: "local-ngos",
        logo: "/assets/clients/local-ngos/candle-light.webp",
        alt: "Candle Light logo",
      },
    ],
  },
];
