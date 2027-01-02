
interface ImageType{
  src:string,
  height?:number,
  width?:number
}

export interface WorkDataType{
    name:string,
    role:string,
    image:ImageType,
    domain:string,
    link:string,
    technology:string,
    description:string,
}

export const workData:WorkDataType[] = [
    {
      "name": "Ace360Degree",
      "role":"Full Stack Development",
      "image": {src:"/work/ace.jpg", width:2824,height:2824},
      "link": "https://www.ace360degree.com/",
      "domain": "Digital Marketing & Web Development Agency",
      "technology": "Laravel, ReactJS, Vercel, VPS Hosting, JavaScript, Tailwind CSS, MySQL",
      "description": "<p>Developed a modern and responsive business website for Ace360Degree, a digital marketing and web development agency, transforming the provided Figma designs into a polished digital experience. The website was built to establish a strong online presence while effectively communicating the agency's services, expertise, and capabilities.</p><p>Implemented the frontend using ReactJS and Tailwind CSS, ensuring a clean component-based architecture, pixel-perfect layouts, and responsive experiences across different screen sizes and devices.</p><p>Developed a custom Content Management System using Laravel and MySQL, allowing the business to efficiently manage website content, update information, and maintain its digital presence without requiring technical assistance.</p><p>Handled application deployment and production hosting using Vercel and VPS infrastructure, ensuring a reliable deployment workflow and a scalable foundation for future website enhancements.</p>"
    },
    {
      "name": "Cosmos",
      "role":"Frontend Development",
      "image": {src:"/work/cosmos.jpg", width:3865,height:2257},
      "link": "https://cosmosseals.com/",
      "domain": "Mechanical Manufacturing",
      "technology": "CodeIgniter 4, jQuery, CSS, PHP, MySQL, JavaScript",
      "description": "<p>Designed and developed a professional product catalogue website for Cosmos, a mechanical manufacturing company, with the objective of showcasing its products, manufacturing capabilities, and business offerings through a structured digital platform.</p><p>Translated the approved Figma designs into a functional and responsive website, focusing on visual consistency, intuitive navigation, and an accessible browsing experience for potential customers and business partners.</p><p>Built a custom Content Management System using CodeIgniter 4, PHP, and MySQL, enabling administrators to manage product information, catalogue entries, website content, and other essential business information.</p><p>Integrated JavaScript and jQuery to implement interactive website functionality while maintaining a lightweight and maintainable frontend using CSS. The result is a dedicated product showcase platform that simplifies product discovery and strengthens the company's online presence.</p>"
    },
    {
      "name": "GLX Aspire",
      "role":"Website Development",
      "image": {src:"/work/glx.jpg", width:5720,height:3813},
      "link": "https://www.glxaspire.in/",
      "domain": "Chemical Industry & Textile Solutions",
      "technology": "CodeIgniter 4, JavaScript, GSAP, CSS, PHP, MySQL",
      "description": "<p>Designed and developed a corporate website for GLX Aspire, a company operating in the chemical and textile industry. The primary objective was to establish a compelling digital identity that communicates the company's vision, capabilities, industrial expertise, and commitment to delivering innovative solutions.</p><p>Created a visually engaging website experience with carefully structured layouts and responsive interfaces, ensuring that the company's services, capabilities, and business objectives are presented clearly and professionally.</p><p>Implemented interactive animations and engaging visual transitions using JavaScript and GSAP, enhancing the overall browsing experience while maintaining smooth navigation and a modern visual identity.</p><p>Developed the backend and content management functionality using CodeIgniter 4, PHP, and MySQL, providing an efficient way to manage website content and maintain business information. The completed platform combines corporate storytelling with an engaging and interactive web experience.</p>"
    },
    {
      "name": "Kuwal Sanam Architekts",
      "role":"Full Stack Development",
      "image": {src:"/work/kuwal.jpg", width:4032,height:3024},
      "link": "https://www.kuwalsanamarchitekts.com/",
      "domain": "Architecture & Interior Design",
      "technology": "ReactJS, NextJS, Laravel, MySQL, GSAP, Framer Motion, ScrollSmoother, CSS Animations",
      "description": "<p>Designed and developed an immersive digital portfolio website for Kuwal Sanam Architekts, an architecture and design firm, with the goal of showcasing its exceptional architectural projects, creative capabilities, design philosophy, and professional portfolio through a distinctive online experience.</p><p>Transformed the creative direction into a highly interactive frontend using ReactJS and NextJS, focusing on sophisticated layouts, pixel-perfect implementation, responsive design, and seamless navigation. Every section was carefully crafted to complement the visual identity and architectural aesthetics of the brand.</p><p>Implemented advanced animation experiences using GSAP, ScrollSmoother, Framer Motion, and custom CSS animations. Developed engaging scroll interactions, dynamic transitions, and immersive visual effects to create a memorable browsing experience that goes beyond a conventional portfolio website.</p><p>Developed a custom backend CMS using Laravel and MySQL, allowing the team to manage projects, portfolio content, and website information efficiently. The result is a visually distinctive and scalable digital platform that reflects the firm's creativity, expertise, and architectural excellence.</p>"
    },
    {
      "name": "Rexello",
      "role":"Frontend Development",
      "image": {src:"/work/rexello.jpg", width:4000,height:3000},
      "link": "https://rexello.com/",
      "domain": "Manufacturing",
      "technology": "CodeIgniter 4, MySQL, JavaScript, PHP, Bootstrap, E-Commerce, CMS, ERP",
      "description": "<p>Developed a comprehensive digital platform for Rexello, a manufacturing company, combining an online product catalogue website with an inventory management solution to support its product presentation and internal business operations.</p><p>Built the online catalogue to showcase the company's products through an organized and user-friendly interface, making it easier for customers and business partners to explore product information and understand the company's offerings.</p><p>Developed business management functionality incorporating inventory management and ERP-related modules, helping streamline product records, stock information, and essential operational workflows through a centralized system.</p><p>Implemented the application using CodeIgniter 4, PHP, MySQL, JavaScript, and Bootstrap, with custom CMS functionality for managing website content and business information. The solution brings together the company's online presence and operational management within a unified digital ecosystem.</p>"
    },
    {
      "name": "Debleena",
      "role":"Full Stack Development",
      "image": {src:"/work/debleena.jpg", width:4298,height:2831},
      "link": "https://debleena.com/",
      "domain": "Influencer & Personal Branding",
      "technology": "CodeIgniter 4, MySQL, JavaScript, PHP, GSAP, CMS",
      "description": "<p>Designed and developed a personalized portfolio website for Debleena, an influencer, with the objective of creating a distinctive digital identity that highlights her personality, talents, professional achievements, and creative journey.</p><p>Focused on building an engaging and visually appealing interface that presents her portfolio, accomplishments, and personal brand through thoughtfully designed website sections and intuitive navigation.</p><p>Integrated GSAP animations and JavaScript interactions to enhance the website with smooth transitions, dynamic visual elements, and engaging animations, creating a memorable experience for visitors across different devices.</p><p>Developed a custom Content Management System using CodeIgniter 4, PHP, and MySQL, enabling efficient management of portfolio content, achievements, website information, and other dynamic sections. The platform provides a flexible foundation for maintaining and growing her digital presence.</p>"
    },
    {
      "name": "Claims Management",
      "role":"Full Stack Development",
      "image": {src:"/work/claims.jpg", width:3401,height:1920},
      "link": "",
      "domain": "Insurance & Claims Management",
      "technology": "ReactJS, Vite, NodeJS, MySQL, Multer, AWS S3, VPS Hosting, Push Notifications, Live Location Tracking, Maps API, Real-Time Communication, Role-Based Access Control",
      "description": "<p>Developed a comprehensive Business Process Management (BPM) application for a claims management agency, designed to digitize and streamline complex insurance claim operations involving multiple departments, user roles, and verification stages. The platform supports more than 100 users distributed across different locations in India.</p><p>Built the frontend using ReactJS and Vite, delivering an intuitive and responsive interface tailored to the operational requirements of data entry executives, supervisors, field officers, and administrators. Implemented role-based access control to ensure that users can access only the features and information relevant to their responsibilities.</p><p>Developed the backend using NodeJS and MySQL, implementing structured APIs and business workflows to manage claims throughout their complete lifecycle. Integrated Multer and AWS S3 for document uploads and storage, alongside push notifications, real-time communications, Maps API, and live location tracking to support field operations and interdepartmental coordination.</p><p>Implemented multi-stage claim processing workflows with security checks, verification mechanisms, and role-specific operational controls to maintain accountability and streamline approvals. Deployed the application on VPS infrastructure, delivering a centralized platform that improves operational visibility, communication, and claims processing efficiency across India.</p>"
    },
    {
      "name": "Aviation Training Institute",
      "role":"Full Stack Development",
      "image": {src:"/work/aviation.jpg", width:5547,height:3876},
      "link": "",
      "domain": "Aviation Education & Training",
      "technology": "CodeIgniter, PHP, MySQL, JavaScript, Real-Time Communication, Payment Integration, Role-Based Access Control, Multi-Branch Management, HR Management System, CMS, ERP",
      "description": "<p>Developed a comprehensive digital ecosystem for an aviation training institute, covering its corporate website, marketing landing pages, Content Management System, and Enterprise Resource Planning platform. The project focused on strengthening the institute's online presence while digitizing its internal business operations.</p><p>Designed and developed responsive websites and dedicated landing pages to showcase the institute's training programs, facilities, services, and educational offerings. Focused on creating accessible and conversion-oriented interfaces that improve the institute's visibility and support its online marketing activities.</p><p>Developed a centralized ERP platform using CodeIgniter and MySQL to manage complex business operations across multiple branches throughout India. The system incorporates HR management, employee administration, branch-level controls, role-based access, payment integrations, and institute-specific business workflows.</p><p>Implemented real-time communication capabilities and centralized management functionality to support coordination between different departments and branches. The platform was designed to accommodate an organization with more than 1,000 employees, providing a scalable foundation for managing its workforce and day-to-day institutional operations.</p>"
    },
    {
      "name": "B2B Management",
      "role":"Frontend Development",
      "image": {src:"/work/b2b.jpg", width:6016,height:4016},
      "link": "",
      "domain": "B2B E-Commerce & Construction Assets",
      "technology": "Laravel, PHP, MySQL, Real-Time Communication, Live Delivery Tracking, Inventory Management, Client Management, Payment Integration",
      "description": "<p>Developing a scalable Business-to-Business e-commerce platform focused on the commercial exchange of construction-related assets and materials. The application is designed to connect businesses, streamline procurement operations, and provide a centralized digital marketplace for managing B2B transactions.</p><p>Building the application backend using Laravel and MySQL, with a focus on scalable architecture and structured business logic capable of supporting complex product catalogues, business accounts, inventory operations, and transaction workflows.</p><p>Implementing advanced inventory management and client management capabilities to help businesses maintain product availability, organize customer information, and efficiently manage their commercial relationships. Payment integrations are also incorporated to support streamlined and secure transaction processing.</p><p>Developing real-time communication and live delivery tracking functionality to provide better visibility into order fulfilment and delivery operations. The platform aims to deliver an integrated B2B commerce experience that connects inventory, clients, payments, and logistics within a unified business management ecosystem.</p>"
    },
    {
      "name": "Healthcare Institute Management",
      "role":"Full Stack Development",
      "image": {src:"/work/hospital.jpg", width:5184,height:3456},
      "link": "",
      "domain": "Healthcare & Institute Management",
      "technology": "ReactJS, NodeJS, CodeIgniter, REST APIs, MSSQL, Caching, Performance Optimization, Inventory Management, Pixel-Perfect UI",
      "description": "<p>Contributed to the maintenance, enhancement, and scalability of a healthcare institute management software platform, focusing on improving existing business operations and delivering reliable functionality to support the institute's day-to-day activities.</p><p>Developed and maintained REST APIs using NodeJS and CodeIgniter to support different application modules, with particular involvement in inventory management services. Worked with MSSQL databases to handle business data and ensure efficient communication between application components.</p><p>Focused on application performance improvements through caching strategies, API optimization, and improvements to existing backend workflows. Worked on maintaining application stability while supporting scalability and the evolving operational requirements of the healthcare management platform.</p><p>Developed pixel-perfect and responsive landing pages using ReactJS, translating design requirements into polished user interfaces that strengthen the organization's online presence. Combined frontend development, backend API engineering, and performance optimization to contribute to both the application's internal functionality and its external digital experience.</p>"
    }
  ]