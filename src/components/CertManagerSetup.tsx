import { CodeBlock } from './CodeBlock';
import { Config } from '../types';

interface Props {
  config: Config;
}

export function CertManagerSetup({ config }: Props) {
  const code = `# Install cert-manager and its CRDs
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/${config.certManagerVersion}/cert-manager.yaml

# Wait for cert-manager pods to be ready
kubectl wait --for=condition=Ready pods --all -n cert-manager --timeout=300s`;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Install cert-manager</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Kargo requires cert-manager to automatically provision and manage TLS certificates for its API and webhooks.
          We'll install version {config.certManagerVersion}.
        </p>
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">Installation Commands</h3>
        <CodeBlock code={code} />
      </div>
    </div>
  );
}
