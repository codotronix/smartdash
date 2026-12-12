import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,U as n,n as r,r as i}from"./iframe-DgX3CRxv.js";import{a,c as o,n as s,o as c,s as l,t as u}from"./BaseCard-B-VFXTs7.js";import{n as d,t as f}from"./TrendBadge-DkIMK2PM.js";import{n as p,t as m}from"./MiniSparkline-CATszkZ_.js";var h,g;function _(){return(_=e((()=>{n(),l(),s(),p(),d(),h=t(),g=e=>{let t=a(e.fields,`number`),n=a(e.fields,`trend`),r=a(e.fields,`sparkline`),i=a(e.fields,`text`),s=t?t.value.formatted??c(t.value.amount,{prefix:t.value.prefix,suffix:t.value.suffix}):`—`;return(0,h.jsx)(u,{...e,children:(0,h.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,h.jsxs)(`div`,{className:`flex items-baseline justify-between gap-3`,children:[(0,h.jsx)(`div`,{className:`text-2xl font-semibold tracking-tight text-[var(--sd-text-primary)] tabular-nums sm:text-3xl`,style:o(t?.styles),children:s}),t?.value.unit&&(0,h.jsx)(`span`,{className:`text-xs font-medium text-[var(--sd-text-muted)]`,children:t.value.unit})]}),n&&(0,h.jsx)(f,{trend:n.value,styles:n.styles}),r&&(0,h.jsx)(`div`,{className:`pt-1`,style:o(r.styles),children:(0,h.jsx)(m,{points:r.value.points,color:r.value.color,showArea:r.value.showArea??!0,height:44})}),i&&(0,h.jsx)(`p`,{className:`text-xs text-[var(--sd-text-muted)]`,style:o(i.styles),children:i.value})]})})},g.__docgenInfo={description:``,methods:[],displayName:`KpiMetricCard`,props:{id:{required:!1,tsType:{name:`string`},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`string`},description:``},isCollapsible:{required:!0,tsType:{name:`boolean`},description:``},defaultCollapsed:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``},error:{required:!1,tsType:{name:`string`},description:``},emptyMessage:{required:!1,tsType:{name:`string`},description:``},styles:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ [cssProperty: string]: string }`,signature:{properties:[{key:{name:`string`},value:{name:`string`,required:!0}}]}},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`union`,raw:`| ICardField<'number', INumberFieldValue>
| ICardField<'trend', ITrendFieldValue>
| ICardField<'sparkline', ISparklineFieldValue>
| ICardField<'text', string>`,elements:[{name:`ICardField`,elements:[{name:`literal`,value:`'number'`},{name:`INumberFieldValue`}],raw:`ICardField<'number', INumberFieldValue>`},{name:`ICardField`,elements:[{name:`literal`,value:`'trend'`},{name:`ITrendFieldValue`}],raw:`ICardField<'trend', ITrendFieldValue>`},{name:`ICardField`,elements:[{name:`literal`,value:`'sparkline'`},{name:`ISparklineFieldValue`}],raw:`ICardField<'sparkline', ISparklineFieldValue>`},{name:`ICardField`,elements:[{name:`literal`,value:`'text'`},{name:`string`}],raw:`ICardField<'text', string>`}]}],raw:`TField[]`},description:``}}}})))()}var v,y,b,x,S,C;function w(){return(w=e((()=>{r(),_(),v=t(),y=i.meta({component:g,parameters:{layout:`padded`},decorators:[e=>(0,v.jsx)(`div`,{className:`mx-auto max-w-sm`,children:(0,v.jsx)(e,{})})]}),b=y.story({args:{title:`Monthly Recurring Revenue`,subtitle:`Net MRR across active subscriptions`,badge:`USD`,isCollapsible:!0,fields:[{name:`mrr`,type:`number`,value:{amount:142850,prefix:`$`,formatted:`$142,850`}},{name:`mrrTrend`,type:`trend`,value:{delta:12.4,direction:`up`,tone:`positive`,comparisonLabel:`vs. last 30 days`}},{name:`mrrSparkline`,type:`sparkline`,value:{color:`var(--sd-positive)`,points:[{label:`W1`,value:118},{label:`W2`,value:121},{label:`W3`,value:125},{label:`W4`,value:124},{label:`W5`,value:132},{label:`W6`,value:138},{label:`W7`,value:142.8}]}}]}}),x=y.story({args:{title:`P95 API Latency`,subtitle:`Gateway edge response time`,badge:`ms`,isCollapsible:!1,fields:[{name:`latency`,type:`number`,value:{amount:84,suffix:` ms`}},{name:`latencyTrend`,type:`trend`,value:{delta:-18.2,direction:`down`,tone:`positive`,comparisonLabel:`faster than last week`}},{name:`latencySparkline`,type:`sparkline`,value:{color:`var(--sd-chart-2)`,points:[{label:`Mon`,value:112},{label:`Tue`,value:105},{label:`Wed`,value:98},{label:`Thu`,value:94},{label:`Fri`,value:89},{label:`Sat`,value:86},{label:`Sun`,value:84}]}},{name:`footnote`,type:`text`,value:`SLA target: < 120 ms`}]}}),S=y.story({args:{title:`Logo Churn Rate`,subtitle:`Trailing 30-day cancellations`,isCollapsible:!0,fields:[{name:`churn`,type:`number`,value:{amount:3.8,suffix:`%`},styles:{color:`var(--sd-negative)`}},{name:`churnTrend`,type:`trend`,value:{delta:.9,direction:`up`,tone:`negative`,comparisonLabel:`above 3.0% threshold`}}]}}),C=[`MonthlyRecurringRevenue`,`ApiLatencyInvertedTrend`,`ChurnAlert`],b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Monthly Recurring Revenue',
    subtitle: 'Net MRR across active subscriptions',
    badge: 'USD',
    isCollapsible: true,
    fields: [
      {
        name: 'mrr',
        type: 'number',
        value: { amount: 142850, prefix: '$', formatted: '$142,850' },
      },
      {
        name: 'mrrTrend',
        type: 'trend',
        value: {
          delta: 12.4,
          direction: 'up',
          tone: 'positive',
          comparisonLabel: 'vs. last 30 days',
        },
      },
      {
        name: 'mrrSparkline',
        type: 'sparkline',
        value: {
          color: 'var(--sd-positive)',
          points: [
            { label: 'W1', value: 118 },
            { label: 'W2', value: 121 },
            { label: 'W3', value: 125 },
            { label: 'W4', value: 124 },
            { label: 'W5', value: 132 },
            { label: 'W6', value: 138 },
            { label: 'W7', value: 142.8 },
          ],
        },
      },
    ],
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'P95 API Latency',
    subtitle: 'Gateway edge response time',
    badge: 'ms',
    isCollapsible: false,
    fields: [
      {
        name: 'latency',
        type: 'number',
        value: { amount: 84, suffix: ' ms' },
      },
      {
        name: 'latencyTrend',
        type: 'trend',
        value: {
          delta: -18.2,
          direction: 'down',
          tone: 'positive',
          comparisonLabel: 'faster than last week',
        },
      },
      {
        name: 'latencySparkline',
        type: 'sparkline',
        value: {
          color: 'var(--sd-chart-2)',
          points: [
            { label: 'Mon', value: 112 },
            { label: 'Tue', value: 105 },
            { label: 'Wed', value: 98 },
            { label: 'Thu', value: 94 },
            { label: 'Fri', value: 89 },
            { label: 'Sat', value: 86 },
            { label: 'Sun', value: 84 },
          ],
        },
      },
      {
        name: 'footnote',
        type: 'text',
        value: 'SLA target: < 120 ms',
      },
    ],
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Logo Churn Rate',
    subtitle: 'Trailing 30-day cancellations',
    isCollapsible: true,
    fields: [
      {
        name: 'churn',
        type: 'number',
        value: { amount: 3.8, suffix: '%' },
        styles: { color: 'var(--sd-negative)' },
      },
      {
        name: 'churnTrend',
        type: 'trend',
        value: {
          delta: 0.9,
          direction: 'up',
          tone: 'negative',
          comparisonLabel: 'above 3.0% threshold',
        },
      },
    ],
  },
})`,...S.input.parameters?.docs?.source}}}})))()}w();export{x as ApiLatencyInvertedTrend,S as ChurnAlert,b as MonthlyRecurringRevenue,C as __namedExportsOrder};