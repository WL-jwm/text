/**
 * 拆分自 searchIndexGeo.ts — 页面导航 / 地下水功能 / 术语类检索条目
 */
import type { SearchResult } from '../searchIndexGeoTypes';

export const searchIndexGeoNav: SearchResult[] = [
  {
    id: `nav-geology`,
    title: `基础地质页面`,
    category: `导航`,
    path: `/geology`,
    keywords: `基础地质 地质构造 地层 岩性 构造单元 断裂 褶皱 前第四纪`,
    snippet: `河北地质构造单元 · 前第四纪地质 · 断裂带分布`,
  },

  {
    id: `overdraft-overview`,
    title: `超采区总体概况`,
    category: `地下水功能`,
    path: `/geology`,
    keywords: `超采区 面积 浅层超采 深层超采 69693km² 禁采区 限采区`,
  },

  {
    id: `city-overdraft`,
    title: `各市超采区类型与分布`,
    category: `地下水功能`,
    path: `/geology`,
    keywords: `超采区分布 一般超采区 严重超采区 石家庄 沧州 衡水 廊坊 保定`,
  },

  {
    id: `restricted-zones`,
    title: `禁止开采区与限制开采区`,
    category: `地下水功能`,
    path: `/geology`,
    keywords: `禁采区 限采区 深层承压水 沧州 衡水 廊坊 保定 水位回升`,
  },

  {
    id: `water-level-recovery`,
    title: `水位回升动态(2019-2023)`,
    category: `地下水功能`,
    path: `/geology`,
    keywords: `水位回升 超采治理 深层回升9.67m 浅层回升3.72m 采补平衡`,
  },

  {
    id: `groundwater-function-zones`,
    title: `地下水功能区划`,
    category: `地下水功能`,
    path: `/geology`,
    keywords: `功能区划 开发区 保护区 保留区 治理区 水功能区`,
  },

  {
    id: `nav-geothermal`,
    title: `地热资源页面`,
    category: `导航`,
    path: `/geothermal`,
    keywords: `地热 地热田 地热资源 热流值 地温梯度 温泉 地热供暖 回灌`,
    snippet: `地热田分布 · 地温梯度分区 · 地热利用 · 回灌与可持续`,
  },

  {
    id: `term-geothermal-gradient`,
    title: `地温梯度 Geothermal Gradient`,
    category: `术语`,
    path: `/geothermal`,
    keywords: `地温梯度 增温率 地热梯度 地温 地壳热流 正常梯度`,
    snippet: `正常地温梯度3°C/100m · 河北平原异常区 · 地热田温度分布`,
  },

  {
    id: `nav-fracture`,
    title: `裂隙水页面`,
    category: `导航`,
    path: `/fracture-water`,
    keywords: `裂隙水 风化裂隙 构造裂隙 层间裂隙 基岩地下水 裂隙含水层`,
    snippet: `风化带/构造/层间裂隙水 · 裂隙水分区 · 勘查方法`,
  },

  {
    id: `nav-karst`,
    title: `岩溶水页面`,
    category: `导航`,
    path: `/karst-water`,
    keywords: `岩溶水 喀斯特 泉域 岩溶分区 泉水 暗河 溶洞`,
    snippet: `岩溶泉域分布 · 岩溶水分区 · 水化学特征 · 保护分区`,
  },

  {
    id: `term-karst`,
    title: `岩溶 Karst / 喀斯特`,
    category: `术语`,
    path: `/karst-water`,
    keywords: `岩溶 喀斯特 溶蚀 碳酸盐岩 灰岩 白云岩 溶洞 暗河`,
    snippet: `河北省岩溶发育特征 · 太行山/燕山岩溶区 · 泉域分布`,
  },

  {
    id: `nav-mine-hydro`,
    title: `矿床水文地质页面`,
    category: `导航`,
    path: `/mine-hydrogeology`,
    keywords: `矿床水文地质 矿区涌水 充水水源 矿坑水 复杂程度 矿井排水`,
    snippet: `矿区充水条件 · 4级复杂程度分级 · 矿坑水利用案例`,
  },

  {
    id: `nav-mineral-water`,
    title: `矿泉水页面`,
    category: `导航`,
    path: `/mineral-water`,
    keywords: `矿泉水 天然矿泉水 偏硅酸 锶 水质类型 开发 产地`,
    snippet: `14处天然矿泉水产地 · GB 8537-2018标准 · 水化学类型统计`,
  },
];
