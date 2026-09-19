import chickenAeration from "../assets/chicken-aeration.png";
import chickenLandscaping from "../assets/chicken-landscaping.png";
import chickenLeaf from "../assets/chicken-leaf.png";
import chickenMowing from "../assets/chicken-mowing.png";
import chickenMulch from "../assets/chicken-mulch.png";
import chickenSnow from "../assets/chicken-snow.png";
import chickenSpring from "../assets/chickent-spring.png";
import chickenTrimming from "../assets/chicken-trimming.png";

export const SERVICE_OPTIONS = [
  { name: "Lawn mowing", image: chickenMowing },
  { name: "Leaf cleanup", image: chickenLeaf },
  { name: "Mulch", image: chickenMulch },
  { name: "Shrub trimming", image: chickenTrimming },
  { name: "Landscaping", image: chickenLandscaping },
  { name: "Aeration", image: chickenAeration },
  { name: "Spring cleanup", image: chickenSpring },
  { name: "Snow removal", image: chickenSnow },
];

export const MARKETING_SERVICE_OPTIONS = [
  { ...SERVICE_OPTIONS[0], title: "Lawn Mowing" },
  { ...SERVICE_OPTIONS[2], title: "Mulch Installation" },
  { ...SERVICE_OPTIONS[5], title: "Lawn Aeration" },
  { ...SERVICE_OPTIONS[1], title: "Leaf Removal" },
  { ...SERVICE_OPTIONS[4], title: "Landscaping" },
  { ...SERVICE_OPTIONS[3], title: "Shrub & Hedge Trimming" },
  { ...SERVICE_OPTIONS[6], title: "Spring Cleanup" },
  { ...SERVICE_OPTIONS[7], title: "Snow Removal" },
];
