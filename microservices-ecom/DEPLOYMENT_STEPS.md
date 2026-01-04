# Step-by-Step Deployment Guide

## Prerequisites

1. **Azure Account** with active subscription
2. **Azure CLI** installed and configured
3. **Docker** installed
4. **kubectl** installed
5. **Node.js 18+** installed (for local development)

## Step 1: Set Up Azure Resources

### 1.1 Create Resource Group
```bash
az group create --name ecommerce-rg --location eastus
```

### 1.2 Create Azure Container Registry (ACR)
```bash
az acr create --resource-group ecommerce-rg --name <your-registry-name> --sku Basic
az acr login --name <your-registry-name>
```

### 1.3 Create Azure Kubernetes Service (AKS)
```bash
az aks create \
  --resource-group ecommerce-rg \
  --name ecommerce-aks \
  --node-count 2 \
  --enable-addons monitoring \
  --generate-ssh-keys \
  --attach-acr <your-registry-name>
```

### 1.4 Get AKS Credentials
```bash
az aks get-credentials --resource-group ecommerce-rg --name ecommerce-aks
```

## Step 2: Build and Push Docker Images

### 2.1 Build Images
```bash
# Navigate to microservices directory
cd microservices-ecom

# Build all services
docker build -t <your-registry-name>.azurecr.io/product-service:latest ./services/product-service
docker build -t <your-registry-name>.azurecr.io/order-service:latest ./services/order-service
docker build -t <your-registry-name>.azurecr.io/cart-service:latest ./services/cart-service
docker build -t <your-registry-name>.azurecr.io/user-service:latest ./services/user-service
docker build -t <your-registry-name>.azurecr.io/admin-service:latest ./services/admin-service
docker build -t <your-registry-name>.azurecr.io/seller-service:latest ./services/seller-service
docker build -t <your-registry-name>.azurecr.io/api-gateway:latest ./api-gateway
```

### 2.2 Push Images to ACR
```bash
# Login to ACR
az acr login --name <your-registry-name>

# Push all images
docker push <your-registry-name>.azurecr.io/product-service:latest
docker push <your-registry-name>.azurecr.io/order-service:latest
docker push <your-registry-name>.azurecr.io/cart-service:latest
docker push <your-registry-name>.azurecr.io/user-service:latest
docker push <your-registry-name>.azurecr.io/admin-service:latest
docker push <your-registry-name>.azurecr.io/seller-service:latest
docker push <your-registry-name>.azurecr.io/api-gateway:latest
```

## Step 3: Update Kubernetes Configurations

### 3.1 Update Image References
Replace `<your-registry>` in all Kubernetes YAML files:
- `kubernetes/product-service-deployment.yaml`
- `kubernetes/order-service-deployment.yaml`
- `kubernetes/cart-service-deployment.yaml`
- `kubernetes/user-service-deployment.yaml`
- `kubernetes/admin-service-deployment.yaml`
- `kubernetes/seller-service-deployment.yaml`
- `kubernetes/api-gateway-deployment.yaml`

### 3.2 Update Secrets
Edit `kubernetes/secrets.yaml` with your actual Cloudinary credentials.

### 3.3 Update ConfigMaps
Edit `kubernetes/configmaps.yaml` with your MongoDB connection strings.

## Step 4: Deploy MongoDB

### Option A: Azure Cosmos DB (Recommended)
```bash
az cosmosdb create \
  --name <cosmosdb-name> \
  --resource-group ecommerce-rg \
  --kind MongoDB
```

### Option B: MongoDB in Kubernetes
```bash
kubectl apply -f https://raw.githubusercontent.com/mongodb/mongodb-kubernetes-operator/master/config/crd/bases/mongodbcommunity.mongodb.com_mongodbcommunity.yaml
```

## Step 5: Deploy Services to AKS

### 5.1 Apply ConfigMaps and Secrets
```bash
kubectl apply -f kubernetes/configmaps.yaml
kubectl apply -f kubernetes/secrets.yaml
```

### 5.2 Deploy Services
```bash
# Deploy Redis first (required by Cart Service)
kubectl apply -f kubernetes/redis-deployment.yaml

# Deploy all services
kubectl apply -f kubernetes/product-service-deployment.yaml
kubectl apply -f kubernetes/order-service-deployment.yaml
kubectl apply -f kubernetes/cart-service-deployment.yaml
kubectl apply -f kubernetes/user-service-deployment.yaml
kubectl apply -f kubernetes/admin-service-deployment.yaml
kubectl apply -f kubernetes/seller-service-deployment.yaml
kubectl apply -f kubernetes/api-gateway-deployment.yaml
```

### 5.3 Verify Deployment
```bash
# Check pods
kubectl get pods

# Check services
kubectl get services

# Check deployments
kubectl get deployments
```

## Step 6: Access Services

### 6.1 Get External IP
```bash
kubectl get service api-gateway
```

### 6.2 Test API Gateway
```bash
curl http://<EXTERNAL-IP>/health
curl http://<EXTERNAL-IP>/api/products
```

## Step 7: Set Up Ingress (Optional)

### 7.1 Install NGINX Ingress Controller
```bash
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.8.1/deploy/static/provider/cloud/deploy.yaml
```

### 7.2 Update Ingress Configuration
Edit `kubernetes/api-gateway-deployment.yaml` with your domain name.

### 7.3 Apply Ingress
```bash
kubectl apply -f kubernetes/api-gateway-deployment.yaml
```

## Step 8: Monitoring and Scaling

### 8.1 Check Logs
```bash
# Product Service logs
kubectl logs -f deployment/product-service

# Order Service logs
kubectl logs -f deployment/order-service

# API Gateway logs
kubectl logs -f deployment/api-gateway
```

### 8.2 Scale Services
```bash
# Scale Product Service
kubectl scale deployment/product-service --replicas=3

# Scale Order Service
kubectl scale deployment/order-service --replicas=3
```

### 8.3 Monitor Resources
```bash
kubectl top nodes
kubectl top pods
```

## Step 9: Update Frontend

### 9.1 Update API Endpoints
In your Next.js frontend, update API calls to point to the API Gateway:

```javascript
// Before (Monolith)
const response = await fetch('/api/products');

// After (Microservices)
const response = await fetch('http://<api-gateway-url>/api/products');
```

### 9.2 Environment Variables
Create `.env.local` in frontend:
```
NEXT_PUBLIC_API_URL=http://<api-gateway-url>
```

## Troubleshooting

### Check Pod Status
```bash
kubectl describe pod <pod-name>
```

### Check Service Endpoints
```bash
kubectl get endpoints
```

### Check Events
```bash
kubectl get events --sort-by='.lastTimestamp'
```

### Restart Deployment
```bash
kubectl rollout restart deployment/product-service
```

## Cost Optimization

1. **Use Azure Spot Instances** for non-critical workloads
2. **Enable Auto-scaling** based on CPU/memory
3. **Use Azure Reserved Instances** for predictable workloads
4. **Monitor and optimize** resource requests/limits

## Security Best Practices

1. **Use Azure Key Vault** for secrets
2. **Enable Network Policies** in AKS
3. **Use Private Endpoints** for database connections
4. **Enable RBAC** for Kubernetes
5. **Regularly update** container images

## Next Steps

1. Implement remaining services (Cart, User, Admin, Seller)
2. Add service mesh (Istio) for advanced traffic management
3. Implement distributed tracing
4. Set up CI/CD pipeline
5. Add monitoring dashboards (Grafana)
6. Implement backup and disaster recovery

