import { Camera, Zap, ShieldCheck, PlusCircle } from "lucide-react";

export const CAMERAS = [
  {
    id: "cam-v4",
    badge: "Save 22%",
    name: "Wyze Cam v4",
    desc: "The clearest Wyze Cam ever made.",
    image: `${import.meta.env.BASE_URL}7377c4c026acb3c476e41ccec1e0376490ee2cb9 (1).png`,
    colors: [
      {
        label: "White",
        hex: "#f5f5f0",
        img: `${import.meta.env.BASE_URL}7377c4c026acb3c476e41ccec1e0376490ee2cb9 (1).png`,
      },
      {
        label: "Grey",
        hex: "#8a8a86",
        img: `${import.meta.env.BASE_URL}7377c4c026acb3c476e41ccec1e0376490ee2cb9 (1).png`,
      },
    ],
    price: 27.98,
    original: 35.98,
    defaultQty: 1,
  },
  {
    id: "cam-pan-v3",
    badge: "Save 12%",
    name: "Wyze Cam Pan v3",
    desc: "360° pan and 180° tilt security camera.",
    image: `${import.meta.env.BASE_URL}6e1650a4902c8e51d612c6363434bb36c8d74688.png`,
    colors: [
      {
        label: "White",
        hex: "#f5f5f0",
        img: `${import.meta.env.BASE_URL}6e1650a4902c8e51d612c6363434bb36c8d74688.png`,
      },
    ],
    price: 34.98,
    original: 39.98,
    defaultQty: 2,
  },
  {
    id: "floodlight-v2",
    badge: "Save 22%",
    name: "Wyze Cam Floodlight v2",
    desc: "2K floodlight camera with a wide angle view for your garage.",
    image: `${import.meta.env.BASE_URL}96d92fa4f08e0bdd9fa6fd7b1e59231ec3d3d38b.png`,
    colors: [
      {
        label: "White",
        hex: "#f5f5f0",
        img: `${import.meta.env.BASE_URL}96d92fa4f08e0bdd9fa6fd7b1e59231ec3d3d38b.png`,
      },
      {
        label: "Black",
        hex: "#1a1a1a",
        img: `${import.meta.env.BASE_URL}96d92fa4f08e0bdd9fa6fd7b1e59231ec3d3d38b.png`,
      },
    ],
    price: 69.98,
    original: 89.98,
    defaultQty: 0,
  },
  {
    id: "doorbell",
    badge: null,
    name: "Wyze Duo Cam Doorbell",
    desc: "Two cameras. Two views. Double the porch protection.",
    image: `${import.meta.env.BASE_URL}0d7c4e5400ad8bef25d0ac786f415794250cefd5.png`,
    colors: [
      {
        label: "Black",
        hex: "#1a1a1a",
        img: `${import.meta.env.BASE_URL}0d7c4e5400ad8bef25d0ac786f415794250cefd5.png`,
      },
    ],
    price: 89.98,
    original: null,
    defaultQty: 0,
  },
  {
    id: "battery-pro",
    badge: null,
    name: "Wyze Battery Cam Pro",
    desc: "Protect anywhere, free. 2.5K HDR. No power outlet or electrician needed.",
    image: `${import.meta.env.BASE_URL}25ced552047f1e871354f9620f3a60c5948b3b1a.png`,
    colors: [
      {
        label: "White",
        hex: "#f5f5f0",
        img: `${import.meta.env.BASE_URL}25ced552047f1e871354f9620f3a60c5948b3b1a.png`,
      },
      {
        label: "Black",
        hex: "#1a1a1a",
        img: `${import.meta.env.BASE_URL}25ced552047f1e871354f9620f3a60c5948b3b1a.png`,
      },
    ],
    price: 99.98,
    original: null,
    defaultQty: 0,
  },
];

export const PLANS = [
  {
    id: "cam-unlimited",
    name: "Cam Unlimited",
    price: 9.99,
    original: 12.99,
    period: "/mo",
    desc: "Unlimited cloud recording for every camera on your account.",
  },
];

export const SENSORS = [
  {
    id: "motion",
    name: "Wyze Sense Motion Sensor",
    image: `${import.meta.env.BASE_URL}c5d210d5bb593396f4f1f51b5f3538c79613ef44.png`,
    price: 9.98,
    original: null,
    defaultQty: 2,
  },
  {
    id: "hub",
    name: "Wyze Sense Hub (Required)",
    image: `${import.meta.env.BASE_URL}822f111b8d7505688a09b4d01cc536f6f009a8cd.png`,
    price: 0,
    original: 24.99,
    defaultQty: 1,
  },
];

export const EXTRAS = [
  {
    id: "sdcard",
    name: "Wyze MicroSD Card (256GB)",
    image: `${import.meta.env.BASE_URL}9f076fc4511198593abbc00cec845119c27f4406.png`,
    price: 14.96,
    original: null,
    defaultQty: 2,
  },
];

// Always-included flat-rate line, shown in the review only (not an interactive step)
export const SHIPPING = { name: "Fast Shipping", price: 0, original: 6.99 };

// Text shown inside the 30-day guarantee badge on the review/checkout card
export const GUARANTEE = {
  badgeLabel: "100%",
  title: "30-day hassle-free returns",
  desc: "If you're not totally in love with the product, we will refund you 100%",
};

export const STEPS = [
  { id: 1, title: "Choose your cameras", icon: Camera },
  { id: 2, title: "Choose your plan", icon: Zap },
  { id: 3, title: "Choose your sensors", icon: ShieldCheck },
  { id: 4, title: "Add extra protection", icon: PlusCircle },
];
