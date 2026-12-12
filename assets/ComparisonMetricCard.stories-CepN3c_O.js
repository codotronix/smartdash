import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,U as n,n as r,r as i}from"./iframe-DgX3CRxv.js";import{a,c as o,n as s,o as c,s as l,t as u}from"./BaseCard-B-VFXTs7.js";import{n as d,t as f}from"./TrendBadge-DkIMK2PM.js";var p,m;function h(){return(h=e((()=>{n(),l(),s(),d(),p=t(),m=e=>{let t=e.fields.filter(e=>e.type===`number`),n=t[0],r=t[1],i=a(e.fields,`trend`),s=a(e.fields,`text`),l=e=>e?e.value.formatted??c(e.value.amount,{prefix:e.value.prefix,suffix:e.value.suffix}):`—`;return(0,p.jsx)(u,{...e,children:(0,p.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,p.jsxs)(`div`,{className:`grid grid-cols-2 divide-x divide-[var(--sd-border)] rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]/40`,children:[(0,p.jsxs)(`div`,{className:`p-3.5`,style:o(n?.styles),children:[(0,p.jsx)(`span`,{className:`text-xs font-medium text-[var(--sd-text-muted)]`,children:n?.value.label??`Current Period`}),(0,p.jsx)(`div`,{className:`mt-1 text-xl font-semibold text-[var(--sd-text-primary)] tabular-nums sm:text-2xl`,children:l(n)})]}),(0,p.jsxs)(`div`,{className:`p-3.5`,style:o(r?.styles),children:[(0,p.jsx)(`span`,{className:`text-xs font-medium text-[var(--sd-text-muted)]`,children:r?.value.label??`Previous Period`}),(0,p.jsx)(`div`,{className:`mt-1 text-xl font-semibold text-[var(--sd-text-secondary)] tabular-nums sm:text-2xl`,children:l(r)})]})]}),(0,p.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[i&&(0,p.jsx)(f,{trend:i.value,styles:i.styles}),s&&(0,p.jsx)(`span`,{className:`text-xs text-[var(--sd-text-muted)]`,style:o(s.styles),children:s.value})]})]})})},m.__docgenInfo={description:``,methods:[],displayName:`ComparisonMetricCard`,props:{id:{required:!1,tsType:{name:`string`},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`string`},description:``},isCollapsible:{required:!0,tsType:{name:`boolean`},description:``},defaultCollapsed:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``},error:{required:!1,tsType:{name:`string`},description:``},emptyMessage:{required:!1,tsType:{name:`string`},description:``},styles:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ [cssProperty: string]: string }`,signature:{properties:[{key:{name:`string`},value:{name:`string`,required:!0}}]}},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`union`,raw:`| ICardField<'number', INumberFieldValue>
| ICardField<'trend', ITrendFieldValue>
| ICardField<'text', string>`,elements:[{name:`ICardField`,elements:[{name:`literal`,value:`'number'`},{name:`INumberFieldValue`}],raw:`ICardField<'number', INumberFieldValue>`},{name:`ICardField`,elements:[{name:`literal`,value:`'trend'`},{name:`ITrendFieldValue`}],raw:`ICardField<'trend', ITrendFieldValue>`},{name:`ICardField`,elements:[{name:`literal`,value:`'text'`},{name:`string`}],raw:`ICardField<'text', string>`}]}],raw:`TField[]`},description:``}}}})))()}var g,_,v,y,b;function x(){return(x=e((()=>{r(),h(),g=t(),_=i.meta({component:m,parameters:{layout:`padded`},decorators:[e=>(0,g.jsx)(`div`,{className:`mx-auto max-w-md`,children:(0,g.jsx)(e,{})})]}),v=_.story({args:{title:`Weekly Active Users`,subtitle:`This week vs. prior week`,badge:`PoP`,isCollapsible:!0,fields:[{name:`current`,type:`number`,value:{label:`This Week`,amount:48920,formatted:`48,920`}},{name:`previous`,type:`number`,value:{label:`Last Week`,amount:42150,formatted:`42,150`}},{name:`variance`,type:`trend`,value:{delta:16.06,direction:`up`,tone:`positive`,comparisonLabel:`+6,770 net users`}}]}}),y=_.story({args:{title:`Checkout Conversion (Experiment #42)`,subtitle:`Single-page vs. multi-step flow`,badge:`99% sig.`,isCollapsible:!1,fields:[{name:`variantB`,type:`number`,value:{label:`Variant B (New)`,amount:4.85,suffix:`%`}},{name:`control`,type:`number`,value:{label:`Control (A)`,amount:4.12,suffix:`%`}},{name:`lift`,type:`trend`,value:{delta:17.7,direction:`up`,tone:`positive`,comparisonLabel:`relative lift`}},{name:`sample`,type:`text`,value:`n = 24,500 sessions`}]}}),b=[`PeriodOverPeriod`,`AbExperimentVariant`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...y.input.parameters?.docs?.source}}}})))()}x();export{y as AbExperimentVariant,v as PeriodOverPeriod,b as __namedExportsOrder};