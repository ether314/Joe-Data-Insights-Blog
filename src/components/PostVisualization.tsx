"use client";

import dynamic from "next/dynamic";
import { laneDashboards } from "@/content/visualizations";

const GdpInteractiveDashboard = dynamic(
  () =>
    import("@/components/visualizations/GdpInteractiveDashboard").then(
      (m) => m.GdpInteractiveDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const SubsidiesTariffsDashboard = dynamic(
  () =>
    import("@/components/visualizations/SubsidiesTariffsDashboard").then(
      (m) => m.SubsidiesTariffsDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const BrokerageBonusesDashboard = dynamic(
  () =>
    import("@/components/visualizations/BrokerageBonusesDashboard").then(
      (m) => m.BrokerageBonusesDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiDataCentersDashboard = dynamic(
  () =>
    import("@/components/visualizations/AiDataCentersDashboard").then(
      (m) => m.AiDataCentersDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CcpNomenklaturaDashboard = dynamic(
  () =>
    import("@/components/visualizations/CcpNomenklaturaDashboard").then(
      (m) => m.CcpNomenklaturaDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const ChinaFiscalRevenueDashboard = dynamic(
  () =>
    import("@/components/visualizations/ChinaFiscalRevenueDashboard").then(
      (m) => m.ChinaFiscalRevenueDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const ElectricityGenerationMixDashboard = dynamic(
  () =>
    import("@/components/visualizations/ElectricityGenerationMixDashboard").then(
      (m) => m.ElectricityGenerationMixDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const RefugeeHostingBurdenDashboard = dynamic(
  () =>
    import("@/components/visualizations/RefugeeHostingBurdenDashboard").then(
      (m) => m.RefugeeHostingBurdenDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiPackagingBottleneckDashboard = dynamic(
  () =>
    import("@/components/visualizations/AiPackagingBottleneckDashboard").then(
      (m) => m.AiPackagingBottleneckDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiTokenConsumptionDashboard = dynamic(
  () =>
    import("@/components/visualizations/AiTokenConsumptionDashboard").then(
      (m) => m.AiTokenConsumptionDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const DeflationaryGrowth2025Dashboard = dynamic(
  () =>
    import("@/components/visualizations/DeflationaryGrowth2025Dashboard").then(
      (m) => m.DeflationaryGrowth2025Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const LastMileDeliveryRoboticsDashboard = dynamic(
  () =>
    import("@/components/visualizations/LastMileDeliveryRoboticsDashboard").then(
      (m) => m.LastMileDeliveryRoboticsDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const GoldmanSachsAiCapexDashboard = dynamic(
  () =>
    import("@/components/visualizations/GoldmanSachsAiCapexDashboard").then(
      (m) => m.GoldmanSachsAiCapexDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const SocialSecurityTrustFundDashboard = dynamic(
  () =>
    import("@/components/visualizations/SocialSecurityTrustFundDashboard").then(
      (m) => m.SocialSecurityTrustFundDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);


const AiCapexIntensityResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/AiCapexIntensityResearchDashboard").then(
      (m) => m.AiCapexIntensityResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiCapexSpendResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/AiCapexSpendResearchDashboard").then(
      (m) => m.AiCapexSpendResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const GlobalRemittanceCorridorsDashboard = dynamic(
  () =>
    import("@/components/visualizations/GlobalRemittanceCorridorsDashboard").then(
      (m) => m.GlobalRemittanceCorridorsDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const PhosphateFertilizerExportDashboard = dynamic(
  () =>
    import("@/components/visualizations/PhosphateFertilizerExportDashboard").then(
      (m) => m.PhosphateFertilizerExportDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const BillionDollarDisastersDashboard = dynamic(
  () =>
    import("@/components/visualizations/BillionDollarDisastersDashboard").then(
      (m) => m.BillionDollarDisastersDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);
const NaturalGraphiteMineConcentrationDashboard = dynamic(
  () =>
    import("@/components/visualizations/NaturalGraphiteMineConcentrationDashboard").then(
      (m) => m.NaturalGraphiteMineConcentrationDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const BankLoanChargeoffsDashboard = dynamic(
  () =>
    import("@/components/visualizations/BankLoanChargeoffsDashboard").then(
      (m) => m.BankLoanChargeoffsDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const IrenaRenewableCapacityDashboard = dynamic(
  () =>
    import("@/components/visualizations/IrenaRenewableCapacityDashboard").then(
      (m) => m.IrenaRenewableCapacityDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const OecdDacOdaDashboard = dynamic(
  () =>
    import("@/components/visualizations/OecdDacOdaDashboard").then(
      (m) => m.OecdDacOdaDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const MoneyMarketFundsDepositsDashboard = dynamic(
  () =>
    import("@/components/visualizations/MoneyMarketFundsDepositsDashboard").then(
      (m) => m.MoneyMarketFundsDepositsDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CommercialAircraftAssemblyDashboard = dynamic(
  () =>
    import("@/components/visualizations/CommercialAircraftAssemblyDashboard").then(
      (m) => m.CommercialAircraftAssemblyDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const MacroGrowthTradeResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/MacroGrowthTradeResearchDashboard").then(
      (m) => m.MacroGrowthTradeResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiComputeDemandResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/AiComputeDemandResearchDashboard").then(
      (m) => m.AiComputeDemandResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiFinancingResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/AiFinancingResearchDashboard").then(
      (m) => m.AiFinancingResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiPowerGridResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/AiPowerGridResearchDashboard").then(
      (m) => m.AiPowerGridResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const FiscalIndustrialPolicyResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/FiscalIndustrialPolicyResearchDashboard").then(
      (m) => m.FiscalIndustrialPolicyResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const MigrationHumanitarianResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/MigrationHumanitarianResearchDashboard").then(
      (m) => m.MigrationHumanitarianResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsTaxExpenditureCatalogDashboard = dynamic(
  () =>
    import("@/components/visualizations/UsTaxExpenditureCatalogDashboard").then(
      (m) => m.UsTaxExpenditureCatalogDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const MeasurementScienceResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/MeasurementScienceResearchDashboard").then(
      (m) => m.MeasurementScienceResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const DemographicCashFlowsResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/DemographicCashFlowsResearchDashboard").then(
      (m) => m.DemographicCashFlowsResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CopperMineVsRefineryGeographyDashboard = dynamic(
  () =>
    import("@/components/visualizations/CopperMineVsRefineryGeographyDashboard").then(
      (m) => m.CopperMineVsRefineryGeographyDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const GlobalShipbuildingGtDeliveryDashboard = dynamic(
  () =>
    import("@/components/visualizations/GlobalShipbuildingGtDeliveryDashboard").then(
      (m) => m.GlobalShipbuildingGtDeliveryDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const GeopoliticsInstitutionsResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/GeopoliticsInstitutionsResearchDashboard").then(
      (m) => m.GeopoliticsInstitutionsResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const ChokepointCommoditiesResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/ChokepointCommoditiesResearchDashboard").then(
      (m) => m.ChokepointCommoditiesResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AdaptationEconomicsResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/AdaptationEconomicsResearchDashboard").then(
      (m) => m.AdaptationEconomicsResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const EnergySystemsResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/EnergySystemsResearchDashboard").then(
      (m) => m.EnergySystemsResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const ConsumerFinanceMarketsResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/ConsumerFinanceMarketsResearchDashboard").then(
      (m) => m.ConsumerFinanceMarketsResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const BankCommercialCreditResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/BankCommercialCreditResearchDashboard").then(
      (m) => m.BankCommercialCreditResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiCapexSpendUpdateDashboard = dynamic(
  () =>
    import("@/components/visualizations/AiCapexSpendUpdateDashboard").then(
      (m) => m.AiCapexSpendUpdateDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CommercialAircraftFinalAssemblyGeography2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CommercialAircraftFinalAssemblyGeography2026Dashboard"
    ).then((m) => m.CommercialAircraftFinalAssemblyGeography2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const FiscalPlumbingResearchDashboard = dynamic(
  () =>
    import("@/components/visualizations/FiscalPlumbingResearchDashboard").then(
      (m) => m.FiscalPlumbingResearchDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiCapexSpendUpdate2026q3Dashboard = dynamic(
  () =>
    import("@/components/visualizations/AiCapexSpendUpdate2026q3Dashboard").then(
      (m) => m.AiCapexSpendUpdate2026q3Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const HeavyIndustrialCapacityResearch2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/HeavyIndustrialCapacityResearch2026Dashboard"
    ).then((m) => m.HeavyIndustrialCapacityResearch2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiCapexSpendUpdate202608Dashboard = dynamic(
  () =>
    import("@/components/visualizations/AiCapexSpendUpdate202608Dashboard").then(
      (m) => m.AiCapexSpendUpdate202608Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiCapexSpendConcentrationDashboard = dynamic(
  () =>
    import("@/components/visualizations/AiCapexSpendConcentrationDashboard").then(
      (m) => m.AiCapexSpendConcentrationDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiCapexSpendConcentration2026q3Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/AiCapexSpendConcentration2026q3Dashboard"
    ).then((m) => m.AiCapexSpendConcentration2026q3Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiCapexSpendConcentration202608Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/AiCapexSpendConcentration202608Dashboard"
    ).then((m) => m.AiCapexSpendConcentration202608Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiCapexSpendGeography2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/AiCapexSpendGeography2026Dashboard"
    ).then((m) => m.AiCapexSpendGeography2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AiCapexSpendGeography2026q3Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/AiCapexSpendGeography2026q3Dashboard"
    ).then((m) => m.AiCapexSpendGeography2026q3Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsShareOfGlobalSourcePlasma2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsShareOfGlobalSourcePlasma2026Dashboard"
    ).then((m) => m.UsShareOfGlobalSourcePlasma2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const PivotalTrialSitesByCountry2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/PivotalTrialSitesByCountry2026Dashboard"
    ).then((m) => m.PivotalTrialSitesByCountry2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const FaoCaptureVsAquacultureTonnage2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/FaoCaptureVsAquacultureTonnage2026Dashboard"
    ).then((m) => m.FaoCaptureVsAquacultureTonnage2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const WhoGlassBloodstreamResistance2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/WhoGlassBloodstreamResistance2026Dashboard"
    ).then((m) => m.WhoGlassBloodstreamResistance2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const ConstructionSandExtractionAndTrade2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/ConstructionSandExtractionAndTrade2026Dashboard"
    ).then((m) => m.ConstructionSandExtractionAndTrade2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsAtcDelayMinutesByCause2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsAtcDelayMinutesByCause2026Dashboard"
    ).then((m) => m.UsAtcDelayMinutesByCause2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CorrespondentBankingCorridorRetreat2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CorrespondentBankingCorridorRetreat2026Dashboard"
    ).then((m) => m.CorrespondentBankingCorridorRetreat2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const SpotContainerFreightVsBlankSailings2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/SpotContainerFreightVsBlankSailings2026Dashboard"
    ).then((m) => m.SpotContainerFreightVsBlankSailings2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const PublicDcFastChargersVsEvStock2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/PublicDcFastChargersVsEvStock2026Dashboard"
    ).then((m) => m.PublicDcFastChargersVsEvStock2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const ColoradoRiverCompactVsActualFlows2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/ColoradoRiverCompactVsActualFlows2026Dashboard"
    ).then((m) => m.ColoradoRiverCompactVsActualFlows2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CementClinkerProcessEmissionsByCountry2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CementClinkerProcessEmissionsByCountry2026Dashboard"
    ).then((m) => m.CementClinkerProcessEmissionsByCountry2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const OecdChildcareCostsVersusTotalFertility2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/OecdChildcareCostsVersusTotalFertility2026Dashboard"
    ).then((m) => m.OecdChildcareCostsVersusTotalFertility2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsTrafficDeathsPerVmtVsPeerCountries2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsTrafficDeathsPerVmtVsPeerCountries2026Dashboard"
    ).then((m) => m.UsTrafficDeathsPerVmtVsPeerCountries2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AdmittedHomeownersInsurersExitingCoastalStates2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/AdmittedHomeownersInsurersExitingCoastalStates2026Dashboard"
    ).then((m) => m.AdmittedHomeownersInsurersExitingCoastalStates2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsStatePensionFundedRatios2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsStatePensionFundedRatios2026Dashboard"
    ).then((m) => m.UsStatePensionFundedRatios2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsWorkStoppageIdlenessVersusUnionDensity2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsWorkStoppageIdlenessVersusUnionDensity2026Dashboard"
    ).then((m) => m.UsWorkStoppageIdlenessVersusUnionDensity2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CornAndSoybeanExportChokepoints2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CornAndSoybeanExportChokepoints2026Dashboard"
    ).then((m) => m.CornAndSoybeanExportChokepoints2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const SingleOwnerSubseaCableRisk2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/SingleOwnerSubseaCableRisk2026Dashboard"
    ).then((m) => m.SingleOwnerSubseaCableRisk2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const VeterinaryAntibioticSalesVsHumanUse2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/VeterinaryAntibioticSalesVsHumanUse2026Dashboard"
    ).then((m) => m.VeterinaryAntibioticSalesVsHumanUse2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const OgallalaAquiferSaturatedThicknessDecline2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/OgallalaAquiferSaturatedThicknessDecline2026Dashboard"
    ).then((m) => m.OgallalaAquiferSaturatedThicknessDecline2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const PlasmaCenterDensityVsPoverty2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/PlasmaCenterDensityVsPoverty2026Dashboard"
    ).then((m) => m.PlasmaCenterDensityVsPoverty2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const RegisteredApprenticeshipsVsTradesRetirements2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/RegisteredApprenticeshipsVsTradesRetirements2026Dashboard"
    ).then((m) => m.RegisteredApprenticeshipsVsTradesRetirements2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const FreightRailVelocityVersusShipperRates2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/FreightRailVelocityVersusShipperRates2026Dashboard"
    ).then((m) => m.FreightRailVelocityVersusShipperRates2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsGenericSterileInjectableShortages2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsGenericSterileInjectableShortages2026Dashboard"
    ).then((m) => m.UsGenericSterileInjectableShortages2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsCattleHerdAtSeventyYearLows2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsCattleHerdAtSeventyYearLows2026Dashboard"
    ).then((m) => m.UsCattleHerdAtSeventyYearLows2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const FarmShareOfTheFoodDollar2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/FarmShareOfTheFoodDollar2026Dashboard"
    ).then((m) => m.FarmShareOfTheFoodDollar2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const EmployerCoverageOfGlp1WeightLossDrugs2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/EmployerCoverageOfGlp1WeightLossDrugs2026Dashboard"
    ).then((m) => m.EmployerCoverageOfGlp1WeightLossDrugs2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const TruckingSpotRatesVersusCarrierExits2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/TruckingSpotRatesVersusCarrierExits2026Dashboard"
    ).then((m) => m.TruckingSpotRatesVersusCarrierExits2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const InstitutionalShareOfSingleFamilyRentals2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/InstitutionalShareOfSingleFamilyRentals2026Dashboard"
    ).then((m) => m.InstitutionalShareOfSingleFamilyRentals2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const OfficeVacancyVersusConversionPipelines2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/OfficeVacancyVersusConversionPipelines2026Dashboard"
    ).then((m) => m.OfficeVacancyVersusConversionPipelines2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const WomenAndMenInApprenticeTrades2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/WomenAndMenInApprenticeTrades2026Dashboard"
    ).then((m) => m.WomenAndMenInApprenticeTrades2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const FourFirmBeefpackingShare2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/FourFirmBeefpackingShare2026Dashboard"
    ).then((m) => m.FourFirmBeefpackingShare2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AllianceCapacityShareOnTranspacific2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/AllianceCapacityShareOnTranspacific2026Dashboard"
    ).then((m) => m.AllianceCapacityShareOnTranspacific2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsCountiesWithNoLocalNewsOutlet2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsCountiesWithNoLocalNewsOutlet2026Dashboard"
    ).then((m) => m.UsCountiesWithNoLocalNewsOutlet2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsCyberInsurancePremiumsVsIncurredLosses2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsCyberInsurancePremiumsVsIncurredLosses2026Dashboard"
    ).then((m) => m.UsCyberInsurancePremiumsVsIncurredLosses2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsHousingPermitsVsHouseholdFormation2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsHousingPermitsVsHouseholdFormation2026Dashboard"
    ).then((m) => m.UsHousingPermitsVsHouseholdFormation2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const OrbitalLaunchCadenceByOperator2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/OrbitalLaunchCadenceByOperator2026Dashboard"
    ).then((m) => m.OrbitalLaunchCadenceByOperator2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsCrushedStoneVsConstructionPutInPlace2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsCrushedStoneVsConstructionPutInPlace2026Dashboard"
    ).then((m) => m.UsCrushedStoneVsConstructionPutInPlace2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const Global5gAuctionProceedsVsCoverage2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/Global5gAuctionProceedsVsCoverage2026Dashboard"
    ).then((m) => m.Global5gAuctionProceedsVsCoverage2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const RareDiseaseTrialDesertMap2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/RareDiseaseTrialDesertMap2026Dashboard"
    ).then((m) => m.RareDiseaseTrialDesertMap2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const InstantDomesticRailsVsSwiftForRetail2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/InstantDomesticRailsVsSwiftForRetail2026Dashboard"
    ).then((m) => m.InstantDomesticRailsVsSwiftForRetail2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const BiologicallyUnsustainableStocksShare2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/BiologicallyUnsustainableStocksShare2026Dashboard"
    ).then((m) => m.BiologicallyUnsustainableStocksShare2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const RansomwarePaymentsVsUninsuredLosses2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/RansomwarePaymentsVsUninsuredLosses2026Dashboard"
    ).then((m) => m.RansomwarePaymentsVsUninsuredLosses2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const ElectricianAndPlumberAgeCohorts2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/ElectricianAndPlumberAgeCohorts2026Dashboard"
    ).then((m) => m.ElectricianAndPlumberAgeCohorts2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsChildcarePriceVsWomenSPrimeAgeLfp2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsChildcarePriceVsWomenSPrimeAgeLfp2026Dashboard"
    ).then((m) => m.UsChildcarePriceVsWomenSPrimeAgeLfp2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsNeviCorridorGaps2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsNeviCorridorGaps2026Dashboard"
    ).then((m) => m.UsNeviCorridorGaps2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const GenericPriceDeclinesVersusManufacturerExits2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/GenericPriceDeclinesVersusManufacturerExits2026Dashboard"
    ).then((m) => m.GenericPriceDeclinesVersusManufacturerExits2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const EggPriceShocksAndPassThrough2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/EggPriceShocksAndPassThrough2026Dashboard"
    ).then((m) => m.EggPriceShocksAndPassThrough2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const BlastFurnaceVsEafSteelByCountry2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/BlastFurnaceVsEafSteelByCountry2026Dashboard"
    ).then((m) => m.BlastFurnaceVsEafSteelByCountry2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const RailHeadcountAfterPrecisionScheduling2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/RailHeadcountAfterPrecisionScheduling2026Dashboard"
    ).then((m) => m.RailHeadcountAfterPrecisionScheduling2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const MedicarePartDGlp1DiabetesSpending2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/MedicarePartDGlp1DiabetesSpending2026Dashboard"
    ).then((m) => m.MedicarePartDGlp1DiabetesSpending2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const SocialHousingStockShareInOecd2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/SocialHousingStockShareInOecd2026Dashboard"
    ).then((m) => m.SocialHousingStockShareInOecd2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const ReinsuranceRateOnLineVsResidualTakeUp2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/ReinsuranceRateOnLineVsResidualTakeUp2026Dashboard"
    ).then((m) => m.ReinsuranceRateOnLineVsResidualTakeUp2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const GlobalRoadDeathsVsVehicleStock2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/GlobalRoadDeathsVsVehicleStock2026Dashboard"
    ).then((m) => m.GlobalRoadDeathsVsVehicleStock2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const LocalPoliceFirePlanUnderfunding2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/LocalPoliceFirePlanUnderfunding2026Dashboard"
    ).then((m) => m.LocalPoliceFirePlanUnderfunding2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const TradeWagesVersusCollegeMajors2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/TradeWagesVersusCollegeMajors2026Dashboard"
    ).then((m) => m.TradeWagesVersusCollegeMajors2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const OecdStrikeDaysPer1000Employees2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/OecdStrikeDaysPer1000Employees2026Dashboard"
    ).then((m) => m.OecdStrikeDaysPer1000Employees2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CataloguedOrbitalDebrisGrowth2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CataloguedOrbitalDebrisGrowth2026Dashboard"
    ).then((m) => m.CataloguedOrbitalDebrisGrowth2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const SubsidyCostPerConvertedApartment2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/SubsidyCostPerConvertedApartment2026Dashboard"
    ).then((m) => m.SubsidyCostPerConvertedApartment2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const RentBurdenShareOfRenterIncome2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/RentBurdenShareOfRenterIncome2026Dashboard"
    ).then((m) => m.RentBurdenShareOfRenterIncome2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const RealWageGrowthByWageQuintile2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/RealWageGrowthByWageQuintile2026Dashboard"
    ).then((m) => m.RealWageGrowthByWageQuintile2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const PlatformEarningsSwingsAndHouseholdReliance2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/PlatformEarningsSwingsAndHouseholdReliance2026Dashboard"
    ).then((m) => m.PlatformEarningsSwingsAndHouseholdReliance2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const StateSalesTaxBasesVsTheServiceEconomy2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/StateSalesTaxBasesVsTheServiceEconomy2026Dashboard"
    ).then((m) => m.StateSalesTaxBasesVsTheServiceEconomy2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const InvestorHomePurchasesVsFirstTimeBuyers2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/InvestorHomePurchasesVsFirstTimeBuyers2026Dashboard"
    ).then((m) => m.InvestorHomePurchasesVsFirstTimeBuyers2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CroplandValuesVersusFarmIncomes2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CroplandValuesVersusFarmIncomes2026Dashboard"
    ).then((m) => m.CroplandValuesVersusFarmIncomes2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const HighPropensityApplicationsVsEmployerFirms2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/HighPropensityApplicationsVsEmployerFirms2026Dashboard"
    ).then((m) => m.HighPropensityApplicationsVsEmployerFirms2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const HealthInsuranceCoverageGapsCensus2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/HealthInsuranceCoverageGapsCensus2026Dashboard"
    ).then((m) => m.HealthInsuranceCoverageGapsCensus2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const RemoteSalesTaxCollectionAfterWayfair2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/RemoteSalesTaxCollectionAfterWayfair2026Dashboard"
    ).then((m) => m.RemoteSalesTaxCollectionAfterWayfair2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CreditOutcomesOfGigDependentHouseholds2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CreditOutcomesOfGigDependentHouseholds2026Dashboard"
    ).then((m) => m.CreditOutcomesOfGigDependentHouseholds2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const SurvivalCurvesOfPandemicEraStartups2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/SurvivalCurvesOfPandemicEraStartups2026Dashboard"
    ).then((m) => m.SurvivalCurvesOfPandemicEraStartups2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CoverageGapsInGigAndSmallFirmWork2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CoverageGapsInGigAndSmallFirmWork2026Dashboard"
    ).then((m) => m.CoverageGapsInGigAndSmallFirmWork2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CashRentsVersusLandPricesByState2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CashRentsVersusLandPricesByState2026Dashboard"
    ).then((m) => m.CashRentsVersusLandPricesByState2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsFarmlandValuesUsdaNass2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsFarmlandValuesUsdaNass2026Dashboard"
    ).then((m) => m.UsFarmlandValuesUsdaNass2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CheapMetroRentConvergence2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CheapMetroRentConvergence2026Dashboard"
    ).then((m) => m.CheapMetroRentConvergence2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const ImlsLibraryVisitsVersusElectronicCirculation2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/ImlsLibraryVisitsVersusElectronicCirculation2026Dashboard"
    ).then(
      (m) => m.ImlsLibraryVisitsVersusElectronicCirculation2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const EpaLeadServiceLineUnknownShareByState2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/EpaLeadServiceLineUnknownShareByState2026Dashboard"
    ).then((m) => m.EpaLeadServiceLineUnknownShareByState2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UspsFirstClassDeclineVersusShippingPackages2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UspsFirstClassDeclineVersusShippingPackages2026Dashboard"
    ).then(
      (m) => m.UspsFirstClassDeclineVersusShippingPackages2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const NcesPublicEnrollmentChangeByState2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/NcesPublicEnrollmentChangeByState2026Dashboard"
    ).then((m) => m.NcesPublicEnrollmentChangeByState2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const EpaPm25SmokeDaysVersusPopulation2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/EpaPm25SmokeDaysVersusPopulation2026Dashboard"
    ).then((m) => m.EpaPm25SmokeDaysVersusPopulation2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsaceLockUnavailabilityVersusBargeTonnage2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsaceLockUnavailabilityVersusBargeTonnage2026Dashboard"
    ).then((m) => m.UsaceLockUnavailabilityVersusBargeTonnage2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const LeadPipeReplacementPaceVersusInventory2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/LeadPipeReplacementPaceVersusInventory2026Dashboard"
    ).then((m) => m.LeadPipeReplacementPaceVersusInventory2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const LibraryOperatingRevenuePerCapitaByState2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/LibraryOperatingRevenuePerCapitaByState2026Dashboard"
    ).then((m) => m.LibraryOperatingRevenuePerCapitaByState2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const OhioAndMississippiLockAgeVersusDelayHours2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/OhioAndMississippiLockAgeVersusDelayHours2026Dashboard"
    ).then(
      (m) => m.OhioAndMississippiLockAgeVersusDelayHours2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const SchoolAgeSmokeDaysInWesternMetros2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/SchoolAgeSmokeDaysInWesternMetros2026Dashboard"
    ).then((m) => m.SchoolAgeSmokeDaysInWesternMetros2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const NcscCivilPendingCaseloadPerJudge2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/NcscCivilPendingCaseloadPerJudge2026Dashboard"
    ).then((m) => m.NcscCivilPendingCaseloadPerJudge2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UspsCostCoverageByProductClass2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UspsCostCoverageByProductClass2026Dashboard"
    ).then((m) => m.UspsCostCoverageByProductClass2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const TimeToDispositionForCivilJuryCases2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/TimeToDispositionForCivilJuryCases2026Dashboard"
    ).then((m) => m.TimeToDispositionForCivilJuryCases2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const NtdUnlinkedTripsVersus2019ByAgencySize2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/NtdUnlinkedTripsVersus2019ByAgencySize2026Dashboard"
    ).then((m) => m.NtdUnlinkedTripsVersus2019ByAgencySize2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const SsaOdarPendingHearingsVersusAverageWaitMonths2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/SsaOdarPendingHearingsVersusAverageWaitMonths2026Dashboard"
    ).then((m) => m.SsaOdarPendingHearingsVersusAverageWaitMonths2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const StateUnclaimedPropertyHoldingsVersusDollarsReturned2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/StateUnclaimedPropertyHoldingsVersusDollarsReturned2026Dashboard"
    ).then(
      (m) => m.StateUnclaimedPropertyHoldingsVersusDollarsReturned2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsSpentFuelInWetPoolsVersusDryCaskInventory2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsSpentFuelInWetPoolsVersusDryCaskInventory2026Dashboard"
    ).then((m) => m.UsSpentFuelInWetPoolsVersusDryCaskInventory2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const HearingLevelAllowanceRatesVersusInitialDenials2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/HearingLevelAllowanceRatesVersusInitialDenials2026Dashboard"
    ).then((m) => m.HearingLevelAllowanceRatesVersusInitialDenials2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const KidneyWaitTimeVersusDsaTransplantRates2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/KidneyWaitTimeVersusDsaTransplantRates2026Dashboard"
    ).then((m) => m.KidneyWaitTimeVersusDsaTransplantRates2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const StrandedSpentFuelAtShutdownReactorSites2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/StrandedSpentFuelAtShutdownReactorSites2026Dashboard"
    ).then((m) => m.StrandedSpentFuelAtShutdownReactorSites2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AfcarsExitReasonsVersusMedianTimeInCare2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/AfcarsExitReasonsVersusMedianTimeInCare2026Dashboard"
    ).then((m) => m.AfcarsExitReasonsVersusMedianTimeInCare2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const StatePrisonPopulationVersusViolentCrimeRates2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/StatePrisonPopulationVersusViolentCrimeRates2026Dashboard"
    ).then((m) => m.StatePrisonPopulationVersusViolentCrimeRates2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AverageSchoolBusAgeVersusEpaCleanSchoolBusAwards2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/AverageSchoolBusAgeVersusEpaCleanSchoolBusAwards2026Dashboard"
    ).then(
      (m) => m.AverageSchoolBusAgeVersusEpaCleanSchoolBusAwards2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AgingOutCountsVersusYoungAdultHousingInstability2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/AgingOutCountsVersusYoungAdultHousingInstability2026Dashboard"
    ).then(
      (m) => m.AgingOutCountsVersusYoungAdultHousingInstability2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const IssuerCountInMunicipalDistressVersusGoRatings2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/IssuerCountInMunicipalDistressVersusGoRatings2026Dashboard"
    ).then((m) => m.IssuerCountInMunicipalDistressVersusGoRatings2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const JailAdpVersusPropertyCrimeAfter20192026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/JailAdpVersusPropertyCrimeAfter20192026Dashboard"
    ).then((m) => m.JailAdpVersusPropertyCrimeAfter20192026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const VehicleRevenueHoursVersusPassengerTrips2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/VehicleRevenueHoursVersusPassengerTrips2026Dashboard"
    ).then(
      (m) => m.VehicleRevenueHoursVersusPassengerTrips2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const DieselShareOfNewSchoolBusDeliveries2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/DieselShareOfNewSchoolBusDeliveries2026Dashboard"
    ).then((m) => m.DieselShareOfNewSchoolBusDeliveries2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const Ucmr5SystemsOverEpaPfasMcls2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/Ucmr5SystemsOverEpaPfasMcls2026Dashboard"
    ).then((m) => m.Ucmr5SystemsOverEpaPfasMcls2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const ForestServiceSuppressionSpendVersusFuelsAcresTreated2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/ForestServiceSuppressionSpendVersusFuelsAcresTreated2026Dashboard"
    ).then(
      (m) => m.ForestServiceSuppressionSpendVersusFuelsAcresTreated2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const SmallSystemPfasDetectionsVersusLargeUtilities2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/SmallSystemPfasDetectionsVersusLargeUtilities2026Dashboard"
    ).then((m) => m.SmallSystemPfasDetectionsVersusLargeUtilities2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CsoCommunitiesVersusRemainingOverflowVolume2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CsoCommunitiesVersusRemainingOverflowVolume2026Dashboard"
    ).then((m) => m.CsoCommunitiesVersusRemainingOverflowVolume2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const NfipRepetitiveLossPropertiesVersusPoliciesInForce2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/NfipRepetitiveLossPropertiesVersusPoliciesInForce2026Dashboard"
    ).then(
      (m) => m.NfipRepetitiveLossPropertiesVersusPoliciesInForce2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CoffeeAndCarbonatedDrinkCpiVersusTypicalWages2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CoffeeAndCarbonatedDrinkCpiVersusTypicalWages2026Dashboard"
    ).then((m) => m.CoffeeAndCarbonatedDrinkCpiVersusTypicalWages2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsCaffeineDrinkDisappearanceVersusBeverageCpi2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsCaffeineDrinkDisappearanceVersusBeverageCpi2026Dashboard"
    ).then((m) => m.UsCaffeineDrinkDisappearanceVersusBeverageCpi2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const SportsAdmissionsCpiVersusMedianWeeklyEarnings2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/SportsAdmissionsCpiVersusMedianWeeklyEarnings2026Dashboard"
    ).then((m) => m.SportsAdmissionsCpiVersusMedianWeeklyEarnings2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const MotorVehicleInsuranceCpiVersusMedianWeeklyEarnings2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/MotorVehicleInsuranceCpiVersusMedianWeeklyEarnings2026Dashboard"
    ).then(
      (m) => m.MotorVehicleInsuranceCpiVersusMedianWeeklyEarnings2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AirlineFaresCpiVersusJetFuelPrices2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/AirlineFaresCpiVersusJetFuelPrices2026Dashboard"
    ).then((m) => m.AirlineFaresCpiVersusJetFuelPrices2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsPetOwningHouseholdsVersusVeterinaryCpi2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsPetOwningHouseholdsVersusVeterinaryCpi2026Dashboard"
    ).then((m) => m.UsPetOwningHouseholdsVersusVeterinaryCpi2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const EvElectricityCostPerMileVersusGasolineCostPerMile2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/EvElectricityCostPerMileVersusGasolineCostPerMile2026Dashboard"
    ).then(
      (m) => m.EvElectricityCostPerMileVersusGasolineCostPerMile2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CreditCard90DayDelinquencyVersusRevolvingBalances2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CreditCard90DayDelinquencyVersusRevolvingBalances2026Dashboard"
    ).then(
      (m) => m.CreditCard90DayDelinquencyVersusRevolvingBalances2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const MedianAgeAtFirstMarriageVersusNeverMarriedShare2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/MedianAgeAtFirstMarriageVersusNeverMarriedShare2026Dashboard"
    ).then(
      (m) => m.MedianAgeAtFirstMarriageVersusNeverMarriedShare2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const FoodAtHomeCpiVersusTypicalWorkerWages2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/FoodAtHomeCpiVersusTypicalWorkerWages2026Dashboard"
    ).then((m) => m.FoodAtHomeCpiVersusTypicalWorkerWages2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 items-center justify-center rounded-xl border border-slate-700/40 bg-slate-950 text-sm text-slate-400">
        Loading interactive charts…
      </div>
    ),
  },
);

const CbpSouthwestLandBorderEncountersVersusPriorPeaks2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CbpSouthwestLandBorderEncountersVersusPriorPeaks2026Dashboard"
    ).then(
      (m) => m.CbpSouthwestLandBorderEncountersVersusPriorPeaks2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const HomeownershipRateUnderThirtyFiveVersusOlderCohorts2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/HomeownershipRateUnderThirtyFiveVersusOlderCohorts2026Dashboard"
    ).then(
      (m) => m.HomeownershipRateUnderThirtyFiveVersusOlderCohorts2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const FederalStudentLoanBalancesVersusBorrowersInRepayment2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/FederalStudentLoanBalancesVersusBorrowersInRepayment2026Dashboard"
    ).then(
      (m) => m.FederalStudentLoanBalancesVersusBorrowersInRepayment2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CdcHeatRelatedDeathsVersusNoaaExtremeHeatDays2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CdcHeatRelatedDeathsVersusNoaaExtremeHeatDays2026Dashboard"
    ).then((m) => m.CdcHeatRelatedDeathsVersusNoaaExtremeHeatDays2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const FemaMajorDisasterDeclarationsVersusPublicAssistanceDollars2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/FemaMajorDisasterDeclarationsVersusPublicAssistanceDollars2026Dashboard"
    ).then(
      (m) =>
        m.FemaMajorDisasterDeclarationsVersusPublicAssistanceDollars2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const HudPointInTimeShelteredVersusUnshelteredCounts2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/HudPointInTimeShelteredVersusUnshelteredCounts2026Dashboard"
    ).then(
      (m) => m.HudPointInTimeShelteredVersusUnshelteredCounts2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UndergraduateEnrollmentVersusHighSchoolGraduateCohorts2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UndergraduateEnrollmentVersusHighSchoolGraduateCohorts2026Dashboard"
    ).then(
      (m) => m.UndergraduateEnrollmentVersusHighSchoolGraduateCohorts2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const HighHazardPotentialDamsWithoutEmergencyActionPlans2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/HighHazardPotentialDamsWithoutEmergencyActionPlans2026Dashboard"
    ).then(
      (m) =>
        m.HighHazardPotentialDamsWithoutEmergencyActionPlans2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const StreamingVideoCpiVersusCableAndSatelliteTvCpi2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/StreamingVideoCpiVersusCableAndSatelliteTvCpi2026Dashboard"
    ).then(
      (m) => m.StreamingVideoCpiVersusCableAndSatelliteTvCpi2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 items-center justify-center rounded-xl border border-slate-700/40 bg-slate-950 text-sm text-slate-400">
        Loading interactive charts…
      </div>
    ),
  },
);

const PetFoodAndPetCareInflationVersusAllItemsCpi2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/PetFoodAndPetCareInflationVersusAllItemsCpi2026Dashboard"
    ).then((m) => m.PetFoodAndPetCareInflationVersusAllItemsCpi2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const CreditCardInterestRatesVersusNewAccountOpenings2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/CreditCardInterestRatesVersusNewAccountOpenings2026Dashboard"
    ).then(
      (m) => m.CreditCardInterestRatesVersusNewAccountOpenings2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const VaDisabilityClaimsPendingVersusAverageDaysToComplete2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/VaDisabilityClaimsPendingVersusAverageDaysToComplete2026Dashboard"
    ).then(
      (m) =>
        m.VaDisabilityClaimsPendingVersusAverageDaysToComplete2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const StructurallyDeficientBridgesVersusDailyTraffic2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/StructurallyDeficientBridgesVersusDailyTraffic2026Dashboard"
    ).then(
      (m) => m.StructurallyDeficientBridgesVersusDailyTraffic2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UscisN400PendingFormsVersusCompletions2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UscisN400PendingFormsVersusCompletions2026Dashboard"
    ).then((m) => m.UscisN400PendingFormsVersusCompletions2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const DomesticPassengerYieldVersusLoadFactor2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/DomesticPassengerYieldVersusLoadFactor2026Dashboard"
    ).then((m) => m.DomesticPassengerYieldVersusLoadFactor2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsdaHoneyBeeColonyLossVersusAlmondPollinationAcres2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsdaHoneyBeeColonyLossVersusAlmondPollinationAcres2026Dashboard"
    ).then(
      (m) => m.UsdaHoneyBeeColonyLossVersusAlmondPollinationAcres2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const AutoInsuranceCpiVersusUsedCarAndRepairPrices2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/AutoInsuranceCpiVersusUsedCarAndRepairPrices2026Dashboard"
    ).then((m) => m.AutoInsuranceCpiVersusUsedCarAndRepairPrices2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const FederalFirefightingContractAviationHours2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/FederalFirefightingContractAviationHours2026Dashboard"
    ).then((m) => m.FederalFirefightingContractAviationHours2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const BeadAllocationsVersusFccUnservedLocations2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/BeadAllocationsVersusFccUnservedLocations2026Dashboard"
    ).then(
      (m) => m.BeadAllocationsVersusFccUnservedLocations2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const MotorVehicleTheftRatesVersusViolentCrimeRates2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/MotorVehicleTheftRatesVersusViolentCrimeRates2026Dashboard"
    ).then((m) => m.MotorVehicleTheftRatesVersusViolentCrimeRates2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const FirstTimeBuyerShareVersus30YearMortgageRates2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/FirstTimeBuyerShareVersus30YearMortgageRates2026Dashboard"
    ).then((m) => m.FirstTimeBuyerShareVersus30YearMortgageRates2026Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const PitHomelessnessVersusRentalVacancyInLargeCocs2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/PitHomelessnessVersusRentalVacancyInLargeCocs2026Dashboard"
    ).then(
      (m) => m.PitHomelessnessVersusRentalVacancyInLargeCocs2026Dashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
        <p className="text-sm text-slate-500">Loading interactive charts…</p>
      </div>
    ),
  },
);

const UsForeignAidObligationsFy1946Fy2025Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/UsForeignAidObligationsFy1946Fy2025Dashboard"
    ).then((m) => m.UsForeignAidObligationsFy1946Fy2025Dashboard),
  {
    ssr: false,
  },
);

const WorldCurrencyPegs2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/WorldCurrencyPegs2026Dashboard"
    ).then((m) => m.WorldCurrencyPegs2026Dashboard),
  {
    ssr: false,
  },
);

const SummerHeatDeathsInSunBeltMetrosVersusNationalTrend2026Dashboard = dynamic(
  () =>
    import(
      "@/components/visualizations/SummerHeatDeathsInSunBeltMetrosVersusNationalTrend2026Dashboard"
    ).then((m) => m.SummerHeatDeathsInSunBeltMetrosVersusNationalTrend2026Dashboard),
  {
    ssr: false,
  },
);

export function PostVisualization({
  type,
  embedded = false,
}: {
  type: NonNullable<import("@/types/post").Post["visualization"]>;
  embedded?: boolean;
}) {
  const LaneDashboard = laneDashboards[type];
  if (LaneDashboard) return <LaneDashboard />;

  if (type === "gdp-analysis") {
    return <GdpInteractiveDashboard />;
  }
  if (type === "subsidies-tariffs") {
    return <SubsidiesTariffsDashboard />;
  }
  if (type === "brokerage-bonuses") {
    return <BrokerageBonusesDashboard />;
  }
  if (type === "ai-data-centers") {
    return <AiDataCentersDashboard />;
  }
  if (type === "ccp-nomenklatura") {
    return <CcpNomenklaturaDashboard />;
  }
  if (type === "china-fiscal-revenue") {
    return <ChinaFiscalRevenueDashboard embedded={embedded} />;
  }
  if (type === "electricity-generation-mix") {
    return <ElectricityGenerationMixDashboard />;
  }
  if (type === "refugee-hosting-burden") {
    return <RefugeeHostingBurdenDashboard />;
  }
  if (type === "ai-packaging-bottleneck") {
    return <AiPackagingBottleneckDashboard />;
  }
  if (type === "ai-token-consumption") {
    return <AiTokenConsumptionDashboard />;
  }
  if (type === "deflationary-growth-2025") {
    return <DeflationaryGrowth2025Dashboard />;
  }
  if (type === "last-mile-delivery-robotics") {
    return <LastMileDeliveryRoboticsDashboard />;
  }
  if (type === "goldman-sachs-ai-capex") {
    return <GoldmanSachsAiCapexDashboard />;
  }
  if (type === "social-security-trust-fund") {
    return <SocialSecurityTrustFundDashboard />;
  }
  if (type === "ai-capex-intensity-research-2026") {
    return <AiCapexIntensityResearchDashboard />;
  }
  if (type === "ai-capex-spend-research-2026") {
    return <AiCapexSpendResearchDashboard />;
  }
  if (type === "global-remittance-corridors") {
    return <GlobalRemittanceCorridorsDashboard />;
  }
  if (type === "phosphate-fertilizer-export") {
    return <PhosphateFertilizerExportDashboard />;
  }
  if (type === "billion-dollar-disasters") {
    return <BillionDollarDisastersDashboard />;
  }

  if (type === "natural-graphite-mine-concentration") {
    return <NaturalGraphiteMineConcentrationDashboard />;
  }

  if (type === "bank-loan-chargeoffs") {
    return <BankLoanChargeoffsDashboard />;
  }

  if (type === "irena-renewable-capacity") {
    return <IrenaRenewableCapacityDashboard />;
  }

  if (type === "oecd-dac-oda") {
    return <OecdDacOdaDashboard />;
  }

  if (type === "money-market-funds-deposits") {
    return <MoneyMarketFundsDepositsDashboard />;
  }

  if (type === "commercial-aircraft-assembly") {
    return <CommercialAircraftAssemblyDashboard />;
  }

  if (type === "macro-growth-trade-research-2026") {
    return <MacroGrowthTradeResearchDashboard />;
  }

  if (type === "ai-compute-demand-research-2026") {
    return <AiComputeDemandResearchDashboard />;
  }

  if (type === "ai-financing-research-2026") {
    return <AiFinancingResearchDashboard />;
  }

  if (type === "ai-power-grid-research-2026") {
    return <AiPowerGridResearchDashboard />;
  }

  if (type === "fiscal-industrial-policy-research-2026") {
    return <FiscalIndustrialPolicyResearchDashboard />;
  }

  if (type === "migration-humanitarian-research-2026") {
    return <MigrationHumanitarianResearchDashboard />;
  }

  if (type === "us-tax-expenditure-catalog-2026") {
    return <UsTaxExpenditureCatalogDashboard />;
  }

  if (type === "measurement-science-research-2026") {
    return <MeasurementScienceResearchDashboard />;
  }

  if (type === "demographic-cash-flows-research-2026") {
    return <DemographicCashFlowsResearchDashboard />;
  }

  if (type === "copper-mine-vs-refinery-geography-2026") {
    return <CopperMineVsRefineryGeographyDashboard />;
  }

  if (type === "global-shipbuilding-gt-delivery-concentration-2026") {
    return <GlobalShipbuildingGtDeliveryDashboard />;
  }

  if (type === "geopolitics-institutions-research-2026") {
    return <GeopoliticsInstitutionsResearchDashboard />;
  }

  if (type === "chokepoint-commodities-research-2026") {
    return <ChokepointCommoditiesResearchDashboard />;
  }

  if (type === "adaptation-economics-research-2026") {
    return <AdaptationEconomicsResearchDashboard />;
  }

  if (type === "energy-systems-research-2026") {
    return <EnergySystemsResearchDashboard />;
  }

  if (type === "consumer-finance-markets-research-2026") {
    return <ConsumerFinanceMarketsResearchDashboard />;
  }

  if (type === "bank-commercial-credit-research-2026") {
    return <BankCommercialCreditResearchDashboard />;
  }

  if (type === "ai-capex-spend-update-2026") {
    return <AiCapexSpendUpdateDashboard />;
  }

  if (type === "commercial-aircraft-final-assembly-geography-2026") {
    return <CommercialAircraftFinalAssemblyGeography2026Dashboard />;
  }

  if (type === "fiscal-plumbing-research-2026") {
    return <FiscalPlumbingResearchDashboard />;
  }

  if (type === "ai-capex-spend-update-2026q3") {
    return <AiCapexSpendUpdate2026q3Dashboard />;
  }

  if (type === "heavy-industrial-capacity-research-2026") {
    return <HeavyIndustrialCapacityResearch2026Dashboard />;
  }

  if (type === "ai-capex-spend-update-202608") {
    return <AiCapexSpendUpdate202608Dashboard />;
  }

  if (type === "ai-capex-spend-concentration-2026") {
    return <AiCapexSpendConcentrationDashboard />;
  }

  if (type === "ai-capex-spend-concentration-2026q3") {
    return <AiCapexSpendConcentration2026q3Dashboard />;
  }

  if (type === "ai-capex-spend-concentration-202608") {
    return <AiCapexSpendConcentration202608Dashboard />;
  }

  if (type === "ai-capex-spend-geography-2026") {
    return <AiCapexSpendGeography2026Dashboard />;
  }

  if (type === "ai-capex-spend-geography-2026q3") {
    return <AiCapexSpendGeography2026q3Dashboard />;
  }

  if (type === "us-share-of-global-source-plasma-2026") {
    return <UsShareOfGlobalSourcePlasma2026Dashboard />;
  }

  if (type === "pivotal-trial-sites-by-country-2026") {
    return <PivotalTrialSitesByCountry2026Dashboard />;
  }

  if (type === "fao-capture-vs-aquaculture-tonnage-2026") {
    return <FaoCaptureVsAquacultureTonnage2026Dashboard />;
  }

  if (type === "who-glass-bloodstream-resistance-2026") {
    return <WhoGlassBloodstreamResistance2026Dashboard />;
  }

  if (type === "construction-sand-extraction-and-trade-2026") {
    return <ConstructionSandExtractionAndTrade2026Dashboard />;
  }

  if (type === "us-atc-delay-minutes-by-cause-2026") {
    return <UsAtcDelayMinutesByCause2026Dashboard />;
  }

  if (type === "correspondent-banking-corridor-retreat-2026") {
    return <CorrespondentBankingCorridorRetreat2026Dashboard />;
  }

  if (type === "spot-container-freight-vs-blank-sailings-2026") {
    return <SpotContainerFreightVsBlankSailings2026Dashboard />;
  }

  if (type === "public-dc-fast-chargers-vs-ev-stock-2026") {
    return <PublicDcFastChargersVsEvStock2026Dashboard />;
  }

  if (type === "colorado-river-compact-vs-actual-flows-2026") {
    return <ColoradoRiverCompactVsActualFlows2026Dashboard />;
  }

  if (type === "cement-clinker-process-emissions-by-country-2026") {
    return <CementClinkerProcessEmissionsByCountry2026Dashboard />;
  }

  if (type === "oecd-childcare-costs-versus-total-fertility-2026") {
    return <OecdChildcareCostsVersusTotalFertility2026Dashboard />;
  }

  if (type === "us-traffic-deaths-per-vmt-vs-peer-countries-2026") {
    return <UsTrafficDeathsPerVmtVsPeerCountries2026Dashboard />;
  }

  if (type === "admitted-homeowners-insurers-exiting-coastal-states-2026") {
    return <AdmittedHomeownersInsurersExitingCoastalStates2026Dashboard />;
  }

  if (type === "us-state-pension-funded-ratios-2026") {
    return <UsStatePensionFundedRatios2026Dashboard />;
  }

  if (type === "us-work-stoppage-idleness-versus-union-density-2026") {
    return <UsWorkStoppageIdlenessVersusUnionDensity2026Dashboard />;
  }

  if (type === "corn-and-soybean-export-chokepoints-2026") {
    return <CornAndSoybeanExportChokepoints2026Dashboard />;
  }

  if (type === "single-owner-subsea-cable-risk-2026") {
    return <SingleOwnerSubseaCableRisk2026Dashboard />;
  }

  if (type === "veterinary-antibiotic-sales-vs-human-use-2026") {
    return <VeterinaryAntibioticSalesVsHumanUse2026Dashboard />;
  }

  if (type === "ogallala-aquifer-saturated-thickness-decline-2026") {
    return <OgallalaAquiferSaturatedThicknessDecline2026Dashboard />;
  }

  if (type === "plasma-center-density-vs-poverty-2026") {
    return <PlasmaCenterDensityVsPoverty2026Dashboard />;
  }

  if (type === "registered-apprenticeships-vs-trades-retirements-2026") {
    return <RegisteredApprenticeshipsVsTradesRetirements2026Dashboard />;
  }

  if (type === "freight-rail-velocity-versus-shipper-rates-2026") {
    return <FreightRailVelocityVersusShipperRates2026Dashboard />;
  }

  if (type === "us-generic-sterile-injectable-shortages-2026") {
    return <UsGenericSterileInjectableShortages2026Dashboard />;
  }

  if (type === "us-cattle-herd-at-seventy-year-lows-2026") {
    return <UsCattleHerdAtSeventyYearLows2026Dashboard />;
  }

  if (type === "farm-share-of-the-food-dollar-2026") {
    return <FarmShareOfTheFoodDollar2026Dashboard />;
  }

  if (type === "employer-coverage-of-glp-1-weight-loss-drugs-2026") {
    return <EmployerCoverageOfGlp1WeightLossDrugs2026Dashboard />;
  }

  if (type === "trucking-spot-rates-versus-carrier-exits-2026") {
    return <TruckingSpotRatesVersusCarrierExits2026Dashboard />;
  }

  if (type === "institutional-share-of-single-family-rentals-2026") {
    return <InstitutionalShareOfSingleFamilyRentals2026Dashboard />;
  }

  if (type === "office-vacancy-versus-conversion-pipelines-2026") {
    return <OfficeVacancyVersusConversionPipelines2026Dashboard />;
  }

  if (type === "women-and-men-in-apprentice-trades-2026") {
    return <WomenAndMenInApprenticeTrades2026Dashboard />;
  }

  if (type === "four-firm-beefpacking-share-2026") {
    return <FourFirmBeefpackingShare2026Dashboard />;
  }

  if (type === "alliance-capacity-share-on-transpacific-2026") {
    return <AllianceCapacityShareOnTranspacific2026Dashboard />;
  }

  if (type === "us-counties-with-no-local-news-outlet-2026") {
    return <UsCountiesWithNoLocalNewsOutlet2026Dashboard />;
  }

  if (type === "us-cyber-insurance-premiums-vs-incurred-losses-2026") {
    return <UsCyberInsurancePremiumsVsIncurredLosses2026Dashboard />;
  }

  if (type === "us-housing-permits-vs-household-formation-2026") {
    return <UsHousingPermitsVsHouseholdFormation2026Dashboard />;
  }

  if (type === "orbital-launch-cadence-by-operator-2026") {
    return <OrbitalLaunchCadenceByOperator2026Dashboard />;
  }

  if (type === "us-crushed-stone-vs-construction-put-in-place-2026") {
    return <UsCrushedStoneVsConstructionPutInPlace2026Dashboard />;
  }

  if (type === "global-5g-auction-proceeds-vs-coverage-2026") {
    return <Global5gAuctionProceedsVsCoverage2026Dashboard />;
  }

  if (type === "rare-disease-trial-desert-map-2026") {
    return <RareDiseaseTrialDesertMap2026Dashboard />;
  }

  if (type === "instant-domestic-rails-vs-swift-for-retail-2026") {
    return <InstantDomesticRailsVsSwiftForRetail2026Dashboard />;
  }

  if (type === "biologically-unsustainable-stocks-share-2026") {
    return <BiologicallyUnsustainableStocksShare2026Dashboard />;
  }

  if (type === "ransomware-payments-vs-uninsured-losses-2026") {
    return <RansomwarePaymentsVsUninsuredLosses2026Dashboard />;
  }

  if (type === "electrician-and-plumber-age-cohorts-2026") {
    return <ElectricianAndPlumberAgeCohorts2026Dashboard />;
  }

  if (type === "us-childcare-price-vs-women-s-prime-age-lfp-2026") {
    return <UsChildcarePriceVsWomenSPrimeAgeLfp2026Dashboard />;
  }

  if (type === "us-nevi-corridor-gaps-2026") {
    return <UsNeviCorridorGaps2026Dashboard />;
  }

  if (type === "generic-price-declines-versus-manufacturer-exits-2026") {
    return <GenericPriceDeclinesVersusManufacturerExits2026Dashboard />;
  }

  if (type === "egg-price-shocks-and-pass-through-2026") {
    return <EggPriceShocksAndPassThrough2026Dashboard />;
  }

  if (type === "blast-furnace-vs-eaf-steel-by-country-2026") {
    return <BlastFurnaceVsEafSteelByCountry2026Dashboard />;
  }

  if (type === "rail-headcount-after-precision-scheduling-2026") {
    return <RailHeadcountAfterPrecisionScheduling2026Dashboard />;
  }

  if (type === "medicare-part-d-glp-1-diabetes-spending-2026") {
    return <MedicarePartDGlp1DiabetesSpending2026Dashboard />;
  }

  if (type === "social-housing-stock-share-in-oecd-2026") {
    return <SocialHousingStockShareInOecd2026Dashboard />;
  }

  if (type === "reinsurance-rate-on-line-vs-residual-take-up-2026") {
    return <ReinsuranceRateOnLineVsResidualTakeUp2026Dashboard />;
  }

  if (type === "global-road-deaths-vs-vehicle-stock-2026") {
    return <GlobalRoadDeathsVsVehicleStock2026Dashboard />;
  }

  if (type === "local-police-fire-plan-underfunding-2026") {
    return <LocalPoliceFirePlanUnderfunding2026Dashboard />;
  }

  if (type === "trade-wages-versus-college-majors-2026") {
    return <TradeWagesVersusCollegeMajors2026Dashboard />;
  }

  if (type === "oecd-strike-days-per-1-000-employees-2026") {
    return <OecdStrikeDaysPer1000Employees2026Dashboard />;
  }

  if (type === "catalogued-orbital-debris-growth-2026") {
    return <CataloguedOrbitalDebrisGrowth2026Dashboard />;
  }

  if (type === "subsidy-cost-per-converted-apartment-2026") {
    return <SubsidyCostPerConvertedApartment2026Dashboard />;
  }

  if (type === "rent-burden-share-of-renter-income-2026") {
    return <RentBurdenShareOfRenterIncome2026Dashboard />;
  }

  if (type === "real-wage-growth-by-wage-quintile-2026") {
    return <RealWageGrowthByWageQuintile2026Dashboard />;
  }

  if (type === "platform-earnings-swings-and-household-reliance-2026") {
    return <PlatformEarningsSwingsAndHouseholdReliance2026Dashboard />;
  }

  if (type === "state-sales-tax-bases-vs-the-service-economy-2026") {
    return <StateSalesTaxBasesVsTheServiceEconomy2026Dashboard />;
  }

  if (type === "investor-home-purchases-vs-first-time-buyers-2026") {
    return <InvestorHomePurchasesVsFirstTimeBuyers2026Dashboard />;
  }

  if (type === "cropland-values-versus-farm-incomes-2026") {
    return <CroplandValuesVersusFarmIncomes2026Dashboard />;
  }

  if (type === "high-propensity-applications-vs-employer-firms-2026") {
    return <HighPropensityApplicationsVsEmployerFirms2026Dashboard />;
  }

  if (type === "health-insurance-coverage-gaps-census-2026") {
    return <HealthInsuranceCoverageGapsCensus2026Dashboard />;
  }

  if (type === "remote-sales-tax-collection-after-wayfair-2026") {
    return <RemoteSalesTaxCollectionAfterWayfair2026Dashboard />;
  }

  if (type === "credit-outcomes-of-gig-dependent-households-2026") {
    return <CreditOutcomesOfGigDependentHouseholds2026Dashboard />;
  }

  if (type === "survival-curves-of-pandemic-era-startups-2026") {
    return <SurvivalCurvesOfPandemicEraStartups2026Dashboard />;
  }

  if (type === "coverage-gaps-in-gig-and-small-firm-work-2026") {
    return <CoverageGapsInGigAndSmallFirmWork2026Dashboard />;
  }

  if (type === "cash-rents-versus-land-prices-by-state-2026") {
    return <CashRentsVersusLandPricesByState2026Dashboard />;
  }

  if (type === "us-farmland-values-usda-nass-2026") {
    return <UsFarmlandValuesUsdaNass2026Dashboard />;
  }

  if (type === "cheap-metro-rent-convergence-2026") {
    return <CheapMetroRentConvergence2026Dashboard />;
  }

  if (type === "imls-library-visits-versus-electronic-circulation-2026") {
    return <ImlsLibraryVisitsVersusElectronicCirculation2026Dashboard />;
  }

  if (type === "epa-lead-service-line-unknown-share-by-state-2026") {
    return <EpaLeadServiceLineUnknownShareByState2026Dashboard />;
  }

  if (type === "usps-first-class-decline-versus-shipping-packages-2026") {
    return <UspsFirstClassDeclineVersusShippingPackages2026Dashboard />;
  }

  if (type === "nces-public-enrollment-change-by-state-2026") {
    return <NcesPublicEnrollmentChangeByState2026Dashboard />;
  }

  if (type === "epa-pm2-5-smoke-days-versus-population-2026") {
    return <EpaPm25SmokeDaysVersusPopulation2026Dashboard />;
  }

  if (type === "usace-lock-unavailability-versus-barge-tonnage-2026") {
    return <UsaceLockUnavailabilityVersusBargeTonnage2026Dashboard />;
  }

  if (type === "lead-pipe-replacement-pace-versus-inventory-2026") {
    return <LeadPipeReplacementPaceVersusInventory2026Dashboard />;
  }

  if (type === "library-operating-revenue-per-capita-by-state-2026") {
    return <LibraryOperatingRevenuePerCapitaByState2026Dashboard />;
  }

  if (type === "ohio-and-mississippi-lock-age-versus-delay-hours-2026") {
    return <OhioAndMississippiLockAgeVersusDelayHours2026Dashboard />;
  }

  if (type === "school-age-smoke-days-in-western-metros-2026") {
    return <SchoolAgeSmokeDaysInWesternMetros2026Dashboard />;
  }

  if (type === "ncsc-civil-pending-caseload-per-judge-2026") {
    return <NcscCivilPendingCaseloadPerJudge2026Dashboard />;
  }

  if (type === "usps-cost-coverage-by-product-class-2026") {
    return <UspsCostCoverageByProductClass2026Dashboard />;
  }

  if (type === "time-to-disposition-for-civil-jury-cases-2026") {
    return <TimeToDispositionForCivilJuryCases2026Dashboard />;
  }

  if (type === "ntd-unlinked-trips-versus-2019-by-agency-size-2026") {
    return <NtdUnlinkedTripsVersus2019ByAgencySize2026Dashboard />;
  }

  if (type === "ssa-odar-pending-hearings-versus-average-wait-months-2026") {
    return <SsaOdarPendingHearingsVersusAverageWaitMonths2026Dashboard />;
  }

  if (type === "state-unclaimed-property-holdings-versus-dollars-returned-2026") {
    return <StateUnclaimedPropertyHoldingsVersusDollarsReturned2026Dashboard />;
  }

  if (type === "us-spent-fuel-in-wet-pools-versus-dry-cask-inventory-2026") {
    return <UsSpentFuelInWetPoolsVersusDryCaskInventory2026Dashboard />;
  }

  if (type === "hearing-level-allowance-rates-versus-initial-denials-2026") {
    return <HearingLevelAllowanceRatesVersusInitialDenials2026Dashboard />;
  }

  if (type === "kidney-wait-time-versus-dsa-transplant-rates-2026") {
    return <KidneyWaitTimeVersusDsaTransplantRates2026Dashboard />;
  }

  if (type === "stranded-spent-fuel-at-shutdown-reactor-sites-2026") {
    return <StrandedSpentFuelAtShutdownReactorSites2026Dashboard />;
  }

  if (type === "afcars-exit-reasons-versus-median-time-in-care-2026") {
    return <AfcarsExitReasonsVersusMedianTimeInCare2026Dashboard />;
  }

  if (type === "state-prison-population-versus-violent-crime-rates-2026") {
    return <StatePrisonPopulationVersusViolentCrimeRates2026Dashboard />;
  }

  if (type === "average-school-bus-age-versus-epa-clean-school-bus-awards-2026") {
    return <AverageSchoolBusAgeVersusEpaCleanSchoolBusAwards2026Dashboard />;
  }

  if (type === "aging-out-counts-versus-young-adult-housing-instability-2026") {
    return <AgingOutCountsVersusYoungAdultHousingInstability2026Dashboard />;
  }

  if (type === "issuer-count-in-municipal-distress-versus-go-ratings-2026") {
    return <IssuerCountInMunicipalDistressVersusGoRatings2026Dashboard />;
  }

  if (type === "jail-adp-versus-property-crime-after-2019-2026") {
    return <JailAdpVersusPropertyCrimeAfter20192026Dashboard />;
  }

  if (type === "vehicle-revenue-hours-versus-passenger-trips-2026") {
    return <VehicleRevenueHoursVersusPassengerTrips2026Dashboard />;
  }

  if (type === "diesel-share-of-new-school-bus-deliveries-2026") {
    return <DieselShareOfNewSchoolBusDeliveries2026Dashboard />;
  }

  if (type === "ucmr5-systems-over-epa-pfas-mcls-2026") {
    return <Ucmr5SystemsOverEpaPfasMcls2026Dashboard />;
  }

  if (type === "forest-service-suppression-spend-versus-fuels-acres-treated-2026") {
    return <ForestServiceSuppressionSpendVersusFuelsAcresTreated2026Dashboard />;
  }

  if (type === "small-system-pfas-detections-versus-large-utilities-2026") {
    return <SmallSystemPfasDetectionsVersusLargeUtilities2026Dashboard />;
  }

  if (type === "cso-communities-versus-remaining-overflow-volume-2026") {
    return <CsoCommunitiesVersusRemainingOverflowVolume2026Dashboard />;
  }

  if (type === "nfip-repetitive-loss-properties-versus-policies-in-force-2026") {
    return <NfipRepetitiveLossPropertiesVersusPoliciesInForce2026Dashboard />;
  }

  if (type === "coffee-and-carbonated-drink-cpi-versus-typical-wages-2026") {
    return <CoffeeAndCarbonatedDrinkCpiVersusTypicalWages2026Dashboard />;
  }

  if (type === "us-caffeine-drink-disappearance-versus-beverage-cpi-2026") {
    return <UsCaffeineDrinkDisappearanceVersusBeverageCpi2026Dashboard />;
  }

  if (type === "sports-admissions-cpi-versus-median-weekly-earnings-2026") {
    return <SportsAdmissionsCpiVersusMedianWeeklyEarnings2026Dashboard />;
  }

  if (type === "motor-vehicle-insurance-cpi-versus-median-weekly-earnings-2026") {
    return <MotorVehicleInsuranceCpiVersusMedianWeeklyEarnings2026Dashboard />;
  }

  if (type === "airline-fares-cpi-versus-jet-fuel-prices-2026") {
    return <AirlineFaresCpiVersusJetFuelPrices2026Dashboard />;
  }

  if (type === "us-pet-owning-households-versus-veterinary-cpi-2026") {
    return <UsPetOwningHouseholdsVersusVeterinaryCpi2026Dashboard />;
  }

  if (type === "ev-electricity-cost-per-mile-versus-gasoline-cost-per-mile-2026") {
    return <EvElectricityCostPerMileVersusGasolineCostPerMile2026Dashboard />;
  }

  if (type === "credit-card-90-day-delinquency-versus-revolving-balances-2026") {
    return <CreditCard90DayDelinquencyVersusRevolvingBalances2026Dashboard />;
  }

  if (type === "median-age-at-first-marriage-versus-never-married-share-2026") {
    return <MedianAgeAtFirstMarriageVersusNeverMarriedShare2026Dashboard />;
  }

  if (type === "food-at-home-cpi-versus-typical-worker-wages-2026") {
    return <FoodAtHomeCpiVersusTypicalWorkerWages2026Dashboard />;
  }

  if (type === "cbp-southwest-land-border-encounters-versus-prior-peaks-2026") {
    return <CbpSouthwestLandBorderEncountersVersusPriorPeaks2026Dashboard />;
  }

  if (type === "homeownership-rate-under-thirty-five-versus-older-cohorts-2026") {
    return <HomeownershipRateUnderThirtyFiveVersusOlderCohorts2026Dashboard />;
  }

  if (type === "federal-student-loan-balances-versus-borrowers-in-repayment-2026") {
    return <FederalStudentLoanBalancesVersusBorrowersInRepayment2026Dashboard />;
  }

  if (type === "cdc-heat-related-deaths-versus-noaa-extreme-heat-days-2026") {
    return <CdcHeatRelatedDeathsVersusNoaaExtremeHeatDays2026Dashboard />;
  }

  if (type === "fema-major-disaster-declarations-versus-public-assistance-dollars-2026") {
    return <FemaMajorDisasterDeclarationsVersusPublicAssistanceDollars2026Dashboard />;
  }

  if (type === "hud-point-in-time-sheltered-versus-unsheltered-counts-2026") {
    return <HudPointInTimeShelteredVersusUnshelteredCounts2026Dashboard />;
  }

  if (type === "undergraduate-enrollment-versus-high-school-graduate-cohorts-2026") {
    return <UndergraduateEnrollmentVersusHighSchoolGraduateCohorts2026Dashboard />;
  }

  if (type === "high-hazard-potential-dams-without-emergency-action-plans-2026") {
    return <HighHazardPotentialDamsWithoutEmergencyActionPlans2026Dashboard />;
  }

  if (type === "streaming-video-cpi-versus-cable-and-satellite-tv-cpi-2026") {
    return <StreamingVideoCpiVersusCableAndSatelliteTvCpi2026Dashboard />;
  }

  if (type === "pet-food-and-pet-care-inflation-versus-all-items-cpi-2026") {
    return <PetFoodAndPetCareInflationVersusAllItemsCpi2026Dashboard />;
  }

  if (type === "credit-card-interest-rates-versus-new-account-openings-2026") {
    return <CreditCardInterestRatesVersusNewAccountOpenings2026Dashboard />;
  }

  if (type === "va-disability-claims-pending-versus-average-days-to-complete-2026") {
    return <VaDisabilityClaimsPendingVersusAverageDaysToComplete2026Dashboard />;
  }

  if (type === "structurally-deficient-bridges-versus-daily-traffic-2026") {
    return <StructurallyDeficientBridgesVersusDailyTraffic2026Dashboard />;
  }

  if (type === "uscis-n-400-pending-forms-versus-completions-2026") {
    return <UscisN400PendingFormsVersusCompletions2026Dashboard />;
  }

  if (type === "domestic-passenger-yield-versus-load-factor-2026") {
    return <DomesticPassengerYieldVersusLoadFactor2026Dashboard />;
  }

  if (type === "usda-honey-bee-colony-loss-versus-almond-pollination-acres-2026") {
    return <UsdaHoneyBeeColonyLossVersusAlmondPollinationAcres2026Dashboard />;
  }

  if (type === "auto-insurance-cpi-versus-used-car-and-repair-prices-2026") {
    return <AutoInsuranceCpiVersusUsedCarAndRepairPrices2026Dashboard />;
  }

  if (type === "federal-firefighting-contract-aviation-hours-2026") {
    return <FederalFirefightingContractAviationHours2026Dashboard />;
  }

  if (type === "bead-allocations-versus-fcc-unserved-locations-2026") {
    return <BeadAllocationsVersusFccUnservedLocations2026Dashboard />;
  }

  if (type === "motor-vehicle-theft-rates-versus-violent-crime-rates-2026") {
    return <MotorVehicleTheftRatesVersusViolentCrimeRates2026Dashboard />;
  }

  if (type === "first-time-buyer-share-versus-30-year-mortgage-rates-2026") {
    return <FirstTimeBuyerShareVersus30YearMortgageRates2026Dashboard />;
  }

  if (type === "pit-homelessness-versus-rental-vacancy-in-large-cocs-2026") {
    return <PitHomelessnessVersusRentalVacancyInLargeCocs2026Dashboard />;
  }

  if (type === "us-foreign-aid-obligations-fy1946-fy2025") {
    return <UsForeignAidObligationsFy1946Fy2025Dashboard />;
  }

  if (type === "world-currency-pegs") {
    return <WorldCurrencyPegs2026Dashboard />;
  }

  if (type === "summer-heat-deaths-in-sun-belt-metros-versus-national-trend-2026") {
    return <SummerHeatDeathsInSunBeltMetrosVersusNationalTrend2026Dashboard />;
  }

  return null;
}
