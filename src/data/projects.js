export const projects = [
  {
    id: 'fraud-alert-prioritization',
    title: 'Fraud Alert Prioritization (Production)',
    track: 'Fraud & Risk',
    category: 'Decisioning',
    status: 'Production',
    featured: true,
    summary:
      'Led development of an XGBoost-driven prioritization workflow for merchant fraud and credit-risk alert queues.',
    impact:
      'Reduced low-value analyst workload while improving bad-capture focus through risk-ranked decisioning.',
    stack: ['Python', 'XGBoost', 'AWS SageMaker', 'Snowflake', 'SQL'],
    links: {}
  },
  {
    id: 'rule-migration-modern-ml',
    title: 'Legacy-to-Cloud Fraud Migration',
    track: 'Fraud & Risk',
    category: 'MLOps',
    status: 'Production',
    featured: true,
    summary:
      'Supported migration of fraud workflows from legacy rules engines to modern cloud-based machine learning tooling.',
    impact:
      'Improved maintainability and enabled faster experimentation for fraud strategy updates.',
    stack: ['AWS', 'Model Governance', 'Risk Analytics', 'Feature Engineering'],
    links: {}
  },
  {
    id: 'face-recognition-siamese',
    title: 'Face Recognition with Siamese Neural Networks',
    track: 'Coding',
    category: 'Computer Vision',
    status: 'Research',
    featured: true,
    summary:
      'Built a one-shot learning facial verification model on 10k+ image pairs using siamese architecture and contrastive loss.',
    impact:
      'Optimized for precision and achieved strong false-positive control for identity matching.',
    stack: ['TensorFlow', 'OpenCV', 'Python', 'Deep Learning'],
    links: {
      report: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/Siamese+Neural+Networks+for+Face+Recognition.pdf',
      repository: 'https://github.com/Raafi101/FaceIDWithSiameseNetworks'
    }
  },
  {
    id: 'planetarium-arcadium',
    title: 'Planetarium Arcadium',
    track: 'Coding',
    category: 'Full Stack',
    status: 'Launched',
    featured: true,
    summary:
      'Co-built a PERN-stack planetary system visualizer using NASA Exoplanet data and an AWS-hosted deployment.',
    impact:
      'Delivered a production educational platform with searchable content and visualization for 3k+ records.',
    stack: ['PostgreSQL', 'Express', 'React', 'Node.js', 'AWS EC2'],
    media: {
      type: 'video',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/PlanetVid.mp4#t=0.1'
    },
    links: {
      liveDemo: 'https://planetariumarcadium.com/',
      repository: 'https://github.com/Raafi101/PlanetariumArcadium'
    }
  },
  {
    id: 'portfolio-optimization',
    title: 'Optimization in Portfolio Allocation',
    track: 'Coding',
    category: 'Optimization',
    status: 'Research',
    featured: true,
    summary:
      'Implemented constrained optimization for portfolio allocation with generalized gradient descent under long-only assumptions.',
    impact:
      'Translated quantitative finance theory into reproducible computation and team-deliverable analysis.',
    stack: ['Python', 'Optimization', 'Finance', 'Numerical Methods'],
    links: {
      report: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/PortfolioOptimization.pdf',
      repository: 'https://github.com/Raafi101/PortfolioOptimization'
    }
  },
  {
    id: 'pakistani-housing-analysis',
    title: 'An Analysis of Pakistani Homes',
    track: 'Coding',
    category: 'Analytics',
    status: 'Research',
    featured: false,
    summary:
      'Compared multiple regression models to predict home prices and identify the most informative features.',
    impact:
      'Established a model comparison framework and strong exploratory pipeline for structured tabular data.',
    stack: ['Pandas', 'Scikit-Learn', 'Regression', 'EDA'],
    links: {
      report: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/An_Analysis_of_Pakistani_Homes.pdf',
      repository: 'https://github.com/Raafi101/An_Analysis_of_Pakistani_Homes'
    }
  },
  {
    id: 'car-classification',
    title: 'Automobile Body-Style Classification',
    track: 'Coding',
    category: 'Computer Vision',
    status: 'Research',
    featured: false,
    summary:
      'Benchmarked classical ML, CNNs, and transfer learning (ResNet50) for automobile body-style image classification.',
    impact:
      'Reached top performance with transfer learning and improved model robustness through data preprocessing strategy.',
    stack: ['ResNet50', 'TensorFlow', 'Computer Vision', 'Classification'],
    links: {
      report: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/DeepLearningMethodsForAutomobiles.pdf',
      repository: 'https://github.com/Raafi101/DeepLearningMethodsforClassifyingAutomobiles'
    }
  },
  {
    id: 'bayesian-linear-regression',
    title: 'Ford Price Prediction (Bayesian Regression)',
    track: 'Coding',
    category: 'Bayesian Modeling',
    status: 'Research',
    featured: false,
    summary:
      'Built Bayesian linear regression workflow using sampling techniques and uncertainty intervals for automotive price prediction.',
    impact:
      'Improved understanding of posterior-based inference and uncertainty-aware forecasting.',
    stack: ['Python', 'Bayesian Statistics', 'MCMC', 'Jupyter'],
    links: {
      repository: 'https://github.com/Raafi101/FordPricePredictionBayesianLinReg/blob/main/FordPricePrediction.ipynb'
    }
  },
  {
    id: 'digit-classifier',
    title: 'MNIST Digit Classifier',
    track: 'Coding',
    category: 'Deep Learning',
    status: 'Completed',
    featured: false,
    summary:
      'Trained a TensorFlow classifier for handwritten digit recognition and wrapped it with a simple Tkinter GUI.',
    impact:
      'Demonstrated end-to-end model packaging from data prep through user interaction.',
    stack: ['TensorFlow', 'Tkinter', 'Python', 'MNIST'],
    media: {
      type: 'video',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/DigitVid.mp4#t=0.1'
    },
    links: {
      repository: 'https://github.com/Raafi101/DigitClassifier'
    }
  },
  {
    id: 'hal9001',
    title: 'HAL9001 Assistant',
    track: 'Coding',
    category: 'NLP',
    status: 'Completed',
    featured: false,
    summary:
      'Developed a bag-of-words NLP assistant with utility integrations (Spotify, weather, search, and conversational intents).',
    impact:
      'Built practical intent-classification workflows and multi-API orchestration in a single assistant interface.',
    stack: ['TensorFlow', 'NLTK', 'Python', 'APIs'],
    links: {
      repository: 'https://github.com/Raafi101/HAL9001'
    }
  },
  {
    id: 'hal9000',
    title: 'HAL9000 (Early Project)',
    track: 'Coding',
    category: 'Foundations',
    status: 'Completed',
    featured: false,
    summary:
      'An early text-based Python build focused on coding fundamentals and control-flow practice.',
    impact:
      'Served as a baseline project for iterative growth into larger ML and data systems.',
    stack: ['Python'],
    media: {
      type: 'video',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/HALVid.mp4#t=0.1'
    },
    links: {
      repository: 'https://github.com/Raafi101/HAL9000'
    }
  },
  {
    id: 'stock-price-predictor',
    title: 'Stock Price Predictor',
    track: 'Coding',
    category: 'Time Series',
    status: 'Learning',
    featured: false,
    summary:
      'Created an introductory TensorFlow forecasting project to learn neural network workflows on market time-series.',
    impact:
      'Built strong fundamentals in data preparation, training cycles, and model evaluation limitations.',
    stack: ['TensorFlow', 'Python', 'Time Series'],
    media: {
      type: 'video',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/StockVid.mp4#t=0.1'
    },
    links: {
      repository: 'https://github.com/Raafi101/StockPricePredictor'
    }
  },
  {
    id: 'shortest-path-finder',
    title: 'Shortest Path Finder',
    track: 'Coding',
    category: 'Algorithms',
    status: 'Completed',
    featured: false,
    summary:
      'Built a C++ pathfinding app using Dijkstraâ€™s algorithm with a lightweight visualization interface.',
    impact:
      'Applied graph algorithm fundamentals in an interactive implementation.',
    stack: ['C++', 'Algorithms', 'Dijkstra'],
    media: {
      type: 'video',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/PathFindingVid.mp4#t=0.1'
    },
    links: {
      repository: 'https://github.com/Raafi101/ShortestPathFinder'
    }
  },
  {
    id: 'minesweeper',
    title: 'Minesweeper Remake',
    track: 'Coding',
    category: 'Game Development',
    status: 'Completed',
    featured: false,
    summary:
      'Created a graphical Minesweeper remake in Python with game logic and custom interactions.',
    impact:
      'Strengthened implementation of matrix and board logic with event-driven UI patterns.',
    stack: ['Python', 'Pygame', 'NumPy'],
    media: {
      type: 'video',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/MineVid.mp4#t=0.1'
    },
    links: {
      repository: 'https://github.com/Raafi101/Minesweeper'
    }
  },
  {
    id: 'snake',
    title: 'Snake Remake',
    track: 'Coding',
    category: 'Game Development',
    status: 'Completed',
    featured: false,
    summary:
      'Recreated Snake with custom controls and visuals using Python game-development libraries.',
    impact:
      'Improved practical skills with input handling, collision logic, and frame-driven rendering.',
    stack: ['Python', 'Pygame'],
    media: {
      type: 'video',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/SnakeVid.mp4#t=0.1'
    },
    links: {
      repository: 'https://github.com/Raafi101/Snake'
    }
  },
  {
    id: 'pong',
    title: 'Pong Remake',
    track: 'Coding',
    category: 'Game Development',
    status: 'Completed',
    featured: false,
    summary:
      'Built a multiplayer Pong adaptation with simple physics and keyboard controls.',
    impact:
      'Applied kinematics and animation timing in a two-player interactive setting.',
    stack: ['Python', 'Tkinter'],
    media: {
      type: 'video',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/PongVid2.mp4#t=0.1'
    },
    links: {
      repository: 'https://github.com/Raafi101/Pong'
    }
  },
  {
    id: 'gear-system',
    title: '3 Gear System',
    track: 'CAD',
    category: 'Mechanical CAD',
    status: 'Completed',
    featured: false,
    summary:
      'Modeled a 3-gear spur system with accurate meshing, ratio consistency, and smooth rotational behavior.',
    impact:
      'Built intuition for gear-ratio mechanics and dynamic CAD animation.',
    stack: ['Fusion 360'],
    media: {
      type: 'video',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/GearsVid.mp4#t=0.1'
    },
    links: {}
  },
  {
    id: 'truss-bridge',
    title: 'Truss Bridge Simulation',
    track: 'CAD',
    category: 'Structural CAD',
    status: 'Completed',
    featured: false,
    summary:
      'Designed a truss bridge model and simulated load behavior using introductory structural assumptions.',
    impact:
      'Connected engineering mechanics coursework to practical CAD simulation workflows.',
    stack: ['Fusion 360', 'Simulation'],
    media: {
      type: 'video',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/TrussVid.mp4#t=0.1'
    },
    links: {}
  },
  {
    id: 'bmw-badge',
    title: 'BMW Badge Model',
    track: 'CAD',
    category: 'Surface Modeling',
    status: 'Completed',
    featured: false,
    summary:
      'Modeled a detailed BMW badge as a precision practice project in design replication.',
    impact:
      'Improved CAD detailing and surface-control consistency.',
    stack: ['AutoCAD', 'Fusion 360'],
    media: {
      type: 'video',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/BMWVid.mp4#t=0.1'
    },
    links: {}
  },
  {
    id: 'gasket',
    title: 'Gasket Design',
    track: 'CAD',
    category: 'Mechanical CAD',
    status: 'Completed',
    featured: false,
    summary:
      'Designed a gasket component with geometry constraints aligned to pipe-system usage.',
    impact:
      'Strengthened applied tolerance and part-spec thinking in CAD workflows.',
    stack: ['AutoCAD'],
    media: {
      type: 'image',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/Gasket.png'
    },
    links: {}
  },
  {
    id: 'torque-disk',
    title: 'Torque Disk',
    track: 'CAD',
    category: 'Mechanical CAD',
    status: 'Completed',
    featured: false,
    summary:
      'Built a torque disk model as part of class-driven mechanical component design exercises.',
    impact:
      'Expanded part-modeling consistency and constraint-driven drafting habits.',
    stack: ['AutoCAD'],
    media: {
      type: 'image',
      src: 'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/Torque_disk.png'
    },
    links: {}
  },
  {
    id: 'sacc-flyers',
    title: 'South Asian Culture Club Flyers',
    track: 'Design',
    category: 'Visual Design',
    status: 'Completed',
    featured: false,
    summary:
      'Produced event-flyer campaigns for student organization programming and campus outreach.',
    impact:
      'Developed audience-focused creative direction and fast-turn graphic communication.',
    stack: ['Photoshop'],
    media: {
      type: 'gallery',
      images: [
        'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/OpenHouse.png',
        'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/OpenMicNightSACCfinal.png',
        'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/SACCpicnic.png',
        'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/ChaiTime.png',
        'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/DanceWorkshop.png',
        'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/GameNightSACCDraft2.png',
        'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/SACCChaiTimeXOpenMic.png',
        'https://portfoliostorage.s3.us-east-2.amazonaws.com/Images/SACCElectionsSpring2021Flyer.png'
      ]
    },
    links: {}
  },
  {
    id: 'next-projects',
    title: 'Current R&D Queue',
    track: 'Coding',
    category: 'In Progress',
    status: 'Planning',
    featured: false,
    summary:
      'Exploring new project directions including smart-glasses AR workflows and real-estate profitability analytics.',
    impact:
      'Keeps the portfolio active with forward-looking ideas aligned to applied machine learning and decision support.',
    stack: ['AR', 'Computer Vision', 'Analytics'],
    links: {}
  }
];

