import { CodeBlock } from './CodeBlock';
import { Config } from '../types';

interface Props {
  config: Config;
}

export function KargoSetup({ config }: Props) {
  const code = `# Generate a secure password and signing key
export KARGO_PASSWORD=$(openssl rand -base64 48 | tr -d "=+/" | head -c 32)
export KARGO_HASHED_PASSWORD=$(htpasswd -bnBC 10 "" $KARGO_PASSWORD | tr -d ':\\n')
export KARGO_SIGNING_KEY=$(openssl rand -base64 48 | tr -d "=+/" | head -c 32)

echo "Save this password to log in to Kargo: $KARGO_PASSWORD"

# Install Kargo from the official OCI registry
helm upgrade --install kargo oci://ghcr.io/akuity/kargo-charts/kargo \\
  --namespace kargo \\
  --create-namespace \\
  --version ${config.kargoVersion.replace('v', '')} \\
  --set api.adminAccount.passwordHash=$KARGO_HASHED_PASSWORD \\
  --set api.adminAccount.tokenSigningKey=$KARGO_SIGNING_KEY \\
  --wait

# Port-forward the Kargo UI (run in a separate terminal)
kubectl port-forward svc/kargo-api -n kargo 8443:443`;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Install Kargo</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Kargo is an application lifecycle orchestration tool that works alongside ArgoCD.
          We'll install version {config.kargoVersion} using its OCI Helm chart.
        </p>
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">Installation Commands</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
          Note: You will need <code>htpasswd</code> (from apache2-utils or httpd-tools) installed to hash the admin password.
        </p>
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

      <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-900/10">
        <h3 className="font-medium text-amber-900 dark:text-amber-200 mb-2">Troubleshooting Upgrades</h3>
        <p className="text-sm text-amber-800 dark:text-amber-300 mb-2">
          If you are upgrading from an older version (like v0.5.0) to v1.x and encounter an error about <code>spec.selector: Invalid value ... field is immutable</code>, it means the Helm chart labels have changed. You must delete the old deployments or uninstall the old release first:
        </p>
        <CodeBlock code={`# Uninstall the old Kargo release
helm uninstall kargo -n kargo

# Then re-run the installation command above`} />
      </div>
    </div>
  );
}
