import { CodeBlock } from './CodeBlock';
import { Config } from '../types';

export function Prerequisites() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Prerequisites</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Before we begin, ensure you have the following tools installed on your laptop:
        </p>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
          <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">Required Tools</h3>
          <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
            <li><strong>Docker</strong> (or another container runtime supported by Minikube)</li>
            <li><strong>Minikube</strong> (for local Kubernetes cluster)</li>
            <li><strong>kubectl</strong> (Kubernetes command-line tool)</li>
            <li><strong>Helm</strong> (Kubernetes package manager)</li>
            <li><strong>htpasswd</strong> (Required for hashing the Kargo admin password)</li>
          </ul>
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
          <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">Install on macOS (Homebrew)</h3>
          <CodeBlock code={`brew install docker minikube kubectl helm httpd`} />
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
          <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">Install on Linux (Ubuntu/Debian)</h3>
          <CodeBlock code={`# Install Docker and htpasswd
sudo apt-get update
sudo apt-get install -y docker.io apache2-utils

# Install Minikube
curl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64
sudo install minikube-linux-amd64 /usr/local/bin/minikube

# Install kubectl
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl

# Install Helm
curl https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash`} />
        </div>
      </div>
    </div>
  );
}
