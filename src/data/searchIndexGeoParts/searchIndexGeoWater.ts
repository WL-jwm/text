/**
 * 拆分自 searchIndexGeo.ts — 裂隙水 / 岩溶水 / 矿山 / 矿泉水类检索条目
 */
import type { SearchResult } from '../searchIndexGeoTypes';

export const searchIndexGeoWater: SearchResult[] = [
  {
    id: `fw-explore`,
    title: `裂隙水勘查方法`,
    category: `裂隙水`,
    path: `/fracture-water`,
    keywords: `勘查 电法 地貌法 物探 遥感 综合物探`,
    snippet: `6种方法 电法精度高 地貌法成本低 综合物探精度极高`,
  },

  {
    id: `fw-chemistry`,
    title: `裂隙水化学特征`,
    category: `裂隙水`,
    path: `/fracture-water`,
    keywords: `花岗岩 玄武岩 砂岩 水化学类型 TDS 偏硅酸 氡`,
    snippet: `4种岩性裂隙水化学特征 花岗岩低矿化度高偏硅酸 玄武岩偏硅酸矿泉水`,
  },

  {
    id: `fw-utilization`,
    title: `裂隙水开发利用`,
    category: `裂隙水`,
    path: `/fracture-water`,
    keywords: `开发利用 用途 农村饮水 灌溉 特色产业 矿泉水 温泉`,
    snippet: `47.2%农村饮水 28.9%灌溉 太行山找水打井3200口服务85万人`,
  },

  {
    id: `fw-yield-lithology`,
    title: `岩性与富水性对照`,
    category: `裂隙水`,
    path: `/fracture-water`,
    keywords: `花岗岩 片麻岩 砂岩 砾岩 页岩 玄武岩 出水量 富水性`,
    snippet: `10种岩性裂隙水富水性经验值 砾岩最丰富30~150m³/d 页岩最贫乏1~5m³/d`,
  },

  {
    id: `kw-chemistry`,
    title: `岩溶水化学特征`,
    category: `岩溶水`,
    path: `/karst-water`,
    keywords: `水化学 岩溶水 TDS 硬度 水化学类型 矿化度`,
    snippet: `5个分区水化学特征 TDS 250~500mg/L HCO₃-Ca型为主`,
  },

  {
    id: `kw-protection`,
    title: `泉域保护分区`,
    category: `岩溶水`,
    path: `/karst-water`,
    keywords: `泉域保护 保护分区 一级保护区 二级保护区 准保护区`,
    snippet: `5个泉域保护分区 一级区泉口核心区 二级区补给径流区`,
  },

  {
    id: `karst-depth`,
    title: `岩溶发育深度分带`,
    category: `岩溶水`,
    path: `/karst-water`,
    keywords: `岩溶发育 深度分带 表层溶蚀 溶洞 隐伏岩溶 太行山 燕山`,
  },

  {
    id: `karst-flow`,
    title: `泉域流量动态特征`,
    category: `岩溶水`,
    path: `/karst-water`,
    keywords: `泉域流量 动态 衰减系数 调节能力 降雨响应 黑龙洞 百泉 威州`,
  },

  {
    id: `karst-recharge`,
    title: `岩溶水系统补给特征`,
    category: `岩溶水`,
    path: `/karst-water`,
    keywords: `岩溶补给 降水入渗 河流渗漏 侧向径流 补给系数 泉域`,
  },

  {
    id: `karst-isotope`,
    title: `岩溶水环境同位素特征`,
    category: `岩溶水`,
    path: `/karst-water`,
    keywords: `同位素 δD δ18O 氚 碳14 年龄 补给高程 循环深度`,
  },

  {
    id: `mh-drainage-util`,
    title: `矿坑水利用`,
    category: `矿山水文地质`,
    path: `/mine-hydrogeology`,
    keywords: `矿坑水 利用率 矿井水处理 循环利用 绿色开采`,
    snippet: `5个矿区矿坑水利用数据 综合利用率60%~95%`,
  },

  {
    id: `mh-complexity`,
    title: `复杂程度分级`,
    category: `矿山水文地质`,
    path: `/mine-hydrogeology`,
    keywords: `复杂程度 分级 GB15218 水文地质条件 矿床充水`,
    snippet: `4级复杂程度标准 简单~极复杂 按涌水量富水系数划分`,
  },

  {
    id: `mh-drainage-stats`,
    title: `矿区排水统计`,
    category: `矿床水文地质`,
    path: `/mine-hydrogeology`,
    keywords: `矿区排水 排水量 利用率 煤矿 铁矿 选矿循环用水`,
    snippet: `全省矿区排水约2.75亿m³/a 利用率62% 选矿循环38%`,
  },

  {
    id: `mh-inrush-history`,
    title: `矿井突水事故历史`,
    category: `矿床水文地质`,
    path: `/mine-hydrogeology`,
    keywords: `突水事故 矿井突水 范各庄 淹井 陷落柱 岩溶突水`,
    snippet: `5起典型突水事故 范各庄2053m³/min世界最大矿井突水(1984)`,
  },

  {
    id: `mh-ecological`,
    title: `矿区生态修复案例`,
    category: `矿床水文地质`,
    path: `/mine-hydrogeology`,
    keywords: `生态修复 南湖公园 百泉复涌 黑龙洞 塌陷区治理 尾矿库`,
    snippet: `开滦南湖公园120km² 百泉2021复涌 黑龙洞泉2021复涌`,
  },

  {
    id: `mh-new-mines`,
    title: `新增矿区(兴隆/沙河/峰峰)`,
    category: `矿床水文地质`,
    path: `/mine-hydrogeology`,
    keywords: `兴隆煤矿 沙河铁矿 峰峰煤矿 磁县 矿井排水 复杂程度`,
    snippet: `新增3个矿区案例 兴隆I级简单 沙河III级复杂 峰峰III级复杂`,
  },

  {
    id: `mw-standard`,
    title: `GB 8537-2018评价标准`,
    category: `矿泉水`,
    path: `/mineral-water`,
    keywords: `GB8537 饮用天然矿泉水 标准 界限指标 污染物限量`,
    snippet: `SiO2≥25mg/L Sr≥0.20mg/L 砷≤0.01mg/L`,
  },
];
