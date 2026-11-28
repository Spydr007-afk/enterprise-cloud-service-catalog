const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Serve the landing page and its browser assets from the public folder.
app.use(express.static(path.join(__dirname, 'public')));

const services = [
  {
    serviceId: 'aws-ec2',
    serviceName: 'Amazon EC2',
    category: 'IaaS',
    pricingModel: 'Pay as you go'
  },
  {
    serviceId: 'aws-lambda',
    serviceName: 'AWS Lambda',
    category: 'PaaS',
    pricingModel: 'Pay per request and duration'
  },
  {
    serviceId: 'aws-s3',
    serviceName: 'Amazon S3',
    category: 'IaaS',
    pricingModel: 'Pay for storage and requests'
  },
  {
    serviceId: 'gcp-cloud-run',
    serviceName: 'Google Cloud Run',
    category: 'PaaS',
    pricingModel: 'Pay per use'
  }
];

app.get('/api/services', (req, res) => {
  res.json(services);
});

app.get('/api/status', (req, res) => {
  res.json({
    status: 'Operational',
    developer: 'Alby Anil',
    environment: 'Cloud PaaS'
  });
});

// Vercel imports this Express app; local development starts its own listener.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Enterprise Cloud Service Catalog is running at http://localhost:${PORT}`);
  });
}

module.exports = app;
