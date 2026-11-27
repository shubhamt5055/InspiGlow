/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

type D1Database = any;

type ENV = {
  DB: D1Database;
  inspiglow_db?: D1Database;
};

declare namespace App {
  interface Locals {
    runtime?: {
      env?: ENV;
      cf?: any;
      ctx?: any;
    };
  }
}
