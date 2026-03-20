import React, { useState } from 'react';
import { Settings, CheckCircle, Terminal, Server, Package, Play, ShieldCheck } from 'lucide-react';
import { Config, Step } from './types';
import { Prerequisites } from './components/Prerequisites';
import { ClusterSetup } from './components/ClusterSetup';
import { ArgoCDSetup } from './components/ArgoCDSetup';
import { CertManagerSetup } from './components/CertManagerSetup';
import { KargoSetup } from './components/KargoSetup';
import { SampleAppSetup } from './components/SampleAppSetup';
import { ScriptGenerator } from './components/ScriptGenerator';
import { UsageGuide } from './components/UsageGuide';

const steps: { id: Step; label: string; icon: React.ElementType }[] = [
  { id: 'prerequisites', label: 'Prerequisites', icon: CheckCircle },
  { id: 'cluster', label: 'Cluster Setup', icon: Server },
  { id: 'argocd', label: 'Install ArgoCD', icon: Package },
  { id: 'certmanager', label: 'Install cert-manager', icon: ShieldCheck },
  { id: 'kargo', label: 'Install Kargo', icon: Play },
  { id: 'sample', label: 'Deploy Sample App', icon: Package },
  { id: 'script', label: 'Generate Script', icon: Terminal },
  { id: 'usage', label: 'How it Works', icon: Settings },
];

export default function App() {
  const [currentStep, setCurrentStep] = useState<Step>('prerequisites');
  const [config, setConfig] = useState<Config>({
    clusterName: 'kargo-demo',
    cpus: 4,
    memory: '8192',
    argoVersion: 'v2.13.0',
    certManagerVersion: 'v1.16.2',
    kargoVersion: 'v1.9.5',
  });

  const handleConfigChange = (key: keyof Config, value: string | number) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 flex flex-col">
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400 font-semibold text-lg">
            <Package className="w-6 h-6" />
            Kargo Installer
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {steps.map((step) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {step.label}
              </button>
            );
          })}
        </nav>

        {/* Configuration Panel */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
            <Settings className="w-4 h-4" />
            Configuration
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                Cluster Name
              </label>
              <input
                type="text"
                value={config.clusterName}
                onChange={(e) => handleConfigChange('clusterName', e.target.value)}
                className="w-full px-2 py-1 text-sm rounded bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                  CPUs
                </label>
                <input
                  type="number"
                  value={config.cpus}
                  onChange={(e) => handleConfigChange('cpus', Number(e.target.value))}
                  className="w-full px-2 py-1 text-sm rounded bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                  Memory (MB)
                </label>
                <input
                  type="text"
                  value={config.memory}
                  onChange={(e) => handleConfigChange('memory', e.target.value)}
                  className="w-full px-2 py-1 text-sm rounded bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                ArgoCD Version
              </label>
              <input
                type="text"
                value={config.argoVersion}
                onChange={(e) => handleConfigChange('argoVersion', e.target.value)}
                className="w-full px-2 py-1 text-sm rounded bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                cert-manager Version
              </label>
              <input
                type="text"
                value={config.certManagerVersion}
                onChange={(e) => handleConfigChange('certManagerVersion', e.target.value)}
                className="w-full px-2 py-1 text-sm rounded bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                Kargo Version
              </label>
              <input
                type="text"
                value={config.kargoVersion}
                onChange={(e) => handleConfigChange('kargoVersion', e.target.value)}
                className="w-full px-2 py-1 text-sm rounded bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto p-8">
          {currentStep === 'prerequisites' && <Prerequisites />}
          {currentStep === 'cluster' && <ClusterSetup config={config} />}
          {currentStep === 'argocd' && <ArgoCDSetup config={config} />}
          {currentStep === 'certmanager' && <CertManagerSetup config={config} />}
          {currentStep === 'kargo' && <KargoSetup config={config} />}
          {currentStep === 'sample' && <SampleAppSetup config={config} />}
          {currentStep === 'script' && <ScriptGenerator config={config} />}
          {currentStep === 'usage' && <UsageGuide />}
        </div>
      </main>
    </div>
  );
}
