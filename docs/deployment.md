# Deployment Guide

This guide provides comprehensive instructions for deploying this Next.js application across multiple platforms and environments.

## Table of Contents

- [Pre-Deployment Checklist](#pre-deployment-checklist)
- [Environment Variables](#environment-variables)
- [Deployment Platforms](#deployment-platforms)
  - [Vercel](#vercel)
  - [Cloudflare Pages](#cloudflare-pages)
  - [Self-Hosted Node.js](#self-hosted-nodejs)
  - [Docker](#docker)
- [Performance Optimizations](#performance-optimizations)
- [API Configuration](#api-configuration)
- [Testing Before Deployment](#testing-before-deployment)
- [Troubleshooting](#troubleshooting)

## Pre-Deployment Checklist

Before deploying to any platform, ensure you:

1. **Run all tests**: `npm test` or `npm run test:ci`
2. **Build locally**: `npm run build` to verify the build succeeds
3. **Check for type errors**: `npm run type-check` (if configured)
4. **Lint your code**: `npm run lint`
5. **Review environment variables**: Ensure all required variables are set
6. **Test production build locally**: `npm run build && npm start`

## Environment Variables

### Required Environment Variables

Create a `.env.local` file for local development (never commit this file):

```env
# Application
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://yourdomain.com

# Database (if applicable)
DATABASE_URL=postgresql://user:password@host:port/database

# API Keys (examples)
API_SECRET_KEY=your-secret-key
NEXT_PUBLIC_API_URL=https://api.yourdomain.com

# Authentication (if using)
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-nextauth-secret

# Optional: Analytics
NEXT_PUBLIC_GA_ID=UA-XXXXX-X
```

### Platform-Specific Variables

- **Vercel**: Set in Project Settings → Environment Variables
- **Cloudflare Pages**: Set in Pages Settings → Environment Variables
- **Node.js/Docker**: Use `.env.production` or environment-specific configuration

## Deployment Platforms

### Vercel

Vercel offers zero-configuration deployment for Next.js applications.

#### Prerequisites

- Vercel account ([vercel.com](https://vercel.com))
- Git repository (GitHub, GitLab, or Bitbucket)

#### Deployment Steps

1. **Install Vercel CLI** (optional):
   ```bash
   npm i -g vercel
   ```

2. **Deploy via Git Integration** (Recommended):
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your Git repository
   - Vercel auto-detects Next.js and configures build settings
   - Configure environment variables in the dashboard
   - Deploy

3. **Deploy via CLI**:
   ```bash
   vercel
   # Follow prompts for first-time setup
   
   # For production deployment
   vercel --prod
   ```

#### Build Configuration

Vercel automatically detects Next.js projects with these defaults:

```yaml
# No configuration needed - zero-config deployment
# Vercel automatically uses:
Build Command: npm run build (or next build)
Output Directory: .next
Install Command: npm install
Development Command: npm run dev
Node.js Version: 18.x (configurable)
```

#### Custom Configuration (Optional)

Create `vercel.json` for advanced settings:

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["iad1"],
  "env": {
    "CUSTOM_ENV_VAR": "@custom-env-var-secret"
  },
  "functions": {
    "api/**/*.ts": {
      "maxDuration": 10
    }
  }
}
```

#### Vercel-Specific Features

- **Automatic HTTPS**: SSL certificates are provisioned automatically
- **Edge Network**: Global CDN with automatic caching
- **Preview Deployments**: Every git branch gets a unique preview URL
- **Serverless Functions**: API routes run as serverless functions with 10s default timeout (Hobby), 60s (Pro)

### Cloudflare Pages

Cloudflare Pages supports Next.js with additional configuration for advanced features.

#### Prerequisites

- Cloudflare account with Pages enabled
- Git repository

#### Deployment Steps

##### Option 1: Standard Next.js (Static Export)

For static sites or apps without server-side features:

1. **Update `next.config.js`**:
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'export',
     images: {
       unoptimized: true, // Cloudflare Pages doesn't support Next.js Image Optimization
     },
   }
   
   module.exports = nextConfig
   ```

2. **Build Configuration** in Cloudflare Pages:
   ```
   Build command: npm run build
   Build output directory: out
   Root directory: /
   ```

##### Option 2: Full Next.js (with @cloudflare/next-on-pages)

For apps using server-side rendering and API routes:

1. **Install Dependencies**:
   ```bash
   npm install --save-dev @cloudflare/next-on-pages
   ```

2. **Update `package.json`**:
   ```json
   {
     "scripts": {
       "pages:build": "npx @cloudflare/next-on-pages",
       "pages:deploy": "npm run pages:build && wrangler pages deploy",
       "pages:dev": "npx @cloudflare/next-on-pages --watch"
     }
   }
   ```

3. **Create `wrangler.toml`** (optional for local testing):
   ```toml
   name = "your-app-name"
   compatibility_date = "2024-01-01"
   pages_build_output_dir = ".vercel/output/static"
   ```

4. **Build Configuration** in Cloudflare Pages:
   ```
   Build command: npm run pages:build
   Build output directory: .vercel/output/static
   Root directory: /
   Node.js version: 18
   ```

5. **Environment Variables**:
   - Set in Cloudflare Pages dashboard under Settings → Environment Variables
   - Prefix public variables with `NEXT_PUBLIC_`

#### Cloudflare-Specific Considerations

- **Image Optimization**: Use Cloudflare Images or set `images.unoptimized = true`
- **Edge Runtime**: API routes can use Cloudflare's edge runtime
- **KV/D1/R2**: Can integrate with Cloudflare's storage solutions
- **Function Timeout**: Max execution time is limited (check current plan limits)

#### Deploy via Git Integration

1. Connect your repository in Cloudflare Pages dashboard
2. Configure build settings as shown above
3. Deploy automatically on git push

### Self-Hosted Node.js

Deploy on your own infrastructure using Node.js.

#### Prerequisites

- Node.js 18.x or later
- Process manager (PM2, systemd, or similar)
- Reverse proxy (nginx, Apache, or Caddy)

#### Deployment Steps

1. **Build the Application**:
   ```bash
   # On your server or in CI/CD
   npm ci --production=false
   npm run build
   ```

2. **Start in Production Mode**:
   ```bash
   NODE_ENV=production npm start
   ```

#### Using PM2 (Recommended)

PM2 provides process management, monitoring, and auto-restart capabilities.

1. **Install PM2**:
   ```bash
   npm install -g pm2
   ```

2. **Create `ecosystem.config.js`**:
   ```javascript
   module.exports = {
     apps: [{
       name: 'nextjs-app',
       script: 'node_modules/next/dist/bin/next',
       args: 'start',
       instances: 'max',
       exec_mode: 'cluster',
       env: {
         NODE_ENV: 'production',
         PORT: 3000
       },
       env_production: {
         NODE_ENV: 'production',
         PORT: 3000
       },
       error_file: './logs/err.log',
       out_file: './logs/out.log',
       log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
       merge_logs: true
     }]
   }
   ```

3. **Start with PM2**:
   ```bash
   # Create logs directory
   mkdir -p logs
   
   # Start the application
   pm2 start ecosystem.config.js --env production
   
   # Save PM2 process list
   pm2 save
   
   # Setup PM2 to start on system boot
   pm2 startup
   ```

4. **PM2 Management Commands**:
   ```bash
   # View logs
   pm2 logs nextjs-app
   
   # Monitor
   pm2 monit
   
   # Restart
   pm2 restart nextjs-app
   
   # Stop
   pm2 stop nextjs-app
   
   # Delete from PM2
   pm2 delete nextjs-app
   ```

#### Using systemd

1. **Create systemd service file** `/etc/systemd/system/nextjs-app.service`:
   ```ini
   [Unit]
   Description=Next.js Application
   After=network.target
   
   [Service]
   Type=simple
   User=www-data
   WorkingDirectory=/var/www/nextjs-app
   Environment=NODE_ENV=production
   Environment=PORT=3000
   ExecStart=/usr/bin/npm start
   Restart=on-failure
   RestartSec=10
   StandardOutput=syslog
   StandardError=syslog
   SyslogIdentifier=nextjs-app
   
   [Install]
   WantedBy=multi-user.target
   ```

2. **Enable and start the service**:
   ```bash
   sudo systemctl daemon-reload
   sudo systemctl enable nextjs-app
   sudo systemctl start nextjs-app
   
   # Check status
   sudo systemctl status nextjs-app
   
   # View logs
   sudo journalctl -u nextjs-app -f
   ```

#### Reverse Proxy Configuration

##### nginx

```nginx
upstream nextjs {
    server 127.0.0.1:3000;
    keepalive 64;
}

server {
    listen 80;
    listen [::]:80;
    server_name yourdomain.com;
    
    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name yourdomain.com;
    
    # SSL configuration
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    
    # Logging
    access_log /var/log/nginx/nextjs-access.log;
    error_log /var/log/nginx/nextjs-error.log;
    
    # Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
    gzip_proxied any;
    gzip_vary on;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    
    location / {
        proxy_pass http://nextjs;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
    
    # Cache static assets
    location /_next/static {
        proxy_pass http://nextjs;
        proxy_cache_valid 200 365d;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
    
    location /static {
        proxy_pass http://nextjs;
        proxy_cache_valid 200 365d;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
```

##### Caddy

```caddy
yourdomain.com {
    reverse_proxy localhost:3000
    
    encode gzip zstd
    
    header {
        X-Frame-Options "SAMEORIGIN"
        X-Content-Type-Options "nosniff"
        X-XSS-Protection "1; mode=block"
    }
    
    @static {
        path /_next/static/* /static/*
    }
    
    header @static Cache-Control "public, max-age=31536000, immutable"
}
```

### Docker

Containerize your Next.js application for consistent deployments across environments.

#### Production-Ready Dockerfile

Create a `Dockerfile` in your project root:

```dockerfile
# Multi-stage build for optimal image size
FROM node:18-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm ci --only=production && npm cache clean --force

# Rebuild the source code only when needed
FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Set environment variables for build
ENV NEXT_TELEMETRY_DISABLED 1
ENV NODE_ENV production

# Build the application
RUN npm run build

# Production image, copy all the files and run next
FROM node:18-alpine AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy necessary files
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Set correct permissions
RUN chown -R nextjs:nodejs /app

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

#### Docker Build Configuration

For the above Dockerfile to work, update `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Other configurations...
}

module.exports = nextConfig
```

#### Docker Commands

```bash
# Build the image
docker build -t nextjs-app:latest .

# Run the container
docker run -p 3000:3000 nextjs-app:latest

# Run with environment variables
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  -e DATABASE_URL=your-database-url \
  nextjs-app:latest

# Run with env file
docker run -p 3000:3000 --env-file .env.production nextjs-app:latest
```

#### docker-compose.example.yml

Create `docker-compose.example.yml` for easy local testing:

```yaml
version: '3.8'

services:
  nextjs:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_APP_URL=http://localhost:3000
      # Add other environment variables here
    env_file:
      - .env.production
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "wget", "--quiet", "--tries=1", "--spider", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

  # Optional: Add database service
  # postgres:
  #   image: postgres:15-alpine
  #   environment:
  #     - POSTGRES_USER=myuser
  #     - POSTGRES_PASSWORD=mypassword
  #     - POSTGRES_DB=mydb
  #   ports:
  #     - "5432:5432"
  #   volumes:
  #     - postgres_data:/var/lib/postgresql/data
  #   restart: unless-stopped

  # Optional: Add Redis for caching
  # redis:
  #   image: redis:7-alpine
  #   ports:
  #     - "6379:6379"
  #   restart: unless-stopped

volumes:
  postgres_data:
```

#### Using docker-compose

```bash
# Copy the example file
cp docker-compose.example.yml docker-compose.yml

# Edit docker-compose.yml with your environment variables
nano docker-compose.yml

# Build and start services
docker-compose up -d

# View logs
docker-compose logs -f nextjs

# Stop services
docker-compose down

# Rebuild and restart
docker-compose up -d --build
```

#### Docker Best Practices

1. **Use multi-stage builds** to minimize image size
2. **Run as non-root user** for security
3. **Use .dockerignore** to exclude unnecessary files:

```dockerignore
# .dockerignore
.git
.gitignore
.next
node_modules
npm-debug.log
.env*.local
.vscode
.idea
README.md
.DS_Store
*.md
!docs/deployment.md
coverage
.nyc_output
dist
*.log
```

4. **Health checks** for container orchestration
5. **Layer caching** by copying package files before source code

#### Container Orchestration

##### Docker Swarm

```bash
# Initialize swarm
docker swarm init

# Deploy stack
docker stack deploy -c docker-compose.yml nextjs-stack

# List services
docker service ls

# Scale service
docker service scale nextjs-stack_nextjs=3
```

##### Kubernetes

Example `k8s-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nextjs-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nextjs-app
  template:
    metadata:
      labels:
        app: nextjs-app
    spec:
      containers:
      - name: nextjs
        image: your-registry/nextjs-app:latest
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        envFrom:
        - secretRef:
            name: nextjs-secrets
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /api/health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /api/health
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: nextjs-service
spec:
  selector:
    app: nextjs-app
  ports:
  - port: 80
    targetPort: 3000
  type: LoadBalancer
```

## Performance Optimizations

### Next.js Image Configuration

Configure image optimization in `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    // For external images
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
        port: '',
        pathname: '/images/**',
      },
    ],
  },
}

module.exports = nextConfig
```

### Caching Strategy

#### Static Assets

Next.js automatically handles caching for `/_next/static/` with immutable cache headers.

#### API Routes

Implement caching in API routes:

```javascript
// pages/api/data.js
export default async function handler(req, res) {
  // Set cache headers
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300')
  
  const data = await fetchData()
  res.status(200).json(data)
}
```

#### Incremental Static Regeneration (ISR)

```javascript
// pages/posts/[id].js
export async function getStaticProps({ params }) {
  const post = await getPost(params.id)
  
  return {
    props: { post },
    revalidate: 60, // Revalidate every 60 seconds
  }
}
```

### Bundle Optimization

1. **Enable SWC minification** (default in Next.js 13+):
   ```javascript
   // next.config.js
   module.exports = {
     swcMinify: true,
   }
   ```

2. **Analyze bundle size**:
   ```bash
   npm install @next/bundle-analyzer
   ```
   
   ```javascript
   // next.config.js
   const withBundleAnalyzer = require('@next/bundle-analyzer')({
     enabled: process.env.ANALYZE === 'true',
   })
   
   module.exports = withBundleAnalyzer({
     // Your config
   })
   ```
   
   ```bash
   ANALYZE=true npm run build
   ```

3. **Dynamic imports** for code splitting:
   ```javascript
   import dynamic from 'next/dynamic'
   
   const HeavyComponent = dynamic(() => import('../components/HeavyComponent'), {
     loading: () => <p>Loading...</p>,
   })
   ```

### Compression

Enable compression in your configuration:

```javascript
// next.config.js
module.exports = {
  compress: true, // Enable gzip compression (default: true)
}
```

## API Configuration

### Timeouts

#### Vercel
- **Hobby**: 10 seconds max
- **Pro**: 60 seconds max (300s for Enterprise)
- Configure in `vercel.json`:
  ```json
  {
    "functions": {
      "api/**/*.ts": {
        "maxDuration": 10
      }
    }
  }
  ```

#### Cloudflare Pages
- Check plan limits (typically 15-30 seconds for Workers)
- No direct configuration in code; enforced by platform

#### Self-Hosted/Docker
- Configure in reverse proxy (nginx example):
  ```nginx
  proxy_connect_timeout 60s;
  proxy_send_timeout 60s;
  proxy_read_timeout 60s;
  ```

### Rate Limiting

Implement rate limiting middleware for API routes:

```javascript
// lib/rate-limit.js
import { LRUCache } from 'lru-cache'

const rateLimit = (options) => {
  const tokenCache = new LRUCache({
    max: options.uniqueTokenPerInterval || 500,
    ttl: options.interval || 60000,
  })

  return {
    check: (limit, token) =>
      new Promise((resolve, reject) => {
        const tokenCount = tokenCache.get(token) || [0]
        if (tokenCount[0] === 0) {
          tokenCache.set(token, tokenCount)
        }
        tokenCount[0] += 1

        const currentUsage = tokenCount[0]
        const isRateLimited = currentUsage >= limit
        
        return isRateLimited ? reject() : resolve()
      }),
  }
}

export default rateLimit
```

Usage in API routes:

```javascript
// pages/api/protected-route.js
import rateLimit from '../../lib/rate-limit'

const limiter = rateLimit({
  interval: 60 * 1000, // 60 seconds
  uniqueTokenPerInterval: 500, // Max 500 users per second
})

export default async function handler(req, res) {
  try {
    await limiter.check(10, req.headers['x-forwarded-for'] || 'anonymous')
    
    // Your API logic here
    res.status(200).json({ success: true })
  } catch {
    res.status(429).json({ error: 'Rate limit exceeded' })
  }
}
```

For production, consider using:
- **Upstash Rate Limit** (edge-compatible)
- **Redis** with sliding window algorithm
- **CloudFlare Rate Limiting** (when deploying to Cloudflare)
- **API Gateway** rate limiting (AWS, Azure, GCP)

### Future Enhancements Configuration

Set up environment variables for features you plan to add:

```env
# Feature Flags
ENABLE_ANALYTICS=true
ENABLE_AUTH=true
ENABLE_PAYMENTS=false

# Third-party Services
STRIPE_SECRET_KEY=
STRIPE_PUBLISHABLE_KEY=
SENDGRID_API_KEY=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
REDIS_URL=

# Search
ALGOLIA_APP_ID=
ALGOLIA_API_KEY=

# Monitoring
SENTRY_DSN=
SENTRY_AUTH_TOKEN=
```

## Testing Before Deployment

### Running Tests

```bash
# Unit tests
npm test

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e

# All tests with coverage
npm run test:ci
```

### Build Verification

```bash
# Clean build
rm -rf .next
npm run build

# Check for build errors
echo $? # Should return 0 for success

# Test production build locally
npm run build && npm start
```

### Performance Testing

```bash
# Lighthouse CI
npm install -g @lhci/cli
lhci autorun

# Or use Lighthouse in Chrome DevTools
```

### Load Testing

```bash
# Using Apache Bench
ab -n 1000 -c 100 http://localhost:3000/

# Using wrk
wrk -t12 -c400 -d30s http://localhost:3000/

# Using k6
k6 run load-test.js
```

Example `load-test.js` for k6:

```javascript
import http from 'k6/http'
import { check, sleep } from 'k6'

export const options = {
  vus: 100,
  duration: '30s',
}

export default function () {
  const res = http.get('http://localhost:3000')
  check(res, { 'status is 200': (r) => r.status === 200 })
  sleep(1)
}
```

## Troubleshooting

### Common Issues

#### Build Failures

**Problem**: Module not found errors during build

**Solution**:
```bash
# Clear caches and reinstall
rm -rf node_modules .next package-lock.json
npm install
npm run build
```

#### Memory Issues

**Problem**: JavaScript heap out of memory

**Solution**:
```bash
# Increase Node.js memory limit
NODE_OPTIONS="--max-old-space-size=4096" npm run build

# Or in package.json
{
  "scripts": {
    "build": "NODE_OPTIONS='--max-old-space-size=4096' next build"
  }
}
```

#### Port Already in Use

**Problem**: Error: listen EADDRINUSE: address already in use :::3000

**Solution**:
```bash
# Find and kill the process
lsof -ti:3000 | xargs kill

# Or use a different port
PORT=3001 npm start
```

#### Environment Variables Not Loading

**Problem**: Environment variables are undefined

**Solution**:
1. Ensure variables are prefixed with `NEXT_PUBLIC_` for client-side access
2. Restart development server after adding new variables
3. Check `.env.local` is not in `.gitignore` for deployment
4. Verify platform-specific environment variable settings

#### Static Export Issues

**Problem**: API routes or dynamic rendering not working with static export

**Solution**:
- API routes require a Node.js server (cannot be exported)
- Use `getStaticProps` instead of `getServerSideProps` for static export
- Consider using external API endpoints instead of Next.js API routes

### Debugging Production Issues

#### Enable Debug Logging

```bash
# Next.js debug mode
DEBUG=* npm start

# Specific namespace
DEBUG=next:* npm start
```

#### Source Maps

Enable source maps for better error tracking in `next.config.js`:

```javascript
module.exports = {
  productionBrowserSourceMaps: true,
}
```

**Note**: This increases bundle size; use only when debugging.

### Monitoring and Logging

#### Sentry Integration

```bash
npm install @sentry/nextjs
```

```javascript
// sentry.client.config.js
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
  environment: process.env.NODE_ENV,
})
```

#### Custom Logging

```javascript
// lib/logger.js
const logger = {
  info: (message, meta) => {
    console.log(JSON.stringify({ level: 'info', message, ...meta, timestamp: new Date() }))
  },
  error: (message, error, meta) => {
    console.error(JSON.stringify({ level: 'error', message, error: error.message, stack: error.stack, ...meta, timestamp: new Date() }))
  },
}

export default logger
```

### Health Check Endpoint

Create a health check API route:

```javascript
// pages/api/health.js
export default function handler(req, res) {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
  })
}
```

## Additional Resources

- [Next.js Deployment Documentation](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [nginx Configuration Guide](https://nginx.org/en/docs/)

## Support

For deployment issues:
1. Check the troubleshooting section above
2. Review platform-specific documentation
3. Check application logs
4. Verify environment variable configuration
5. Test locally with production build

---

**Last Updated**: October 2024
