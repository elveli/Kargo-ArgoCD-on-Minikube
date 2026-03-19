import { CodeBlock } from './CodeBlock';
import { Config } from '../types';

interface Props {
  config: Config;
}

export function ClusterSetup({ config }: Props) {
  const code = `minikube start \\
  --profile ${config.clusterName} \\
  --cpus ${config.cpus} \\
  --memory ${config.memory} \\
  --driver docker \\
  --addons ingress

# Ensure kubectl points to the new cluster
kubectl config use-context ${config.clusterName}`;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Create Minikube Cluster</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          We'll create a local Kubernetes cluster using Minikube with the specified resources.
          The Ingress addon is enabled by default to allow external access to services.
        </p>
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">Start the Cluster</h3>
        <CodeBlock code={code} />
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">Verify the Cluster</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
          Check that the cluster is running and nodes are ready:
        </p>
        <CodeBlock code={`kubectl get nodes`} />
      </div>
    </div>
  );
}
