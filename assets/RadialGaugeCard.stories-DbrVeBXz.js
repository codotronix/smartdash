import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,U as n,n as r,r as i}from"./iframe-DgX3CRxv.js";import{a,c as o,n as s,s as c,t as l}from"./BaseCard-B-VFXTs7.js";var u,d;function f(){return(f=e((()=>{n(),c(),s(),u=t(),d=e=>{let t=a(e.fields,`radial-chart`),n=a(e.fields,`text`);if(!t)return(0,u.jsx)(l,{...e,fields:[]});let{value:r,min:i=0,max:s=100,unit:c=`%`,label:d,thresholds:f}=t.value,p=s>i?(Math.min(s,Math.max(i,r))-i)/(s-i):0,m=`var(--sd-accent)`;if(f){let{warning:e,critical:t,invert:n}=f;m=n?r<=t?`var(--sd-negative)`:r<=e?`var(--sd-warning)`:`var(--sd-positive)`:r>=t?`var(--sd-negative)`:r>=e?`var(--sd-warning)`:`var(--sd-positive)`}let h=Math.PI*56,g=h*(1-p);return(0,u.jsx)(l,{...e,children:(0,u.jsxs)(`div`,{className:`flex flex-col items-center gap-2 pt-1`,style:o(t.styles),children:[(0,u.jsxs)(`div`,{className:`relative h-28 w-44`,children:[(0,u.jsxs)(`svg`,{viewBox:`0 0 140 82`,className:`h-full w-full overflow-visible`,children:[(0,u.jsx)(`path`,{d:`M 14 70 A 56 56 0 0 1 126 70`,fill:`none`,stroke:`var(--sd-bg-subtle)`,strokeWidth:`12`,strokeLinecap:`round`}),(0,u.jsx)(`path`,{d:`M 14 70 A 56 56 0 0 1 126 70`,fill:`none`,stroke:m,strokeWidth:`12`,strokeLinecap:`round`,strokeDasharray:h,strokeDashoffset:g,style:{transition:`stroke-dashoffset 400ms ease`}})]}),(0,u.jsxs)(`div`,{className:`absolute inset-x-0 bottom-1 flex flex-col items-center text-center`,children:[(0,u.jsxs)(`span`,{className:`text-2xl font-semibold text-[var(--sd-text-primary)] tabular-nums`,children:[r,(0,u.jsx)(`span`,{className:`text-sm font-medium text-[var(--sd-text-muted)]`,children:c})]}),(0,u.jsx)(`span`,{className:`text-xs text-[var(--sd-text-secondary)]`,children:d})]})]}),(0,u.jsxs)(`div`,{className:`flex w-full max-w-[176px] justify-between text-[11px] text-[var(--sd-text-muted)] tabular-nums`,children:[(0,u.jsxs)(`span`,{children:[i,c]}),(0,u.jsxs)(`span`,{children:[s,c]})]}),n&&(0,u.jsx)(`p`,{className:`mt-1 text-center text-xs text-[var(--sd-text-muted)]`,style:o(n.styles),children:n.value})]})})},d.__docgenInfo={description:``,methods:[],displayName:`RadialGaugeCard`,props:{id:{required:!1,tsType:{name:`string`},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`string`},description:``},isCollapsible:{required:!0,tsType:{name:`boolean`},description:``},defaultCollapsed:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``},error:{required:!1,tsType:{name:`string`},description:``},emptyMessage:{required:!1,tsType:{name:`string`},description:``},styles:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ [cssProperty: string]: string }`,signature:{properties:[{key:{name:`string`},value:{name:`string`,required:!0}}]}},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`union`,raw:`| ICardField<'radial-chart', IRadialChartFieldValue>
| ICardField<'text', string>`,elements:[{name:`ICardField`,elements:[{name:`literal`,value:`'radial-chart'`},{name:`IRadialChartFieldValue`}],raw:`ICardField<'radial-chart', IRadialChartFieldValue>`},{name:`ICardField`,elements:[{name:`literal`,value:`'text'`},{name:`string`}],raw:`ICardField<'text', string>`}]}],raw:`TField[]`},description:``}}}})))()}var p,m,h,g,_;function v(){return(v=e((()=>{r(),f(),p=t(),m=i.meta({component:d,parameters:{layout:`padded`},decorators:[e=>(0,p.jsx)(`div`,{className:`mx-auto max-w-xs`,children:(0,p.jsx)(e,{})})]}),h=m.story({args:{title:`SLA Uptime Compliance`,subtitle:`Rolling 30-day availability`,isCollapsible:!0,fields:[{name:`sla`,type:`radial-chart`,value:{value:99.94,min:95,max:100,unit:`%`,label:`Availability`,thresholds:{warning:99.5,critical:99,invert:!0}}},{name:`note`,type:`text`,value:`Target: 99.90% monthly SLA`}]}}),g=m.story({args:{title:`Cluster CPU Load`,subtitle:`prod-us-east-1`,isCollapsible:!1,fields:[{name:`cpu`,type:`radial-chart`,value:{value:82,min:0,max:100,unit:`%`,label:`Utilization`,thresholds:{warning:75,critical:90,invert:!1}}}]}}),_=[`SlaComplianceHealthy`,`CpuUtilizationWarning`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'SLA Uptime Compliance',
    subtitle: 'Rolling 30-day availability',
    isCollapsible: true,
    fields: [
      {
        name: 'sla',
        type: 'radial-chart',
        value: {
          value: 99.94,
          min: 95,
          max: 100,
          unit: '%',
          label: 'Availability',
          thresholds: { warning: 99.5, critical: 99.0, invert: true },
        },
      },
      {
        name: 'note',
        type: 'text',
        value: 'Target: 99.90% monthly SLA',
      },
    ],
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Cluster CPU Load',
    subtitle: 'prod-us-east-1',
    isCollapsible: false,
    fields: [
      {
        name: 'cpu',
        type: 'radial-chart',
        value: {
          value: 82,
          min: 0,
          max: 100,
          unit: '%',
          label: 'Utilization',
          thresholds: { warning: 75, critical: 90, invert: false },
        },
      },
    ],
  },
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{g as CpuUtilizationWarning,h as SlaComplianceHealthy,_ as __namedExportsOrder};