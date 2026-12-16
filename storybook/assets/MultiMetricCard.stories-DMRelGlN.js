import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-B_35p2Dp.js";import{n as i,t as a}from"./MultiMetricCard-DiU4iAoU.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),i(),o=t(),s=r.meta({component:a,parameters:{layout:`padded`},decorators:[e=>(0,o.jsx)(`div`,{className:`mx-auto max-w-3xl`,children:(0,o.jsx)(e,{})})]}),c=s.story({args:{title:`Revenue & Growth Overview`,subtitle:`Consolidated billing metrics (last 30 days)`,badge:`Q4`,isCollapsible:!0,columns:4,fields:[{name:`arr`,type:`number`,value:{label:`Annual Run Rate`,amount:1714200,formatted:`$1.71M`}},{name:`arrTrend`,type:`trend`,value:{delta:14.2,direction:`up`,tone:`positive`}},{name:`customers`,type:`number`,value:{label:`Paying Accounts`,amount:1284}},{name:`customersTrend`,type:`trend`,value:{delta:6.1,direction:`up`,tone:`positive`}},{name:`arpu`,type:`number`,value:{label:`Avg Revenue / User`,amount:111.25,prefix:`$`}},{name:`arpuTrend`,type:`trend`,value:{delta:2.3,direction:`up`,tone:`positive`}},{name:`refundRate`,type:`number`,value:{label:`Refund Rate`,amount:.42,suffix:`%`}},{name:`refundRateTrend`,type:`trend`,value:{delta:-.15,direction:`down`,tone:`positive`}}]}}),l=s.story({args:{title:`Checkout Health`,subtitle:`Payment gateway throughput`,isCollapsible:!1,columns:2,fields:[{name:`authRate`,type:`number`,value:{label:`Authorization Rate`,amount:98.4,suffix:`%`}},{name:`authRateTrend`,type:`trend`,value:{delta:.4,direction:`up`,tone:`positive`}},{name:`disputes`,type:`number`,value:{label:`Open Disputes`,amount:19}},{name:`disputesTrend`,type:`trend`,value:{delta:11.8,direction:`up`,tone:`negative`}}]}}),u=[`ExecutiveSummaryStrip`,`TwoColumnTelemetry`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{c as ExecutiveSummaryStrip,l as TwoColumnTelemetry,u as __namedExportsOrder};