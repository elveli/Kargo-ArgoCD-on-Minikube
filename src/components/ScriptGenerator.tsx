import { CodeBlock } from './CodeBlock';
import { Config } from '../types';

interface Props {
  config: Config;
}

export function ScriptGenerator({ config }: Props) {
  const script = `#!/bin/bash
set -e

echo "🚀 Starting Kargo & ArgoCD Minikube Installation..."

# 1. Start Minikube
echo "📦 Starting Minikube cluster '${config.clusterName}'..."
minikube start \\
  --profile ${config.clusterName} \\
  --cpus ${config.cpus} \\
  --memory ${config.memory} \\
  --driver docker \\
  --addons ingress

kubectl config use-context ${config.clusterName}

# 2. Install ArgoCD
echo "🚢 Installing ArgoCD ${config.argoVersion}..."
kubectl create namespace argocd || true
kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/${config.argoVersion}/manifests/install.yaml

echo "⏳ Waiting for ArgoCD to be ready..."
kubectl wait --for=condition=Ready pods --all -n argocd --timeout=300s

# 3. Install cert-manager
echo "🔒 Installing cert-manager ${config.certManagerVersion}..."
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/${config.certManagerVersion}/cert-manager.yaml

echo "⏳ Waiting for cert-manager to be ready..."
kubectl wait --for=condition=Ready pods --all -n cert-manager --timeout=300s

# 4. Install Kargo
echo "🏗️ Installing Kargo ${config.kargoVersion}..."

# Generate secure credentials
export KARGO_PASSWORD=$(openssl rand -base64 48 | tr -d "=+/" | head -c 32)
export KARGO_HASHED_PASSWORD=$(htpasswd -bnBC 10 "" $KARGO_PASSWORD | tr -d ':\\n')
export KARGO_SIGNING_KEY=$(openssl rand -base64 48 | tr -d "=+/" | head -c 32)

helm upgrade --install kargo oci://ghcr.io/akuity/kargo-charts/kargo \\
  --namespace kargo \\
  --create-namespace \\
  --version ${config.kargoVersion.replace('v', '')} \\
  --set api.adminAccount.passwordHash=$KARGO_HASHED_PASSWORD \\
  --set api.adminAccount.tokenSigningKey=$KARGO_SIGNING_KEY \\
  --wait

# 5. Final Output
echo "✅ Installation Complete!"
echo ""
echo "🔐 ArgoCD Admin Password:"
kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath="{.data.password}" | base64 -d; echo
echo ""
echo "🔐 Kargo Admin Password:"
echo "$KARGO_PASSWORD"
echo ""
echo "🌐 Access UIs (Run these in separate terminals):"
echo "  ArgoCD: kubectl port-forward svc/argocd-server -n argocd 8080:443"
echo "  Kargo:  kubectl port-forward svc/kargo-api -n kargo 8443:443"
`;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">All-in-One Script</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          If you prefer to run everything at once, save this script as <code>install.sh</code> and execute it.
          Note: You will need <code>htpasswd</code> installed on your machine to generate the Kargo password hash.
        </p>
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">install.sh</h3>
        <CodeBlock code={script} />
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">How to run</h3>
        <CodeBlock code={`chmod +x install.sh\n./install.sh`} />
      </div>
    </div>
  );
}
