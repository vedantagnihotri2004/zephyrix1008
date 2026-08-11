// In-memory data store for SaaS Dashboard (can sync with MongoDB if connected)
let projectsStore = [
  {
    id: 'proj-1',
    name: 'Zephyrix AI Gateway',
    environment: 'Production',
    status: 'Operational',
    region: 'us-east-1',
    version: 'v2.4.0',
    uptime: '99.98%',
    cpuUsage: 34,
    memoryUsage: 62,
    lastDeployed: '10 mins ago',
  },
  {
    id: 'proj-2',
    name: 'Auth & Identity Service',
    environment: 'Production',
    status: 'Operational',
    region: 'eu-central-1',
    version: 'v1.8.2',
    uptime: '100.00%',
    cpuUsage: 18,
    memoryUsage: 45,
    lastDeployed: '2 hours ago',
  },
  {
    id: 'proj-3',
    name: 'Realtime Data Pipeline',
    environment: 'Staging',
    status: 'Deploying',
    region: 'us-west-2',
    version: 'v3.0.0-rc1',
    uptime: '99.50%',
    cpuUsage: 78,
    memoryUsage: 81,
    lastDeployed: 'Just now',
  },
  {
    id: 'proj-4',
    name: 'Billing & Payments Engine',
    environment: 'Production',
    status: 'Operational',
    region: 'us-east-1',
    version: 'v1.4.5',
    uptime: '99.99%',
    cpuUsage: 22,
    memoryUsage: 38,
    lastDeployed: '1 day ago',
  },
  {
    id: 'proj-5',
    name: 'Analytics Indexer',
    environment: 'Development',
    status: 'Maintenance',
    region: 'ap-southeast-1',
    version: 'v0.9.1',
    uptime: '98.20%',
    cpuUsage: 12,
    memoryUsage: 29,
    lastDeployed: '3 days ago',
  },
];

let activityLogs = [
  {
    id: 'log-1',
    timestamp: '12:59:42',
    type: 'success',
    source: 'CI/CD Pipeline',
    message: 'Build #4029 deployed successfully to us-east-1 cluster',
  },
  {
    id: 'log-2',
    timestamp: '12:55:10',
    type: 'info',
    source: 'Auth Service',
    message: 'OAuth2 token rotation executed cleanly for 1,420 sessions',
  },
  {
    id: 'log-3',
    timestamp: '12:48:03',
    type: 'warning',
    source: 'Data Pipeline',
    message: 'High memory usage threshold reached on worker node worker-3b (81%)',
  },
  {
    id: 'log-4',
    timestamp: '12:30:18',
    type: 'info',
    source: 'Database Cluster',
    message: 'Automated snapshot backup created in S3 vault zephyrix-backups',
  },
  {
    id: 'log-5',
    timestamp: '12:15:00',
    type: 'success',
    source: 'Billing Engine',
    message: 'Monthly subscription batch processed: $128,450 MRR collected',
  },
];

// @desc    Get dashboard metrics & telemetry
// @route   GET /api/dashboard/metrics
export const getMetrics = async (req, res) => {
  try {
    const metrics = {
      mrr: '$128,450',
      mrrGrowth: '+14.2%',
      arr: '$1.54M',
      activeUsers: '24,890',
      activeUsersGrowth: '+8.6%',
      systemUptime: '99.96%',
      apiLatency: '42ms',
      apiRequestsPerMin: '14,250',
      totalProjects: projectsStore.length,
      activeDeployments: projectsStore.filter(p => p.status === 'Deploying').length,
    };
    res.status(200).json(metrics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get cloud projects / services
// @route   GET /api/dashboard/projects
export const getProjects = async (req, res) => {
  try {
    res.status(200).json(projectsStore);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new cloud service / project
// @route   POST /api/dashboard/projects
export const createProject = async (req, res) => {
  const { name, environment, region } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Project name is required' });
  }

  try {
    const newProj = {
      id: `proj-${Date.now()}`,
      name,
      environment: environment || 'Production',
      status: 'Operational',
      region: region || 'us-east-1',
      version: 'v1.0.0',
      uptime: '100.00%',
      cpuUsage: Math.floor(Math.random() * 30) + 10,
      memoryUsage: Math.floor(Math.random() * 40) + 20,
      lastDeployed: 'Just now',
    };

    projectsStore.unshift(newProj);

    // Add activity log
    activityLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      type: 'success',
      source: 'Service Manager',
      message: `Provisioned new cloud service "${name}" in ${newProj.region}`,
    });

    res.status(201).json(newProj);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update project status / trigger redeployment
// @route   PUT /api/dashboard/projects/:id
export const updateProject = async (req, res) => {
  const { id } = req.params;
  const { status, environment } = req.body;

  try {
    const projIndex = projectsStore.findIndex(p => p.id === id);

    if (projIndex === -1) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (status) projectsStore[projIndex].status = status;
    if (environment) projectsStore[projIndex].environment = environment;
    projectsStore[projIndex].lastDeployed = 'Just now';

    // Log action
    activityLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      type: status === 'Operational' ? 'success' : 'warning',
      source: 'Deploy Engine',
      message: `Updated "${projectsStore[projIndex].name}" status to ${status}`,
    });

    res.status(200).json(projectsStore[projIndex]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a project
// @route   DELETE /api/dashboard/projects/:id
export const deleteProject = async (req, res) => {
  const { id } = req.params;

  try {
    const proj = projectsStore.find(p => p.id === id);
    if (!proj) {
      return res.status(404).json({ message: 'Project not found' });
    }

    projectsStore = projectsStore.filter(p => p.id !== id);

    // Add log
    activityLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      type: 'warning',
      source: 'Service Manager',
      message: `Deprovisioned service "${proj.name}"`,
    });

    res.status(200).json({ message: 'Project removed successfully', id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get activity logs
// @route   GET /api/dashboard/logs
export const getActivityLogs = async (req, res) => {
  try {
    res.status(200).json(activityLogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
