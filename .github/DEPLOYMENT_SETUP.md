# GitHub Actions Deployment Setup

This document explains how to set up the CI/CD pipeline for automatic deployment of ihub API to production.

## Overview

The deployment workflow automatically triggers when code is pushed to the `release` branch. It performs the following steps:

1. ✅ Connects to the server via Tailscale (secure VPN)
2. 🔄 Pulls latest code from the `release` branch
3. 📦 Updates dependencies using UV
4. 🗄️ Runs database migrations automatically
5. 🔄 Restarts the PM2 application
6. ✅ Verifies deployment success

## Required GitHub Secrets

Navigate to your GitHub repository → Settings → Secrets and variables → Actions, then add these secrets:

### Tailscale Configuration
```
TS_OAUTH_CLIENT_ID      # Tailscale OAuth client ID
TS_OAUTH_SECRET         # Tailscale OAuth secret
```

### Server Access
```
SERVER_HOST             # Server hostname or IP (accessible via Tailscale)
SERVER_USER             # SSH username (e.g., ubuntu, deploy)
SERVER_PASSWORD         # SSH password
```

### Git Authentication
```
GITHUB_TOKEN            # GitHub personal access token with repo access
```

### Project Configuration (Optional)
```
PROJECT_PATH            # Server path to project (default: /data/ihub/api)
```

## Tailscale Setup

1. **Create Tailscale OAuth Application:**
   - Go to [Tailscale Admin Console](https://login.tailscale.com/admin/settings/oauth)
   - Create a new OAuth application
   - Set scopes to include device access
   - Note down the Client ID and Secret

2. **Configure Tailscale on Server:**
   ```bash
   # Install Tailscale on your server
   curl -fsSL https://tailscale.com/install.sh | sh
   
   # Connect to Tailscale network
   sudo tailscale up
   ```

3. **Tag Configuration:**
   - The workflow uses `tag:ci` for GitHub Actions access
   - Configure ACLs in Tailscale to allow CI access

## Server Prerequisites

Ensure your production server has the following installed:

### 1. Node.js & PM2
```bash
# Install Node.js via NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install 22.6.0
nvm use 22.6.0

# Install PM2 globally
npm install -g pm2

# Save PM2 process list
pm2 save
pm2 startup
```

### 2. UV Package Manager
```bash
# Install UV
curl -LsSf https://astral.sh/uv/install.sh | sh
source ~/.bashrc
```

### 3. PostgreSQL Client (for migrations)
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql-client

# CentOS/RHEL
sudo yum install postgresql
```

### 4. Git Configuration
```bash
# Configure Git (if needed)
git config --global user.name "Deploy Bot"
git config --global user.email "deploy@ihub.asia"
```

## Project Directory Structure

Ensure your server has the project directory set up:

```bash
# Default path: /data/ihub/api
# Or customize with PROJECT_PATH secret

# Create directory
sudo mkdir -p /data/ihub/api
sudo chown $USER:$USER /data/ihub/api

# Clone repository
cd /data/ihub
git clone https://github.com/yourusername/ihub-frontend.git api
cd api
```

## Environment Configuration

### 1. Production Config
Ensure `config-product.yaml` is properly configured on the server with:
- Correct PostgreSQL connection details
- Production API keys and secrets
- Proper logging configuration

### 2. Environment Variables
The workflow sets `ihub_mode=product` automatically.

## Deployment Process

### Automatic Deployment
1. Push code to `release` branch
2. GitHub Actions automatically triggers
3. Deployment runs with full logging
4. PM2 application restarts with new code

### Manual Deployment
You can also trigger deployment manually:
1. Go to GitHub → Actions → "Deploy ihub API to Production"
2. Click "Run workflow"
3. Select the `release` branch
4. Click "Run workflow"

## Monitoring & Verification

### GitHub Actions Logs
- Check workflow execution in GitHub Actions tab
- Review detailed logs for each step
- Monitor deployment success/failure notifications

### Server Monitoring
```bash
# Check PM2 status
pm2 list
pm2 info ihub-frontend
pm2 logs ihub-frontend

# Check application health
curl http://localhost:8000/api/status

# Check database migrations
cd /data/ihub/api
./migrate.sh product current
```

## Troubleshooting

### Common Issues

1. **Tailscale Connection Failed**
   - Verify OAuth credentials
   - Check Tailscale ACLs
   - Ensure server is connected to Tailscale

2. **SSH Connection Failed**
   - Verify server hostname/IP
   - Check SSH credentials
   - Ensure server is accessible via Tailscale

3. **Migration Failed**
   - Check PostgreSQL connectivity
   - Verify database credentials in config-product.yaml
   - Review migration logs

4. **PM2 Restart Failed**
   - Check PM2 installation
   - Verify ecosystem.config.js
   - Check application logs

### Debugging Commands

```bash
# On the server, check deployment manually:
cd /data/ihub/api

# Test database connection
./migrate.sh product current

# Test UV sync
uv sync

# Test PM2
pm2 restart ihub-frontend
pm2 logs ihub-frontend --lines 50
```

## Security Best Practices

1. **Use Strong Passwords**: For SSH and database access
2. **Tailscale ACLs**: Restrict CI access to specific resources
3. **GitHub Token**: Use minimal required permissions
4. **Regular Updates**: Keep server packages updated
5. **Monitoring**: Set up alerts for deployment failures

## Backup Strategy

Before each deployment, consider:
1. Database backup (automated)
2. Application state backup
3. Configuration backup

The migration system includes automatic rollback capabilities if needed.

## Support

For deployment issues:
1. Check GitHub Actions logs
2. Review server logs via PM2
3. Verify Tailscale connectivity
4. Test manual migration steps 