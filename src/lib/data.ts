import type { LucideIcon } from 'lucide-react';
import { Globe, Ship, Truck, Warehouse } from 'lucide-react';

export type Service = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  icon: LucideIcon;
  image: string;
};

export const services: Service[] = [
  {
    slug: 'sourcing',
    title: 'Global Sourcing',
    description: 'Find and procure the best quality products from around the world at competitive prices.',
    longDescription: 'Our global sourcing service is designed to help your business find and procure the highest quality products from reliable suppliers across the globe. We handle everything from supplier vetting and negotiation to quality control and logistics, ensuring you get the best value for your investment. Leverage our extensive network to gain a competitive edge in your market.',
    icon: Globe,
    image: 'service-sourcing',
  },
  {
    slug: 'warehousing',
    title: 'Warehousing & Distribution',
    description: 'Secure, scalable, and strategic storage solutions to optimize your inventory management.',
    longDescription: 'Catalyst Apex Solutions offers state-of-the-art warehousing and distribution centers. Our facilities are equipped with modern technology for efficient inventory management, order fulfillment, and value-added services. Whether you need short-term storage or a long-term distribution partner, our scalable solutions are tailored to your business needs.',
    icon: Warehouse,
    image: 'service-warehousing',
  },
  {
    slug: 'import',
    title: 'Import Logistics',
    description: 'Seamlessly navigate customs and import regulations for timely delivery of your goods.',
    longDescription: 'Importing goods can be complex, but with our expert guidance, it doesn\'t have to be. We manage the entire import process, from documentation and customs clearance to final delivery. Our deep understanding of Indian and international trade regulations ensures your shipments arrive on time and in compliance, avoiding costly delays.',
    icon: Ship,
    image: 'service-import',
  },
  {
    slug: 'export',
    title: 'Export Logistics',
    description: 'Expand your reach to international markets with our reliable and efficient export services.',
    longDescription: 'Take your products to the global stage with our comprehensive export logistics services. We coordinate all aspects of the export journey, including packaging, freight forwarding, and compliance with destination country requirements. Our goal is to make your expansion into new markets as smooth and profitable as possible.',
    icon: Truck,
    image: 'service-export',
  },
];
