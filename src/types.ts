export interface Config {
  clusterName: string;
  cpus: number;
  memory: string;
  argoVersion: string;
  kargoVersion: string;
}

export type Step = 'prerequisites' | 'cluster' | 'argocd' | 'kargo' | 'script';
