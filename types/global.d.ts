/// <reference types="vitest" />

declare namespace NodeJS {
  interface Global {
    IS_REACT_ACT_ENVIRONMENT?: boolean;
  }
}

interface GlobalThis {
  IS_REACT_ACT_ENVIRONMENT?: boolean;
}
