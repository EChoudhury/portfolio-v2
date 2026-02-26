// import type { Page } from './types';

// export const pages: Page[] = [
//   {
//     title: "Hi, I'm Erich.",
//     description: "Created four, to-scale, 3-D models of Antarctic rocks...",
//     link: "https://www.nsf.gov/awardsearch/...",
//     color: "#574AE2",
//     leftTextColor: "#574AE2",
//     image: "img/Rock3Gif.gif"
//   },
//   {
//     title: "Landscape Evolution in the McMurdo Dry Valleys",
//     description: "Created four, to-scale, 3-D models of Antarctic rocks...",
//     link: "https://www.nsf.gov/awardsearch/...",
//     color: "#222A68",
//     leftTextColor: "#222A68",
//     image: "img/Rock3Gif.gif"
//   },
//   {
//     title: "Microsoft AIRSIM and ROS Integration",
//     description: "Modeled Woodward Hall from UNC Charlotte in Unreal Engine 4...",
//     link: "https://github.com/EChoudhury",
//     color: "#654597",
//     leftTextColor: "#654597",
//     isPrivate: true
//   }
// ];

import type { Page } from './types';

export const pages: Page[] = [
  {
    id: "engineering",
    color: "#574AE2", 
    leftTextColor: "#574AE2",
    
    // Section 1: About
    sectionOneTextColor: "#574AE2",
    aboutTitle: "Roboticist & Full Stack Engineer",
    aboutText: "I’m a computer engineer with a Master’s degree in computer science, specializing in AI. My experience ranges from enterprise-level cloud software to robotics research and I’m interested in tackling complex problems in robotics, sustainability, and software while bridging the gap between hardware and high-level AI.",
    aboutStack: "Python, Java, C++, JavaScript, React, Node.js, SQL, PyTorch, ROS",
    // Section 2: Grid (The 2x3 Square Gallery)
    sectionTwoTextColor: "#222A68",
    gridTitle: "Featured Technical Projects",
    subProjects: [
      { title: "PolicyGuide", image: "/policyguide.gif", link: "#", tags: [ "Python", "PyTorch", "Robotics"], description: "Master's Thesis at the Robot Learning Lab Freiburg. Introduced ”PolicyGuide: Inference Time Policy Guidance from Language using Unstructured Data,” leveraging the multimodality of diffusion models to steer robotic policies at inference time." },
      { title: "Contact Diffusion Policy", image: "/project.gif", link: "#", tags: [ "Python", "IsaacSim", "Robotics"], description: "Master's Project at the Robot Learning Lab Freiburg. Researched low-dimensional diffusion policies leveraging joint-force sensing as the sole input modality, benchmarking against alternative input sources to evaluate performance." },
      { title: "Foundation Pose Extension", image: "/franka.jpg", link: "https://github.com/EChoudhury/FoundationPoseExtension", tags: ["Kalibr", "ROS1", "Python"], description: "Integrated FoundationPose with a Franka Emika Panda robot using ROS Noetic for use in research. Containerized and adapted Intel RealSense camera calibration with Kalibr and generated custom object meshes using BundleSDF for use in pose estimation." },
      { title: "COVID-19 Social Distancing Monitor", image: "/Demo.gif", link: "https://github.com/EChoudhury/COVID-19-Social-Distancing-Monitor", tags: ["Python", "IoT"], description: "Created a near real time COVID-19 social distance monitoring system to help estimate distances between people to verify social distancing. Utilized pre-existing libraries such as YOLOv5, Deep Sort, and Deeper Depth prediction to create a pipelined, deep-learning solution." },
      { title: "Woodward Hall Sim", image: "/airsim.gif", link: "#", tags: ["Unreal Engine", "AirSim", "ROS1"], description: "Modeled Woodward Hall from UNC Charlotte in Unreal Engine 4 and integrated it with Microsoft AIRSIM and ROS for advanced robotics simulations." },
      { title: "Mixed Reality Object Detection", image: "/SeniorDesign.PNG", link: "#", tags: ["Unity3D", "C", "C#"], description: "Implemented YOLOv4 object detection on HoloLens for a senior design project, enabling real-time object detection and localization in the user's environment." },
      { title: "Antarctic Rocks", image: "/Rock3Gif.gif", link: "#", tags: ["3D Modeling", "Blender"], description: "Created four, to-scale, 3-D models of Antarctic rocks using photogrammetry for NSF-funded research on landscape evolution in the McMurdo Dry Valleys." },
      { title: "VLSI Accumulator", image: "/VLSI.PNG", link: "#", tags: ["VLSI", "Hardware", "VHDL"], description: "Designed and simulated a VLSI accumulator circuit using Verilog, demonstrating proficiency in digital logic design and hardware description languages." },
    ],
    
    // Section 3: Resume
    sectionThreeTextColor: "#654597",
    resumeTitle: "Experience & Education",
    resumeItems: [
      { year: "2024-2025", role: "Research Assistant", company: "Robot Learning Lab Freiburg" },
      { year: "2021-2022", role: "Software Engineer", company: "Siemens Digital Industries Software" },
      { year: "2020-2021", role: "Software Engineering Intern", company: "Siemens Digital Industries Software" },
      { year: "2018-2020", role: "Physics Teaching Assistant", company: "University Center for Academic Excellence" },
      { year: "2018", role: "Administrative Intern", company: "Envision Charlotte" }
    ],
    resumeItemsEdu: [
      { year: "2025", role: "MSc in Computer Science, Concentration in AI", company: "Albert-Ludwig Universität Freiburg" },
      { year: "2021", role: "BS in Computer Engineering, Mathematics Minor", company: "University of North Carolina at Charlotte" }
    ],

    sectionFourTextColor: "#747FD2",
  }
];