/**
 * 拆分自 WellNetworkPanel.tsx — 井网面板操作状态 hook
 * 涵盖：告警通知检查 / 报告生成（docx/pdf/xlsx） / 数据一键导出
 */

import { useState, useCallback, useEffect } from 'react';
import { getDefaultExportOptions, exportData } from '../services/dataExporter';
import type { ExportFormat, ExportSheet, ExportDataSources } from '../services/dataExporter';
import { downloadWellReportPdf } from '../services/wellReportPdf';
import { downloadWellReportExcel } from '../services/wellReportExcel';
import { downloadWellReport } from '../services/wellReportDocx';
import { buildWellReportData } from '../services/wellReport';
import { AlertNotifier } from '../services/alertNotifier';
import type { NotificationConfig } from '../services/alertNotifier';
import type { Well } from '../services/wellNetwork';
import type { WellWithData } from '../services/wellRealtime';
import type { WellAlert } from '../services/wellAlerts';

/** 导出入参（沿用 ExportDataSources 字段名，allAlerts 映射到 alerts） */
export interface WellExportData extends Omit<ExportDataSources, 'alerts'> {
  allAlerts: WellAlert[];
}

/** 告警通知：实例维护、配置、浏览器通知/声音检查 */
export function useWellAlertNotify(allAlerts: WellAlert[], wells: Well[]) {
  const [alertNotifier] = useState(() => new AlertNotifier());
  const [showNotifyConfig, setShowNotifyConfig] = useState(false);
  const [notifyConfig] = useState<NotificationConfig>({ browserNotify: true, soundAlert: true, criticalOnly: false, throttleMs: 60000 });

  useEffect(() => {
    const wellNames: Record<string, string> = {};
    for (const w of wells) {
      wellNames[w.id] = w.name;
    }
    alertNotifier.checkAndNotify(allAlerts, wellNames);
  }, [allAlerts, wells, alertNotifier]);

  return { alertNotifier, showNotifyConfig, setShowNotifyConfig, notifyConfig };
}

/** 报告生成：状态机与格式选择 */
export function useWellReport(wellsWithData: WellWithData[], allAlerts: WellAlert[]) {
  const [reportStatus, setReportStatus] = useState<'idle' | 'generating' | 'done' | 'error'>('idle');
  const [reportMsg, setReportMsg] = useState('');
  const [reportFormat, setReportFormat] = useState<'docx' | 'pdf' | 'xlsx'>('docx');
  const [showReportFormatMenu, setShowReportFormatMenu] = useState(false);

  const handleGenerateReport = useCallback(async (format: 'docx' | 'pdf' | 'xlsx' = reportFormat) => {
    setReportStatus('generating');
    const formatLabel = format === 'docx' ? 'Word' : format === 'pdf' ? 'PDF' : 'Excel';
    setReportMsg(`正在生成 ${formatLabel} 报告...`);
    const data = buildWellReportData(wellsWithData, allAlerts, {
      unit: '河北瑞三元环境科技有限公司',
    });
    let result: { ok: boolean; message: string };
    if (format === 'pdf') {
      result = await downloadWellReportPdf(data);
    } else if (format === 'xlsx') {
      result = await downloadWellReportExcel(data);
    } else {
      result = await downloadWellReport(data);
    }
    setReportStatus(result.ok ? 'done' : 'error');
    setReportMsg(result.message);
  }, [wellsWithData, allAlerts, reportFormat]);

  return {
    reportStatus,
    reportMsg,
    reportFormat,
    setReportFormat,
    showReportFormatMenu,
    setShowReportFormatMenu,
    handleGenerateReport,
  };
}

/** 数据导出：六个工作表一键导出 */
export function useWellExport({
  wells, allAlerts, balanceResult, cityBalances, qualityAssessments, qualitySummary, qualityCityStats, integratedAnalysis,
}: WellExportData) {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [exportStatus, setExportStatus] = useState<'idle' | 'exporting' | 'done'>('idle');

  const handleExport = useCallback(async (format: ExportFormat) => {
    setExportStatus('exporting');
    setShowExportMenu(false);
    try {
      const allSheets: ExportSheet[] = ['wells', 'readings', 'alerts', 'balance', 'quality', 'integrated'];
      const options = getDefaultExportOptions(
        {
          wells,
          alerts: allAlerts,
          balanceResult,
          cityBalances,
          qualityAssessments,
          qualitySummary,
          qualityCityStats,
          integratedAnalysis,
        },
        format,
      );
      options.sheets = allSheets;
      await exportData(options);
      setExportStatus('done');
    } catch (err) {
      console.error('导出失败:', err);
      setExportStatus('idle');
    }
    setTimeout(() => setExportStatus('idle'), 3000);
  }, [wells, allAlerts, balanceResult, cityBalances, qualityAssessments, qualitySummary, qualityCityStats, integratedAnalysis]);

  return { showExportMenu, setShowExportMenu, exportStatus, handleExport };
}
