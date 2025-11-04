declare namespace NodeJS {
  interface Process {
    env: ProcessEnv;
  }
  interface ProcessEnv {
    /** system */
    TZ: string;
    NODE_ENV: string;
    PORT: string;
  }
}
