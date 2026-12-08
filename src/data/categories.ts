import {
  BatteryCharging,
  Cpu,
  House,
  Laptop,
  Printer,
  ShieldCheck,
  Smartphone,
  Wifi,
  type LucideIcon,
} from "lucide-react";

export type Category = {
  label: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  subcategories: string[];
};

export const categories: Category[] = [
  {
    label: "Office Equipment",
    icon: Printer,
    image: "/imges/1760503999-printerScanner.jpg",
    imageAlt: "Office printers, scanner, and copier",
    subcategories: [
      "Printers",
      "Scanner",
      "Projectors",
      "Photocopier",
      "Toner/Cartridge",
      "Conference System",
      "Tripod",
    ],
  },
  {
    label: "Server & Network",
    icon: Wifi,
    image: "/imges/1760504020-server.jpg",
    imageAlt: "Server rack, laptop, and network router",
    subcategories: [
      "Server",
      "Router",
      "Network Switch",
      "Network Adapter",
      "Storage & NAS",
      "Cables & Accessories",
    ],
  },
  {
    label: "UPS & Power Backup",
    icon: BatteryCharging,
    image: "/category-products/ups/kstar-650va-offline.png",
    imageAlt: "KSTAR 650VA offline UPS",
    subcategories: [
      "Offline UPS",
      "Online UPS",
      "Line-Interactive UPS",
      "UPS Batteries",
      "Power Solutions",
    ],
  },
  {
    label: "Gadget & Entertainment",
    icon: House,
    image: "/imges/1761549482-Icon_2.jpg",
    imageAlt: "Gadgets including a smartwatch, speaker, and earbuds",
    subcategories: [
      "Audio Gadget",
      "Wearable Tech",
      "Photography & Videography Gadgets",
      "Home Appliance",
      "Travel and Outdoor Gadgets",
      "Health And Wellness",
    ],
  },
  {
    label: "Personal Computer",
    icon: Laptop,
    image: "/imges/1748767405-category_personal_computer_icon.jpg",
    imageAlt: "Desktop computer, monitor, and laptop",
    subcategories: [
      "Laptop",
      "Desktop PC",
      "All-in-One PC",
      "Mini PC",
      "Monitor",
      "Keyboard & Mouse",
      "Laptop Accessories",
    ],
  },
  {
    label: "PC Component",
    icon: Cpu,
    image: "/imges/1758706492-PC-Component.jpg",
    imageAlt: "PC components including a graphics card, motherboard, and processor",
    subcategories: [
      "Processor",
      "Motherboard",
      "Graphics Card",
      "Memory",
      "Storage",
      "Power Supply",
      "PC Case & Cooling",
    ],
  },
  {
    label: "Smart Home & Office Solution",
    icon: Smartphone,
    image: "/imges/1758706539-Smart-Home-_-Office-Solution.jpg",
    imageAlt: "Smart home switches, lights, and sensors",
    subcategories: [
      "Smart Lighting",
      "Smart Appliances",
      "Smart Speakers",
      "Home Automation",
      "Office Solutions",
      "Smart Security",
    ],
  },
  {
    label: "Security System",
    icon: ShieldCheck,
    image: "/imges/1759060186-Security-System.jpg",
    imageAlt: "Security cameras and a mobile security control panel",
    subcategories: [
      "CCTV Camera",
      "IP Camera",
      "DVR & NVR",
      "Access Control",
      "Alarm System",
      "Smart Locks",
    ],
  },
];
