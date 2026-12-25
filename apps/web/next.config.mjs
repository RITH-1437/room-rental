import { rootEnv } from './scripts/root-env.mjs';

/** @type {import('next').NextConfig} */
export default {
  // Stops `next dev` from writing AGENTS.md into the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
  env: {
    NEXT_PUBLIC_API_URL: rootEnv('NEXT_PUBLIC_API_URL', 'http://localhost:4000/api'),
  },
};
