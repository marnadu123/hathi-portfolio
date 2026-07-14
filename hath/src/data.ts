/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Skill, Project, EducationItem, Language } from './types';

export const SKILLS: Skill[] = [
  {
    name: 'Programming',
    iconName: 'Code',
    category: 'programming',
    tags: ['Python', 'Java', 'C++'],
  },
  {
    name: 'AI & ML',
    iconName: 'Brain',
    category: 'ai_ml',
    tags: ['TensorFlow', 'Pandas', 'Matplotlib'],
  },
  {
    name: 'Web Development',
    iconName: 'Globe',
    category: 'web',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    name: 'Database Systems',
    iconName: 'Database',
    category: 'database',
    tags: ['MySQL', 'PostgreSQL'],
  },
  {
    name: 'Developer Tools',
    iconName: 'Terminal',
    category: 'tools',
    tags: ['Git', 'VS Code'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'stock-predictor',
    title: 'Stock Trend Predictor',
    description: 'Real-time prediction model for stock market trends leveraging Pandas and Matplotlib for data visualization.',
    longDescription: 'This project utilizes historical stock market indexes to train machine learning models, forecasting price movements. It incorporates technical indicators and a high-fidelity visual interface built to display predictive confidence intervals.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJ17bk_K1si1fM0LQuMt8Tn3VgKoTT176diPqG9ppUjpz4tjIw8i-FY6a3oUIwbkYLeDbykkzRL5NELuZ3KrMH--dtUkpG9V65yJsq9B0TO73JOWq3DeMCk4VmzuXMvpkaHqAk7NwPYH17nmQhtP5oXMblLNidp8hlWobO-cTZxQWI2mi9DVNptKqTAHHwS11jlJev9PET5uaw-0auQXtLpkvYDVunDkdjOrG6XAq6Vm3O-XUZxRSMueGtrjPeh_b61icqlIgctyI7',
    tags: ['ML', 'Python', 'Pandas', 'Matplotlib'],
    category: 'ml',
    metrics: [
      { label: 'Model Accuracy', value: '94.2%' },
      { label: 'Inference Speed', value: '< 12ms' },
    ],
    highlights: [
      'Engineered with advanced linear regression and LSTM neural networks.',
      'Designed interactive visualizations with Matplotlib for clear trend analysis.',
      'Supports multiple ticker searches with automated technical indicator overlays.',
    ],
  },
  {
    id: 'movie-analysis',
    title: 'Movie Data Analysis',
    description: 'In-depth exploratory data analysis on a massive dataset of films to uncover industry trends and correlations.',
    longDescription: 'An extensive data exploration study of film records, analyzing budgets, gross revenue, user ratings, and release seasons to find high-impact indicators for commercial and critical success in the movie industry.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1viH3ei9j75Bzwusv157P7mVUoeohotMfrPriZkSgciv0g244djT8UQsB9xBnL9vqzG_1tibLRxbVaEPRS7bjt1rJbdo7hyggfrec13FvWJGzRFGvo6NSUbYtd83zi3P1NG-AlsHDnJ1-YB1YXNMXszAqhfVHvcYgFNSD6_2PEygvTlFaBeq5TkTa1GIFkEyDd9nw3ylfoQRbfdnuX1MKJRV_zZzB5co-HlF0Li0Z7H481DWPNs3bDg-VatOWkWmaK2BddQ_nzgnm',
    tags: ['Analysis', 'Python', 'Numpy', 'Seaborn'],
    category: 'analysis',
    metrics: [
      { label: 'Movies Analyzed', value: '10K+' },
      { label: 'Hypotheses Tested', value: '12' },
    ],
    highlights: [
      'Processed messy real-world CSV data with NumPy and Pandas pipelines.',
      'Discovered crucial correlation coefficients between budget and IMDb ratings.',
      'Generated elegant heatmaps and correlation matrices for corporate-level insights.',
    ],
  },
  {
    id: 'oil-shop',
    title: 'Oil Shop Management',
    description: 'A comprehensive management suite for retail operations, featuring inventory tracking and sales reporting.',
    longDescription: 'A custom, full-stack inventory management system tailored for commercial retail. It streamlines the day-to-day work, tracking stock thresholds, predicting restock timelines, and offering visual sales analytics reports.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAB8HzNjAJfVh_j6KFvUQhN3QFyHLUg9-FKnJEYqkjRKmL8qZ6FJvBMLtyVvALFFTtS9BbL1j-3fBUOXsPiYZcVWPZsgWq2rPbyfgnGPrOMDfWa1MzVLDiY2OFs8vyklyg1yucxRbj_QEfcNCorPXJaL1OANmW2ZAf8w80vT1Dk-Af1pIbODmpI7MLZ8UO8b0_Hs11dBmWK_uDTgBQe20Dy40gokuo2rEQsGE7wky8pspzD2GU-H8G5JUwjLnZE_6WRWuBKHG77IM8S',
    tags: ['Full Stack', 'Python', 'SQL', 'Tkinter'],
    category: 'fullstack',
    metrics: [
      { label: 'Efficiency Gain', value: '35%' },
      { label: 'Search Latency', value: '< 2ms' },
    ],
    highlights: [
      'Designed safe local database schemas to track transaction records with complete integrity.',
      'Created an intuitive, modern desk interface for lightning-fast item checkouts.',
      'Automated replenishment triggers based on low stock levels and average weekly sales.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'beng',
    degree: 'Bachelor of Engineering in CS (AI & ML)',
    school: 'Sethu Institute of Technology',
    period: '2021 - Present',
    description: 'Specializing in computer science with a core focus on advanced algorithms, neural network architectures, machine learning theory, and database management.',
    details: [
      'Key coursework: Machine Learning, Artificial Intelligence, Neural Networks, Advanced Data Structures, SQL Database Systems.',
      'Hands-on laboratory experience developing analytical models with Python frameworks.',
    ],
  },
];

export const LANGUAGES: Language[] = [
  {
    name: 'Tamil',
    level: 'Native',
    percentage: 100,
  },
  {
    name: 'English',
    level: 'Professional',
    percentage: 85,
  },
];
