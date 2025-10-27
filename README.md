# Next.js Application

A modern Next.js application with comprehensive deployment support.

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm, yarn, or pnpm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

```bash
npm run build
npm start
```

## Deployment

For comprehensive deployment instructions covering multiple platforms and environments, see the **[Deployment Guide](docs/deployment.md)**.

The deployment guide includes:

- **Vercel** - Zero-configuration deployment
- **Cloudflare Pages** - Edge deployment with Workers
- **Self-Hosted Node.js** - Deploy on your own infrastructure
- **Docker** - Containerized deployment with Kubernetes support

Each section includes:
- Step-by-step deployment instructions
- Platform-specific configuration
- Environment variable setup
- Performance optimizations
- Troubleshooting tips

### Quick Deploy

#### Vercel
```bash
npm i -g vercel
vercel
```

#### Docker
```bash
docker build -t nextjs-app .
docker run -p 3000:3000 nextjs-app
```

#### Self-Hosted
```bash
npm ci --production=false
npm run build
NODE_ENV=production npm start
```

## Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## Documentation

- [Deployment Guide](docs/deployment.md) - Comprehensive deployment instructions
- [Next.js Documentation](https://nextjs.org/docs)

## License

This project is licensed under the MIT License.
