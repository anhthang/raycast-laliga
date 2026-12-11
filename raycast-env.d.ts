/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** API Key - Your Ocp-Apim-Subscription-Key for accessing LaLiga data. */
  "apikey": string,
  /** Favorite Club - The club the League Table and My Club widgets follow. */
  "club": "all" | "athletic-club" | "atletico-de-madrid" | "c-a-osasuna" | "rc-celta" | "d-alaves" | "elche-c-f" | "fc-barcelona" | "getafe-cf" | "levante-ud" | "malaga-cf" | "r-racing-club" | "rayo-vallecano" | "rc-deportivo" | "rcd-espanyol" | "real-betis" | "real-madrid" | "real-sociedad" | "sevilla-fc" | "valencia-cf" | "villarreal-cf"
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `standing` command */
  export type Standing = ExtensionPreferences & {}
  /** Preferences accessible in the `result` command */
  export type Result = ExtensionPreferences & {}
  /** Preferences accessible in the `other` command */
  export type Other = ExtensionPreferences & {}
  /** Preferences accessible in the `club` command */
  export type Club = ExtensionPreferences & {}
}

declare namespace Preferences {
  namespace Widgets {
    export type NextMatch = ExtensionPreferences & {
  /** Club - The club whose next match the widget shows, or All Clubs for the next match of the league. */
  "club": "all" | "athletic-club" | "atletico-de-madrid" | "c-a-osasuna" | "rc-celta" | "d-alaves" | "elche-c-f" | "fc-barcelona" | "getafe-cf" | "levante-ud" | "malaga-cf" | "r-racing-club" | "rayo-vallecano" | "rc-deportivo" | "rcd-espanyol" | "real-betis" | "real-madrid" | "real-sociedad" | "sevilla-fc" | "valencia-cf" | "villarreal-cf"
}
    export type LeagueTable = ExtensionPreferences & {}
    export type Matchweek = ExtensionPreferences & {}
    export type MyClub = ExtensionPreferences & {}
  }
}

declare namespace Arguments {
  /** Arguments passed to the `standing` command */
  export type Standing = {}
  /** Arguments passed to the `result` command */
  export type Result = {}
  /** Arguments passed to the `other` command */
  export type Other = {}
  /** Arguments passed to the `club` command */
  export type Club = {}
}

