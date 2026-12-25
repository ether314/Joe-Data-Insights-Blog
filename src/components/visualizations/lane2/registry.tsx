"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/** Lane 2 charts, keyed by `Post.visualization`. Keys start with "l2-". */

const loading = () => (
  <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
    <p className="text-sm text-slate-500">Loading interactive charts…</p>
  </div>
);

export const LANE2_VISUALIZATIONS: Record<string, ComponentType> = {
  "l2-asteroid-passes": dynamic(() => import("./AsteroidPassesDashboard"), { ssr: false, loading }),
  "l2-earthquake-records": dynamic(() => import("./EarthquakeRecordsDashboard"), { ssr: false, loading }),
  "l2-irs-migration": dynamic(() => import("./IrsMigrationDashboard"), { ssr: false, loading }),
  "l2-overdose-deaths": dynamic(() => import("./OverdoseDeathsDashboard"), { ssr: false, loading }),
  "l2-customs-duties": dynamic(() => import("./CustomsDutiesDashboard"), { ssr: false, loading }),
  "l2-noise-complaints": dynamic(() => import("./NoiseComplaintsDashboard"), { ssr: false, loading }),
  "l2-flood-days": dynamic(() => import("./FloodDaysDashboard"), { ssr: false, loading }),
  "l2-vehicle-recalls": dynamic(() => import("./VehicleRecallsDashboard"), { ssr: false, loading }),
  "l2-exoplanets": dynamic(() => import("./ExoplanetsDashboard"), { ssr: false, loading }),
  "l2-bank-counts": dynamic(() => import("./BankCountsDashboard"), { ssr: false, loading }),
  "l2-nobel-ages": dynamic(() => import("./NobelAgesDashboard"), { ssr: false, loading }),
  "l2-lake-levels": dynamic(() => import("./LakeLevelsDashboard"), { ssr: false, loading }),
  "l2-hurricane-season": dynamic(() => import("./HurricaneSeasonDashboard"), { ssr: false, loading }),
  "l2-product-recalls": dynamic(() => import("./ProductRecallsDashboard"), { ssr: false, loading }),
  "l2-contract-months": dynamic(() => import("./ContractMonthsDashboard"), { ssr: false, loading }),
  "l2-laser-strikes": dynamic(() => import("./LaserStrikesDashboard"), { ssr: false, loading }),
  "l2-sea-ice": dynamic(() => import("./SeaIceDashboard"), { ssr: false, loading }),
  "l2-applications": dynamic(() => import("./ApplicationsDashboard"), { ssr: false, loading }),
  "l2-banknotes": dynamic(() => import("./BanknotesDashboard"), { ssr: false, loading }),
  "l2-home-size": dynamic(() => import("./HomeSizeDashboard"), { ssr: false, loading }),
  "l2-ecommerce": dynamic(() => import("./EcommerceDashboard"), { ssr: false, loading }),
  "l2-drivers": dynamic(() => import("./DriversDashboard"), { ssr: false, loading }),
  "l2-pilots": dynamic(() => import("./PilotsDashboard"), { ssr: false, loading }),
  "l2-beer": dynamic(() => import("./BeerDashboard"), { ssr: false, loading }),
  "l2-bankruptcy": dynamic(() => import("./BankruptcyDashboard"), { ssr: false, loading }),
  "l2-heating": dynamic(() => import("./HeatingDashboard"), { ssr: false, loading }),
  "l2-drought": dynamic(() => import("./DroughtDashboard"), { ssr: false, loading }),
  "l2-wildfire": dynamic(() => import("./WildfireDashboard"), { ssr: false, loading }),
  "l2-interest": dynamic(() => import("./InterestDashboard"), { ssr: false, loading }),
  "l2-co2": dynamic(() => import("./Co2Dashboard"), { ssr: false, loading }),
  "l2-population": dynamic(() => import("./PopulationDashboard"), { ssr: false, loading }),
  "l2-salt-lake": dynamic(() => import("./SaltLakeDashboard"), { ssr: false, loading }),
  "l2-screenings": dynamic(() => import("./ScreeningsDashboard"), { ssr: false, loading }),
  "l2-refunds": dynamic(() => import("./RefundsDashboard"), { ssr: false, loading }),
  "l2-corporate-tax": dynamic(() => import("./CorporateTaxDashboard"), { ssr: false, loading }),
  "l2-wealth": dynamic(() => import("./WealthDashboard"), { ssr: false, loading }),
  "l2-campaign": dynamic(() => import("./CampaignMoneyDashboard"), { ssr: false, loading }),
  "l2-orders": dynamic(() => import("./ExecutiveOrdersDashboard"), { ssr: false, loading }),
  "l2-ibonds": dynamic(() => import("./IBondDashboard"), { ssr: false, loading }),
  "l2-gambling": dynamic(() => import("./GamblingDashboard"), { ssr: false, loading }),
  "l2-audits": dynamic(() => import("./IrsAuditDashboard"), { ssr: false, loading }),
  "l2-drones": dynamic(() => import("./DroneDashboard"), { ssr: false, loading }),
  "l2-moving": dynamic(() => import("./MovingDashboard"), { ssr: false, loading }),
  "l2-households": dynamic(() => import("./HouseholdsDashboard"), { ssr: false, loading }),
  "l2-degrees": dynamic(() => import("./DegreesDashboard"), { ssr: false, loading }),
  "l2-lightning": dynamic(() => import("./LightningDashboard"), { ssr: false, loading }),
  "l2-mail-volume": dynamic(() => import("./MailVolumeDashboard"), { ssr: false, loading }),
  "l2-federal-rules": dynamic(() => import("./FederalRulesDashboard"), { ssr: false, loading }),
  "l2-flight-delays": dynamic(() => import("./FlightDelaysDashboard"), { ssr: false, loading }),
  "l2-park-visits": dynamic(() => import("./ParkVisitsDashboard"), { ssr: false, loading }),
  "l2-tornadoes": dynamic(() => import("./TornadoRatingsDashboard"), { ssr: false, loading }),
};
