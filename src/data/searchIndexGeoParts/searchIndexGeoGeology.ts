/**
 * 拆分自 searchIndexGeo.ts — 基础地质 / 地热 / 背景值类检索条目
 */
import type { SearchResult } from '../searchIndexGeoTypes';

export const searchIndexGeoGeology: SearchResult[] = [
  {
    id: `ge-aquifer`,
    title: `第四系含水层组`,
    category: `基础地质`,
    path: `/geology`,
    keywords: `含水层组 第四系 I组 II组 III组 IV组 渗透系数`,
    snippet: `4组含水层 0~550m K从50降至0.5m/d 浅层潜水到深层承压`,
  },

  {
    id: `ge-tectonic`,
    title: `构造单元`,
    category: `基础地质`,
    path: `/geology`,
    keywords: `构造 华北平原 太行山 燕山 坝上 断块 台陷`,
    snippet: `4大构造单元 华北平原83000km² 太行山26000km²`,
  },

  {
    id: `bg-shallow`,
    title: `浅层地下水化学背景值(分区)`,
    category: `背景值`,
    path: `/geology`,
    keywords: `背景值 山前平原 中部平原 滨海平原 TDS 总硬度 氟化物 水化学类型`,
  },

  {
    id: `bg-deep`,
    title: `深层地下水化学背景值(分区)`,
    category: `背景值`,
    path: `/geology`,
    keywords: `深层背景值 承压水 山前平原 中部平原 滨海平原 高氟 高TDS`,
  },

  {
    id: `bg-city-exceed`,
    title: `各市地下水主要超标因子`,
    category: `背景值`,
    path: `/geology`,
    keywords: `超标因子 硝酸盐 氟化物 总硬度 TDS 氯化物 石家庄 沧州 衡水`,
  },

  {
    id: `bg-standard`,
    title: `地下水质量标准(GB/T 14848-2017)`,
    category: `背景值`,
    path: `/geology`,
    keywords: `质量标准 14848 2017 Ⅰ类 Ⅱ类 Ⅲ类 Ⅳ类 Ⅴ类 限值 饮用水`,
  },

  {
    id: `gt-reinjection`,
    title: `地热回灌与可持续`,
    category: `地热`,
    path: `/geothermal`,
    keywords: `地热回灌 雄县 牛驼镇 同层等量回灌 水位回升`,
    snippet: `雄县回灌率95% 水位回升5~8m/a 年回灌1.14×10⁷m³`,
  },

  {
    id: `gt-gradient`,
    title: `地温梯度分区`,
    category: `地热`,
    path: `/geothermal`,
    keywords: `地温梯度 雄县 牛驼镇 宁晋 热流`,
    snippet: `牛驼镇3.8~4.5°C/100m 3000m达130°C 高热流区`,
  },

  {
    id: `geo-gradient`,
    title: `河北省地温梯度分区`,
    category: `地热`,
    path: `/geothermal`,
    keywords: `地温梯度 热流 冀中坳陷 沧县隆起 黄骅坳陷 高热流区 中热流区 低热流区`,
  },

  {
    id: `geo-temp-profile`,
    title: `地热井温度垂向分布`,
    category: `地热`,
    path: `/geothermal`,
    keywords: `温度剖面 垂向分布 500m 1000m 2000m 3000m 雄县 牛驼镇 宁晋`,
  },

  {
    id: `geo-chemistry`,
    title: `地热流体化学特征`,
    category: `地热`,
    path: `/geothermal`,
    keywords: `地热流体 水化学类型 TDS pH 氟 二氧化硅 硫化氢 结垢 腐蚀 雄县 牛驼镇`,
  },

  {
    id: `geo-history`,
    title: `地热开发历史沿革`,
    category: `地热`,
    path: `/geothermal`,
    keywords: `地热历史 开发阶段 雄县无烟城 回灌推广 清洁供暖 1970s 2020`,
  },

  {
    id: `geo-potential`,
    title: `各市地热资源潜力评估`,
    category: `地热`,
    path: `/geothermal`,
    keywords: `地热潜力 雄安新区 廊坊 沧州 邢台 邯郸 供暖面积 可采资源 优先级`,
  },

  {
    id: `geo-reinjection`,
    title: `地热回灌数据扩展`,
    category: `地热`,
    path: `/geothermal`,
    keywords: `回灌 采灌平衡 回灌率 水位恢复 雄县95% 牛驼镇88% 取热不耗水`,
  },
];
