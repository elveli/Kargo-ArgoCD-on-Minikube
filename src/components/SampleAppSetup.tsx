import React from 'react';
import { CodeBlock } from './CodeBlock';
import { Config } from '../types';

interface Props {
  config: Config;
}

export function SampleAppSetup({ config }: Props) {
  const envVarsScript = `# 1. Fork the akuity/kargo-demo repository on GitHub
# Go to: https://github.com/akuity/kargo-demo and click "Fork"

# 2. Set your environment variables
export GITHUB_USERNAME="<your-github-username>"
export GITHUB_PAT="<your-personal-access-token>"
export GITOPS_REPO_URL="https://github.com/$GITHUB_USERNAME/kargo-demo"`;

  const argoCdYaml = `apiVersion: argoproj.io/v1alpha1
kind: ApplicationSet
metadata:
  name: kargo-demo
  namespace: argocd
spec:
  generators:
  - list:
      elements:
      - stage: test
      - stage: uat
      - stage: prod
  template:
    metadata:
      name: kargo-demo-{{stage}}
      annotations:
        kargo.akuity.io/authorized-stage: kargo-demo:{{stage}}
    spec:
      project: default
      source:
        repoURL: \${GITOPS_REPO_URL}
        targetRevision: stage/{{stage}}
        path: .
      destination:
        server: https://kubernetes.default.svc
        namespace: kargo-demo-{{stage}}
      syncPolicy:
        syncOptions:
        - CreateNamespace=true`;

  const kargoYaml = `apiVersion: kargo.akuity.io/v1alpha1
kind: Project
metadata:
  name: kargo-demo
---
apiVersion: v1
kind: Secret
type: Opaque
metadata:
  name: kargo-demo-repo
  namespace: kargo-demo
  labels:
    kargo.akuity.io/cred-type: git
stringData:
  repoURL: \${GITOPS_REPO_URL}
  username: \${GITHUB_USERNAME}
  password: \${GITHUB_PAT}
---
apiVersion: kargo.akuity.io/v1alpha1
kind: Warehouse
metadata:
  name: kargo-demo
  namespace: kargo-demo
spec:
  subscriptions:
  - image:
      repoURL: nginx
      constraint: ^1.26.0
      discoveryLimit: 5
---
apiVersion: kargo.akuity.io/v1alpha1
kind: PromotionTask
metadata:
  name: demo-promo-process
  namespace: kargo-demo
spec:
  vars:
  - name: gitopsRepo
    value: \${GITOPS_REPO_URL}
  - name: imageRepo
    value: nginx
  steps:
  - uses: git-clone
    config:
      repoURL: \\\${{ vars.gitopsRepo }}
      checkout:
      - branch: main
        path: ./src
      - branch: stage/\\\${{ ctx.stage }}
        create: true
        path: ./out
  - uses: git-clear
    config:
      path: ./out
  - uses: kustomize-set-image
    as: update
    config:
      path: ./src/base
      images:
      - image: public.ecr.aws/nginx/nginx
        newName: \\\${{ vars.imageRepo }}
        tag: \\\${{ imageFrom(vars.imageRepo).Tag }}
      - image: ghcr.io/nginxinc/nginx-unprivileged
        newName: \\\${{ vars.imageRepo }}
        tag: \\\${{ imageFrom(vars.imageRepo).Tag }}
  - uses: kustomize-build
    config:
      path: ./src/stages/\\\${{ ctx.stage }}
      outPath: ./out
  - uses: git-commit
    as: commit
    config:
      path: ./out
      message: \\\${{ task.outputs.update.commitMessage }}
  - uses: git-push
    config:
      path: ./out
  - uses: argocd-update
    config:
      apps:
      - name: kargo-demo-\\\${{ ctx.stage }}
        sources:
        - repoURL: \\\${{ vars.gitopsRepo }}
          desiredRevision: \\\${{ task.outputs.commit.commit }}
---
apiVersion: kargo.akuity.io/v1alpha1
kind: Stage
metadata:
  name: test
  namespace: kargo-demo
spec:
  requestedFreight:
  - origin:
      kind: Warehouse
      name: kargo-demo
    sources:
      direct: true
  promotionTemplate:
    spec:
      steps:
      - task:
          name: demo-promo-process
        as: promo-process
---
apiVersion: kargo.akuity.io/v1alpha1
kind: Stage
metadata:
  name: uat
  namespace: kargo-demo
spec:
  requestedFreight:
  - origin:
      kind: Warehouse
      name: kargo-demo
    sources:
      stages:
      - test
  promotionTemplate:
    spec:
      steps:
      - task:
          name: demo-promo-process
        as: promo-process
---
apiVersion: kargo.akuity.io/v1alpha1
kind: Stage
metadata:
  name: prod
  namespace: kargo-demo
spec:
  requestedFreight:
  - origin:
      kind: Warehouse
      name: kargo-demo
    sources:
      stages:
      - uat
  promotionTemplate:
    spec:
      steps:
      - task:
          name: demo-promo-process
        as: promo-process`;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Deploy a Sample App</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Let's deploy the official Kargo demo application. This will set up a 3-stage pipeline (Test ➔ UAT ➔ Prod) that watches for new NGINX images and promotes them through your environments.
        </p>
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">1. Prepare your Git Repository</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
          Kargo needs write access to a Git repository to commit environment changes (GitOps). You'll need to fork the demo repository and provide a GitHub Personal Access Token (PAT) with repository write access.
        </p>
        <CodeBlock code={envVarsScript} language="bash" />
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">ArgoCD Applications</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
          This creates an ArgoCD ApplicationSet that will deploy the app to the <code>test</code>, <code>uat</code>, and <code>prod</code> namespaces. They will initially be "Out of Sync" until Kargo makes its first promotion.
        </p>
        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-4 mb-2">Save this as <code>argocd-apps.yaml</code>:</p>
        <CodeBlock code={argoCdYaml} language="yaml" />
        
        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-4 mb-2">How to deploy embedded yaml files:</p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">Since the file contains environment variables, use <code>envsubst</code> to substitute them before applying:</p>
        <CodeBlock code={`cat argocd-apps.yaml | envsubst | kubectl apply -f -`} language="bash" />
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">Create Kargo Pipeline</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
          This creates the Kargo Project, Warehouse (to watch for new NGINX images), PromotionTask (the steps to update Git), and the 3 Stages.
        </p>
        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-4 mb-2">Save this as <code>kargo-pipeline.yaml</code>:</p>
        <CodeBlock code={kargoYaml} language="yaml" />

        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-4 mb-2">How to deploy embedded yaml files:</p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">Apply the pipeline configuration using <code>envsubst</code>:</p>
        <CodeBlock code={`cat kargo-pipeline.yaml | envsubst | kubectl apply -f -`} language="bash" />
      </div>

      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-emerald-50 dark:bg-emerald-900/20">
        <h3 className="font-medium text-emerald-900 dark:text-emerald-100 mb-2">🎉 Next Steps</h3>
        <p className="text-sm text-emerald-800 dark:text-emerald-200 mb-2">
          1. Open the Kargo UI (<code>https://localhost:8443</code>).<br/>
          2. Navigate to the <strong>kargo-demo</strong> project.<br/>
          3. You will see your new pipeline! Click on the <strong>Warehouse</strong> on the left side of the pipeline.
        </p>
        <div className="bg-white/50 dark:bg-black/20 p-3 rounded-lg mt-3 mb-3 border border-emerald-200 dark:border-emerald-800/30">
          <h4 className="font-semibold text-emerald-900 dark:text-emerald-100 mb-1">📦 What is "Freight"?</h4>
          <p className="text-sm text-emerald-800 dark:text-emerald-200">
            In Kargo, <strong>Freight</strong> represents a specific version of your software (like a container image tag, a Git commit, or a Helm chart version) that you want to deploy. The Warehouse automatically discovers new Freight (in this case, new NGINX image tags like <code>1.26.1</code>) and makes them available to your pipeline.
          </p>
        </div>
        <p className="text-sm text-emerald-800 dark:text-emerald-200 mb-4">
          4. In the Warehouse panel that opens, you will see a list of discovered NGINX images (these are your pieces of Freight).<br/>
          5. Hover over one of the items in the list, click the <strong>Promote</strong> button (or the target icon), and select the <strong>test</strong> stage.<br/>
          6. Confirm the promotion. You can now watch Kargo execute the PromotionTask to update your Git repository, and then ArgoCD will automatically sync those changes to your cluster!
        </p>

        <div className="bg-amber-100/50 dark:bg-amber-900/20 p-3 rounded-lg border border-amber-200 dark:border-amber-800/30">
          <h4 className="font-semibold text-amber-900 dark:text-amber-200 mb-1">⚠️ Warehouse stuck in "Refreshing"?</h4>
          <p className="text-sm text-amber-800 dark:text-amber-300">
            If your Warehouse is endlessly refreshing and no Freight appears, it means Kargo cannot find any images matching the constraint (e.g. <code>^1.26.0</code>). Ensure you have applied the updated <code>kargo-pipeline.yaml</code> with the correct constraint, or check your cluster's internet access to Docker Hub.
          </p>
        </div>
      </div>
    </div>
  );
}
