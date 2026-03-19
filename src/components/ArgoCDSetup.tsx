import { CodeBlock } from './CodeBlock';
import { Config } from '../types';

interface Props {
  config: Config;
}

export function ArgoCDSetup({ config }: Props) {
  const code = `# Create the argocd namespace
kubectl create namespace argocd

# Install ArgoCD
kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/${config.argoVersion}/manifests/install.yaml

# Wait for ArgoCD pods to be ready
kubectl wait --for=condition=Ready pods --all -n argocd --timeout=300s

# Get the initial admin password
kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath="{.data.password}" | base64 -d; echo

# Port-forward the ArgoCD UI (run in a separate terminal)
kubectl port-forward svc/argocd-server -n argocd 8080:443`;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Install ArgoCD</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          ArgoCD is a declarative, GitOps continuous delivery tool for Kubernetes.
          We'll install version {config.argoVersion}.
        </p>
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">Installation Commands</h3>
        <CodeBlock code={code} />
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">Install ArgoCD CLI (Optional)</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
          To interact with ArgoCD from your terminal:
        </p>
        <CodeBlock code={`# macOS
brew install argocd

# Linux
curl -sSL -o argocd-linux-amd64 https://github.com/argoproj/argo-cd/releases/download/${config.argoVersion}/argocd-linux-amd64
sudo install -m 555 argocd-linux-amd64 /usr/local/bin/argocd
rm argocd-linux-amd64`} />
      </div>
    </div>
  );
}
