// data/services.ts
export interface ServiceItem {
  slug: string
  title: string
  description: string
  tags: string[]
  highlights: string[]
  process: string[]
  scenarios: string[]
}

export const services: ServiceItem[] = [
  {
    slug: "international-air-freight",
    title: "国际空运",
    description: "提供中国至美国、欧洲、东南亚的极速空运专线，支持双清包税 (DDP) 与门到门派送。专注亚马逊 FBA 头程与高时效商业件，全程可视追踪。",
    tags: ["空运", "快线"],
    highlights: [
      "T+3~5 妥投，晚出早到",
      "航空主单，运价锁定",
      "支持锂电 / 温控 / 普货"
    ],
    process: [
      "货物安检、打板",
      "起运港报关放行",
      "目的港清关 + 尾程派送"
    ],
    scenarios: [
      "3C 数码、小家电",
      "促销节点快速补货"
    ]
  },
  {
    slug: "sea-freight-fcl",
    title: "海运整柜",
    description: "承接中国至美欧、东南亚及澳洲的全球整柜海运 (FCL)。提供 20GP/40HQ 订舱、拖车报关及 DDP/DDU 双清门到门服务，是传统外贸与亚马逊 FBA 大批量备货的经济首选。",
    tags: ["海运", "整柜"],
    highlights: [
      "整柜舱位保障",
      "航线稳定，价格可控",
      "可配套清关与拖车"
    ],
    process: [
      "装柜 / 拼箱",
      "出口报关",
      "海运运输",
      "目的港清关 + 派送"
    ],
    scenarios: [
      "家具、家居用品",
      "长期备货型卖家"
    ]
  },
  {
    slug: "sea-freight-lcl",
    title: "海运拼箱",
    description: "主营中国至美欧、东南亚及澳洲的散货拼箱 (LCL) 业务。提供起运港集货、DDP 双清包税及末端门到门派送服务。1CBM 起运，灵活适配亚马逊 FBA 补货与中小批量商业订单。",
    tags: ["海运", "拼箱"],
    highlights: [
      "按方/重计费，成本灵活",
      "起运港拼箱操作",
      "目的港拆箱配送"
    ],
    process: [
      "货物集中到仓库",
      "拼箱装箱操作",
      "海运运输",
      "目的港拆箱分拨"
    ],
    scenarios: [
      "中小型电商卖家",
      "样品测试订单"
    ]
  },
  {
    slug: "express-shipping",
    title: "国际快递",
    description: "整合 DHL、UPS、FedEx 等全球四大快递资源，提供低至官方 3-5 折的特惠运价。覆盖美国、欧洲、东南亚及澳洲等全球 220+ 国家地区，支持文件、样品及亚马逊 FBA 紧急补货，最快 2-5 个工作日全球送达。",
    tags: ["快递", "门到门"],
    highlights: [
      "DHL/UPS/FedEx 一级代理",
      "价格优势 3-8 折",
      "全程轨迹实时跟踪"
    ],
    process: [
      "上门取件",
      "机场直飞",
      "目的港快速清关",
      "末端派送到门"
    ],
    scenarios: [
      "紧急样品寄送",
      "高价值商品运输"
    ]
  },
  {
    slug: "overseas-warehouse",
    title: "海外仓服务",
    description: "布局美国、欧洲、澳洲及东南亚多国自营与合作海外仓。提供一件代发、FBA 中转补货、退货换标及贴单服务。实现本土化 1-3 日极速妥投，显著降低物流成本并提升买家体验。",
    tags: ["海外仓", "一件代发"],
    highlights: [
      "本地发货，时效更快",
      "库存共享，降低成本",
      "支持退货重整"
    ],
    process: [
      "头程入仓",
      "库存管理",
      "订单拣货包装",
      "末端派送"
    ],
    scenarios: [
      "跨境电商平台卖家",
      "多 SKU 分销模式"
    ]
  },
  {
    slug: "customs-clearance",
    title: "专业清关",
    description: "拥有资深报关团队，专注美国、欧洲、东南亚及澳洲清关服务。擅长处理 DDP/DDU 双清包税条款，提供 HS 编码预归类、关税筹划及敏感货通关方案，大幅降低查验风险，确保货物快速放行。",
    tags: ["清关", "报关"],
    highlights: [
      "AEO 高级认证企业",
      "各国海关政策熟悉",
      "疑难杂症快速处理"
    ],
    process: [
      "文件预审核",
      "HS 编码归类",
      "海关申报",
      "税金缴纳指导"
    ],
    scenarios: [
      "首次出口企业",
      "敏感货物清关"
    ]
  },
]