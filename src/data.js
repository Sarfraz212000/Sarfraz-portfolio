// All content and links live here. Edit this one file to update the whole site.

export const profile = {
  name: 'Md Sarfraz Ahamad',
  role: 'Java Backend Developer',
  location: 'Hyderabad, India',
  headline: 'I build secure Spring Boot microservices and REST APIs.',
  summary:
    '2+ years of experience building Spring Boot microservices and REST APIs. Hands-on with Spring Data JPA, Hibernate, MySQL, Spring Security (OAuth 2.0, JWT), API Gateway and service discovery. I have worked in Agile/Scrum teams across the full SDLC, from requirement analysis to production support.',
}

export const links = {
  email: 'mdsarfraz212k@gmail.com',
  phone: '8406968023',
  linkedin: 'https://www.linkedin.com/in/sarfraz-ahmed786/',
  github: 'https://github.com/Sarfraz212000',
  credly:
    'https://www.credly.com/badges/aedde365-0dbe-4642-90ef-de15ce1f14c6/linked_in?t=tmj2uh',
  resume: './Sarfraz_Ahamad_Resume.pdf',
}

export const nav = [
  { id: 'top', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const tech = [
  'Java',
  'Spring Boot',
  'Spring Security',
  'Spring Cloud',
  'Hibernate',
  'MySQL',
  'Oracle',
  'Microservices',
  'REST APIs',
  'Docker',
  'Kafka',
  'Jenkins',
  'AWS',
  'Git',
  'Postman',
  'Swagger',
  'SonarQube',
  'React',
]

export const services = [
  {
    title: 'Backend development',
    points: [
      'Spring Boot microservices with a layered Controller, Service, Repository, DTO and Entity structure',
      'RESTful APIs with consistent validation and error responses',
      'Persistence with Spring Data JPA, Hibernate and MySQL',
      'Reusable components for API responses, transaction IDs and request logging',
    ],
  },
  {
    title: 'API security and management',
    points: [
      'OAuth 2.0 and JWT authentication and authorization',
      'API Gateway and service discovery between microservices',
      'API products, subscription plans, rate limiting and quotas',
    ],
  },
  {
    title: 'Quality and delivery',
    points: [
      'API testing with Postman, Swagger, JUnit and Mockito',
      'Code quality checks with SonarQube',
      'Agile and Scrum, from requirements to production support',
    ],
  },
]

export const skillGroups = [
  {
    title: 'Backend',
    items: [
      'Core Java',
      'Java 8',
      'Spring Boot',
      'Spring MVC',
      'Spring Data JPA',
      'Spring Security',
      'Spring Cloud',
      'Spring Batch',
      'Hibernate',
      'REST APIs',
    ],
  },
  {
    title: 'Architecture',
    items: ['Microservices', 'Monolithic', 'API Gateway', 'Service discovery', 'OAuth 2.0', 'JWT'],
  },
  { title: 'Databases', items: ['MySQL', 'Oracle'] },
  {
    title: 'Tools & DevOps',
    items: [
      'Maven',
      'Git',
      'GitHub',
      'Docker',
      'Jenkins',
      'Kafka',
      'Postman',
      'Swagger',
      'SonarQube',
      'JUnit',
      'Mockito',
      'Log4j',
    ],
  },
  { title: 'Cloud', items: ['AWS IAM', 'AWS EC2', 'AWS RDS', 'AWS S3'] },
  { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { title: 'Process', items: ['SDLC', 'Agile', 'Scrum'] },
  { title: 'IDEs & OS', items: ['IntelliJ', 'Eclipse', 'STS', 'VS Code', 'Linux', 'Windows'] },
]

export const experience = [
  {
    company: 'Innovantage IT Consultancy India Pvt. Ltd.',
    role: 'Java Backend Developer',
    period: 'Aug 2025 – Present',
    place: 'Hyderabad',
    stack: 'Java, Spring Boot, Microservices, REST APIs, MySQL',
    points: [
      'Develop and maintain Spring Boot microservices with a layered Controller, Service, Repository, DTO and Entity structure.',
      'Build and optimise RESTful APIs, with persistence on Spring Data JPA, Hibernate and MySQL.',
      'Implement OAuth 2.0 and JWT-based authentication and authorization.',
      'Work with API Gateway and service discovery for routing and communication between microservices.',
      'Built reusable common components for standard API responses, transaction ID handling, request interception and transaction logging.',
      'Work with API management: API products, subscription plans, rate limiting and quotas.',
      'Use SonarQube for code quality, and test APIs with Postman and Swagger across positive, negative, validation and exception cases.',
      'Take part in requirement analysis, development, debugging, deployment and production support.',
    ],
  },
  {
    company: 'Ashok IT',
    role: 'Technical Mentor (Full-time)',
    period: 'Dec 2024 – Jul 2025',
    place: 'Hyderabad',
    stack: 'Java, Spring Boot, databases',
    points: [
      'Ran doubt-clearing sessions on Java, Spring Boot and database concepts for the Full Stack course.',
      'Took classroom sessions when the regular faculty was unavailable.',
      'Conducted exams, assessments and mock interviews, and gave feedback to prepare students for technical interviews.',
    ],
  },
  {
    company: 'Anarghya Communications Pvt. Ltd.',
    role: 'Junior Full Stack Java Developer',
    period: 'Nov 2023 – Aug 2024',
    place: 'Hyderabad',
    stack: 'Java, Spring Boot, Microservices, REST APIs, Spring Data JPA, Hibernate, MySQL',
    points: [
      'Developed backend services and REST APIs with Java and Spring Boot.',
      'Implemented database operations with Spring Data JPA, Hibernate and MySQL.',
      'Tested APIs with Postman and reported backend defects during development.',
      'Integrated backend APIs with frontends built in HTML, CSS, JavaScript and React.',
    ],
  },
]

export const project = {
  name: 'Smart City API Marketplace',
  period: 'Aug 2025 – Present',
  team: 'Team of 7',
  role: 'Backend Developer',
  summary:
    'A central API platform that delivers Smart City services through standard, secure APIs. Developers, partners and applications can discover, subscribe to and consume city service APIs without integrating with each backend system directly.',
  domains: ['Public Transport', 'Parking Availability', 'Citizen Service Requests'],
  platform: [
    'API access management',
    'Security',
    'Subscriptions',
    'Rate limiting',
    'Quotas',
    'Transaction tracking',
    'Usage monitoring',
  ],
}

export const otherProjects = [
  {
    name: 'IES: Integrated Eligibility System',
    status: 'Government',
    meta: 'Rhode Island Department of Human Services (DHS)',
    summary:
      'A government application used by the Rhode Island Department of Human Services to decide citizen eligibility for health, insurance and social assistance benefits. DHS case workers use it to register citizens, collect the required information, apply program-specific eligibility rules, issue benefits and communicate eligibility decisions to citizens.',
    tags: [
      'Citizen registration',
      'Eligibility determination',
      'Benefit issuance',
      'Citizen communication',
    ],
  },
  {
    name: 'Petex: Pet Management System',
    status: 'Completed',
    meta: 'Four modules: Users, Administrators, Vendors, Doctors',
    summary:
      'A pet management system that brings pet-related services onto one platform. Users manage pet information, report lost pets and book doctor appointments. Administrators manage platform activity, while vendors and doctors handle their own services.',
    tags: ['Users', 'Administrators', 'Vendors', 'Doctors'],
  },
]

export const credentials = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services Training and Certification',
    href: links.credly,
  },
]

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'Anugrah Narayan College, Patna',
    period: 'Jan 2024 – Dec 2026',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Patliputra University, Patna',
    period: 'Sep 2018 – Dec 2021',
  },
]
