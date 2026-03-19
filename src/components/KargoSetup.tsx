import { CodeBlock } from './CodeBlock';
import { Config } from '../types';

interface Props {
  config: Config;
}

export function KargoSetup({ config }: Props) {
  const code = `# Add the Kargo Helm repository
helm repo add kargo https://charts.kargo.akuity.io
helm repo update

# Install Kargo
helm install kargo kargo/kargo \\
  --namespace kargo \\
  --create-namespace \\
  --version ${config.kargoVersion.replace('v', '')} \\
  --set api.adminAccount.password=admin \\
  --set api.adminAccount.tokenSigningKey=secret-key

# Wait for Kargo pods to be ready
kubectl wait --for=condition=Ready pods --all -n kargo --timeout=300s

# Port-forward the Kargo UI (run in a separate terminal)
kubectl port-forward svc/kargo-api -n kargo 8081:8080`;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Install Kargo</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Kargo is an application lifecycle orchestration tool that works alongside ArgoCD.
          We'll install version {config.kargoVersion}.
        </p>
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">Installation Commands</h3>
        <CodeBlock code={code} />
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">Install Kargo CLI</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
          To interact with Kargo from your terminal:
        </p>
        <CodeBlock code={`# macOS
brew install akuity/tap/kargo

# Linux
curl -sSL -o kargo-linux-amd64 https://github.com/akuity/kargo/releases/download/${config.kargoVersion}/kargo-linux-amd64
sudo install -m 555 kargo-linux-amd64 /usr/local/bin/kargo
rm kargo-linux-amd64`} />
      </div>
    </div>
  );
}
