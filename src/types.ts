export interface Config {
  clusterName: string;
  cpus: number;
  memory: string;
  argoVersion: string;
  certManagerVersion: string;
  kargoVersion: string;
}

export type Step = 'prerequisites' | 'cluster' | 'argocd' | 'certmanager' | 'kargo' | 'sample' | 'script' | 'usage';
