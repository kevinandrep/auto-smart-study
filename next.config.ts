import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Los hilos permiten compilar en entornos que restringen los procesos hijos.
    workerThreads: true,
    cpus: 2,
    useTypeScriptCli: false,
  },
};

export default nextConfig;
