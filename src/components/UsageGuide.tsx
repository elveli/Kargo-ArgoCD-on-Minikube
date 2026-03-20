import { GitMerge, GitPullRequest, Box, ArrowRight, Server, RefreshCw } from 'lucide-react';

export function UsageGuide() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">How Kargo & ArgoCD Work Together</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Now that you have both tools installed, here is how they complement each other to create a robust GitOps pipeline.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
          <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-4">
            <RefreshCw className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2">ArgoCD: The Deployer</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            ArgoCD is excellent at syncing state. It watches a Git repository and ensures your Kubernetes cluster matches exactly what is defined in Git. However, it doesn't natively understand multi-environment promotions (e.g., moving from Dev to Staging to Prod).
          </p>
        </div>

        <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-4">
            <GitPullRequest className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2">Kargo: The Orchestrator</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Kargo sits above ArgoCD. It manages the lifecycle of your application across multiple environments. It orchestrates the promotion of artifacts (container images, Helm charts, Git commits) from one stage to the next.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-6">The Promotion Workflow</h3>
        
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0 mt-1">
              <Box className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            </div>
            <div>
              <h4 className="font-medium text-zinc-900 dark:text-zinc-100">1. Warehouse Discovers Artifacts</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                Kargo watches your container registries, Helm repositories, or Git repos. When a new version is detected, it creates a piece of <strong>Freight</strong> (a collection of artifacts).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0 mt-1">
              <ArrowRight className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            </div>
            <div>
              <h4 className="font-medium text-zinc-900 dark:text-zinc-100">2. Promotion to a Stage</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                You tell Kargo to promote that Freight to a specific <strong>Stage</strong> (e.g., "dev" or "prod").
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0 mt-1">
              <GitMerge className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            </div>
            <div>
              <h4 className="font-medium text-zinc-900 dark:text-zinc-100">3. Kargo Commits to Git</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                Kargo automatically updates your Git repository (e.g., changing an image tag in a <code>values.yaml</code> file) and commits/pushes the change.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0 mt-1">
              <Server className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            </div>
            <div>
              <h4 className="font-medium text-zinc-900 dark:text-zinc-100">4. ArgoCD Syncs the Changes</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                ArgoCD detects the new commit in Git and syncs the changes to your Kubernetes cluster. Kargo monitors the ArgoCD Application's health to ensure the promotion was successful.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
