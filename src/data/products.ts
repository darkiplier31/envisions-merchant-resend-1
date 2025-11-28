import { Product } from "@/types/product";
import powerMeasurement from "@/assets/power_measurement.jpg";
import smartFarming from "@/assets/smart_farming.jpg";
import oeeImage from "@/assets/OEE.jpeg";

export const products: Product[] = [
  {
    id: "power-measurement",
    name: "Power Measurement Monitoring Panel",
    description: "Advanced electrical power monitoring system with real-time analytics",
    longDescription: "Our Power Measurement Monitoring Panel provides comprehensive electrical parameter monitoring with high-precision measurement capabilities. Ideal for industrial facilities requiring detailed power consumption analysis and optimization.",
    price: 2499,
    image: powerMeasurement,
    category: "Power Management",
    features: [
      "Real-time power monitoring",
      "Energy consumption analytics",
      "Multi-channel measurement",
      "Alert system for anomalies",
      "Data logging and export",
      "Remote access capability"
    ],
    specifications: [
      { label: "Voltage Range", value: "100-480V AC" },
      { label: "Current Measurement", value: "0.1-100A" },
      { label: "Accuracy", value: "±0.5%" },
      { label: "Display", value: "7\" Touch Screen" },
      { label: "Communication", value: "Ethernet, RS485, WiFi" },
      { label: "Mounting", value: "Panel Mount" }
    ]
  },
  {
    id: "smart-farming",
    name: "Greenhouse Smart Farming Monitoring Panel",
    description: "IoT-enabled agricultural monitoring system for optimal crop management",
    longDescription: "Transform your greenhouse operations with our Smart Farming Monitoring Panel. Monitor and control environmental parameters including temperature, humidity, soil conditions, and more. Maximize yield while minimizing resource consumption.",
    price: 1899,
    image: smartFarming,
    category: "Agriculture Tech",
    features: [
      "Multi-sensor environmental monitoring",
      "Soil moisture and pH tracking",
      "Temperature and humidity control",
      "Automated irrigation management",
      "Light intensity monitoring",
      "Mobile app integration"
    ],
    specifications: [
      { label: "Sensors", value: "Temp, Humidity, Soil, Light, pH" },
      { label: "Display", value: "5\" TFT Color Display" },
      { label: "Connectivity", value: "WiFi, Bluetooth, GSM" },
      { label: "Power Supply", value: "12-24V DC" },
      { label: "Operating Temp", value: "-10°C to 60°C" },
      { label: "Enclosure", value: "IP65 Weatherproof" }
    ]
  },
  {
    id: "oee-measurement",
    name: "OEE (Overall Equipment Effectiveness) Measurement Panel",
    description: "Industrial performance monitoring system for manufacturing efficiency",
    longDescription: "Maximize your manufacturing efficiency with our OEE Measurement Panel. Track availability, performance, and quality metrics in real-time. Make data-driven decisions to reduce downtime and improve productivity.",
    price: 3299,
    image: oeeImage,
    category: "Manufacturing Analytics",
    features: [
      "Real-time OEE calculation",
      "Downtime tracking and analysis",
      "Quality defect monitoring",
      "Performance benchmarking",
      "Production cycle analysis",
      "Shift-based reporting"
    ],
    specifications: [
      { label: "Input Channels", value: "16 Digital, 8 Analog" },
      { label: "Processing", value: "ARM Cortex-A7 Quad-Core" },
      { label: "Storage", value: "8GB Internal + SD Card" },
      { label: "Display", value: "10\" Industrial Touch Panel" },
      { label: "Communication", value: "Ethernet, Modbus, OPC-UA" },
      { label: "Certification", value: "CE, UL, RoHS" }
    ]
  }
];
