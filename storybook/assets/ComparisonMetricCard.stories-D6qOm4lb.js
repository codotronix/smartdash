import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-hjuBg-Yi.js";import{n as i,t as a}from"./ComparisonMetricCard-C0wlrfSj.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),i(),o=t(),s=r.meta({component:a,parameters:{layout:`padded`},decorators:[e=>(0,o.jsx)(`div`,{className:`mx-auto max-w-md`,children:(0,o.jsx)(e,{})})]}),c=s.story({args:{title:`Weekly Active Users`,subtitle:`This week vs. prior week`,badge:`PoP`,isCollapsible:!0,fields:[{name:`current`,type:`number`,value:{label:`This Week`,amount:48920,formatted:`48,920`}},{name:`previous`,type:`number`,value:{label:`Last Week`,amount:42150,formatted:`42,150`}},{name:`variance`,type:`trend`,value:{delta:16.06,direction:`up`,tone:`positive`,comparisonLabel:`+6,770 net users`}}]}}),l=s.story({args:{title:`Checkout Conversion (Experiment #42)`,subtitle:`Single-page vs. multi-step flow`,badge:`99% sig.`,isCollapsible:!1,fields:[{name:`variantB`,type:`number`,value:{label:`Variant B (New)`,amount:4.85,suffix:`%`}},{name:`control`,type:`number`,value:{label:`Control (A)`,amount:4.12,suffix:`%`}},{name:`lift`,type:`trend`,value:{delta:17.7,direction:`up`,tone:`positive`,comparisonLabel:`relative lift`}},{name:`sample`,type:`text`,value:`n = 24,500 sessions`}]}}),u=[`PeriodOverPeriod`,`AbExperimentVariant`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Weekly Active Users',
    subtitle: 'This week vs. prior week',
    badge: 'PoP',
    isCollapsible: true,
    fields: [
      {
        name: 'current',
        type: 'number',
        value: { label: 'This Week', amount: 48920, formatted: '48,920' },
      },
      {
        name: 'previous',
        type: 'number',
        value: { label: 'Last Week', amount: 42150, formatted: '42,150' },
      },
      {
        name: 'variance',
        type: 'trend',
        value: {
          delta: 16.06,
          direction: 'up',
          tone: 'positive',
          comparisonLabel: '+6,770 net users',
        },
      },
    ],
  },
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Checkout Conversion (Experiment #42)',
    subtitle: 'Single-page vs. multi-step flow',
    badge: '99% sig.',
    isCollapsible: false,
    fields: [
      {
        name: 'variantB',
        type: 'number',
        value: { label: 'Variant B (New)', amount: 4.85, suffix: '%' },
      },
      {
        name: 'control',
        type: 'number',
        value: { label: 'Control (A)', amount: 4.12, suffix: '%' },
      },
      {
        name: 'lift',
        type: 'trend',
        value: {
          delta: 17.7,
          direction: 'up',
          tone: 'positive',
          comparisonLabel: 'relative lift',
        },
      },
      {
        name: 'sample',
        type: 'text',
        value: 'n = 24,500 sessions',
      },
    ],
  },
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{l as AbExperimentVariant,c as PeriodOverPeriod,u as __namedExportsOrder};