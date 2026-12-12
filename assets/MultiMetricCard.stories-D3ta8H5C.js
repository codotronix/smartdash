import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,U as n,n as r,r as i}from"./iframe-DgX3CRxv.js";import{c as a,n as o,o as s,s as c,t as l}from"./BaseCard-B-VFXTs7.js";import{n as u,t as d}from"./TrendBadge-DkIMK2PM.js";var f,p,m;function h(){return(h=e((()=>{n(),c(),o(),u(),f=t(),p={2:`grid-cols-1 sm:grid-cols-2`,3:`grid-cols-1 sm:grid-cols-3`,4:`grid-cols-2 lg:grid-cols-4`},m=e=>{let t=e.fields.filter(e=>e.type===`number`),n=e.fields.filter(e=>e.type===`trend`),r=e.columns??(t.length>=4?4:t.length===2?2:3);return(0,f.jsx)(l,{...e,children:(0,f.jsx)(`div`,{className:`grid gap-4 ${p[r]}`,children:t.map((e,t)=>{let r=n.find(t=>t.name===`${e.name}Trend`)??n[t],i=e.value.formatted??s(e.value.amount,{prefix:e.value.prefix,suffix:e.value.suffix});return(0,f.jsxs)(`div`,{className:`flex flex-col justify-between gap-2 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]/50 p-3.5`,style:a(e.styles),children:[(0,f.jsx)(`span`,{className:`text-xs font-medium text-[var(--sd-text-muted)]`,children:e.value.label??e.name}),(0,f.jsx)(`span`,{className:`text-xl font-semibold tracking-tight text-[var(--sd-text-primary)] tabular-nums sm:text-2xl`,children:i}),r&&(0,f.jsx)(d,{trend:r.value,showComparison:!1})]},e.name)})})})},m.__docgenInfo={description:``,methods:[],displayName:`MultiMetricCard`,props:{id:{required:!1,tsType:{name:`string`},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`string`},description:``},isCollapsible:{required:!0,tsType:{name:`boolean`},description:``},defaultCollapsed:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``},error:{required:!1,tsType:{name:`string`},description:``},emptyMessage:{required:!1,tsType:{name:`string`},description:``},styles:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ [cssProperty: string]: string }`,signature:{properties:[{key:{name:`string`},value:{name:`string`,required:!0}}]}},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`union`,raw:`| ICardField<'number', INumberFieldValue>
| ICardField<'trend', ITrendFieldValue>`,elements:[{name:`ICardField`,elements:[{name:`literal`,value:`'number'`},{name:`INumberFieldValue`}],raw:`ICardField<'number', INumberFieldValue>`},{name:`ICardField`,elements:[{name:`literal`,value:`'trend'`},{name:`ITrendFieldValue`}],raw:`ICardField<'trend', ITrendFieldValue>`}]}],raw:`TField[]`},description:``},columns:{required:!1,tsType:{name:`union`,raw:`2 | 3 | 4`,elements:[{name:`literal`,value:`2`},{name:`literal`,value:`3`},{name:`literal`,value:`4`}]},description:``}}}})))()}var g,_,v,y,b;function x(){return(x=e((()=>{r(),h(),g=t(),_=i.meta({component:m,parameters:{layout:`padded`},decorators:[e=>(0,g.jsx)(`div`,{className:`mx-auto max-w-3xl`,children:(0,g.jsx)(e,{})})]}),v=_.story({args:{title:`Revenue & Growth Overview`,subtitle:`Consolidated billing metrics (last 30 days)`,badge:`Q4`,isCollapsible:!0,columns:4,fields:[{name:`arr`,type:`number`,value:{label:`Annual Run Rate`,amount:1714200,formatted:`$1.71M`}},{name:`arrTrend`,type:`trend`,value:{delta:14.2,direction:`up`,tone:`positive`}},{name:`customers`,type:`number`,value:{label:`Paying Accounts`,amount:1284}},{name:`customersTrend`,type:`trend`,value:{delta:6.1,direction:`up`,tone:`positive`}},{name:`arpu`,type:`number`,value:{label:`Avg Revenue / User`,amount:111.25,prefix:`$`}},{name:`arpuTrend`,type:`trend`,value:{delta:2.3,direction:`up`,tone:`positive`}},{name:`refundRate`,type:`number`,value:{label:`Refund Rate`,amount:.42,suffix:`%`}},{name:`refundRateTrend`,type:`trend`,value:{delta:-.15,direction:`down`,tone:`positive`}}]}}),y=_.story({args:{title:`Checkout Health`,subtitle:`Payment gateway throughput`,isCollapsible:!1,columns:2,fields:[{name:`authRate`,type:`number`,value:{label:`Authorization Rate`,amount:98.4,suffix:`%`}},{name:`authRateTrend`,type:`trend`,value:{delta:.4,direction:`up`,tone:`positive`}},{name:`disputes`,type:`number`,value:{label:`Open Disputes`,amount:19}},{name:`disputesTrend`,type:`trend`,value:{delta:11.8,direction:`up`,tone:`negative`}}]}}),b=[`ExecutiveSummaryStrip`,`TwoColumnTelemetry`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Revenue & Growth Overview',
    subtitle: 'Consolidated billing metrics (last 30 days)',
    badge: 'Q4',
    isCollapsible: true,
    columns: 4,
    fields: [
      {
        name: 'arr',
        type: 'number',
        value: { label: 'Annual Run Rate', amount: 1714200, formatted: '$1.71M' },
      },
      {
        name: 'arrTrend',
        type: 'trend',
        value: { delta: 14.2, direction: 'up', tone: 'positive' },
      },
      {
        name: 'customers',
        type: 'number',
        value: { label: 'Paying Accounts', amount: 1284 },
      },
      {
        name: 'customersTrend',
        type: 'trend',
        value: { delta: 6.1, direction: 'up', tone: 'positive' },
      },
      {
        name: 'arpu',
        type: 'number',
        value: { label: 'Avg Revenue / User', amount: 111.25, prefix: '$' },
      },
      {
        name: 'arpuTrend',
        type: 'trend',
        value: { delta: 2.3, direction: 'up', tone: 'positive' },
      },
      {
        name: 'refundRate',
        type: 'number',
        value: { label: 'Refund Rate', amount: 0.42, suffix: '%' },
      },
      {
        name: 'refundRateTrend',
        type: 'trend',
        value: { delta: -0.15, direction: 'down', tone: 'positive' },
      },
    ],
  },
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Checkout Health',
    subtitle: 'Payment gateway throughput',
    isCollapsible: false,
    columns: 2,
    fields: [
      {
        name: 'authRate',
        type: 'number',
        value: { label: 'Authorization Rate', amount: 98.4, suffix: '%' },
      },
      {
        name: 'authRateTrend',
        type: 'trend',
        value: { delta: 0.4, direction: 'up', tone: 'positive' },
      },
      {
        name: 'disputes',
        type: 'number',
        value: { label: 'Open Disputes', amount: 19 },
      },
      {
        name: 'disputesTrend',
        type: 'trend',
        value: { delta: 11.8, direction: 'up', tone: 'negative' },
      },
    ],
  },
})`,...y.input.parameters?.docs?.source}}}})))()}x();export{v as ExecutiveSummaryStrip,y as TwoColumnTelemetry,b as __namedExportsOrder};