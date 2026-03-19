# Kargo & ArgoCD Minikube Installer

An interactive web application that generates step-by-step guides and automated bash scripts for installing [Kargo](https://kargo.akuity.io/) and [ArgoCD](https://argoproj.github.io/cd/) on a local [Minikube](https://minikube.sigs.k8s.io/) Kubernetes cluster.

## Features

* **Interactive Configuration**: Customize your Minikube cluster name, CPU/Memory allocation, and specific versions of ArgoCD and Kargo.
* **Step-by-Step Guide**: Clear instructions for installing prerequisites (Docker, Minikube, kubectl, Helm) on macOS and Linux.
* **Automated Script Generation**: Automatically generates a ready-to-use `install.sh` bash script based on your configuration.
* **Copy-to-Clipboard**: Easily copy commands and scripts with a single click.

## Tech Stack

* React 19
* Tailwind CSS 4
* Vite
* Lucide React (Icons)

## Getting Started

### Running the Web App Locally

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to the local URL provided by Vite.

### Using the Generated Installer

Once you configure your cluster in the web UI, you can either follow the step-by-step commands or use the generated all-in-one script:

1. Go to the "Generate Script" tab in the app.
2. Copy the generated bash script.
3. Save it to a file named `install.sh`.
4. Make it executable and run it:
   ```bash
   chmod +x install.sh
   ./install.sh
   ```

## What are Kargo and ArgoCD?

* **ArgoCD** is a declarative, GitOps continuous delivery tool for Kubernetes.
* **Kargo** is an application lifecycle orchestration tool that works alongside ArgoCD to manage the promotion of changes across multiple stages (e.g., Dev -> Staging -> Prod).
