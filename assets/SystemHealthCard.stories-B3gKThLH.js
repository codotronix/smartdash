import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,U as n,n as r,r as i}from"./iframe-DgX3CRxv.js";import{a,c as o,i as s,n as c,s as l,t as u}from"./BaseCard-B-VFXTs7.js";var d,f,p;function m(){return(m=e((()=>{n(),l(),c(),d=t(),f={operational:{label:`Operational`,tone:`positive`},degraded:{label:`Degraded`,tone:`warning`},outage:{label:`Outage`,tone:`negative`}},p=e=>{let t=a(e.fields,`health-status`);if(!t)return(0,d.jsx)(u,{...e,fields:[]});let{services:n}=t.value;return(0,d.jsx)(u,{...e,children:(0,d.jsx)(`div`,{className:`divide-y divide-[var(--sd-border)]`,style:o(t.styles),children:n.map(e=>{let t=f[e.status],n=s[t.tone];return(0,d.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0`,children:[(0,d.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,d.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,d.jsx)(`span`,{className:`h-2 w-2 shrink-0 rounded-full ${n.dot}`}),(0,d.jsx)(`span`,{className:`truncate text-xs font-medium text-[var(--sd-text-primary)] sm:text-sm`,children:e.name})]}),e.region&&(0,d.jsx)(`p`,{className:`pl-4 text-[11px] text-[var(--sd-text-muted)]`,children:e.region})]}),(0,d.jsxs)(`div`,{className:`flex items-center gap-3 text-xs tabular-nums`,children:[(0,d.jsxs)(`span`,{className:`text-[var(--sd-text-secondary)]`,children:[e.uptimePercent.toFixed(2),`%`]}),(0,d.jsxs)(`span`,{className:`w-14 text-right text-[var(--sd-text-muted)]`,children:[e.latencyMs,` ms`]}),(0,d.jsx)(`span`,{className:`rounded-md px-2 py-0.5 text-[11px] font-medium ${n.bg} ${n.text}`,children:t.label})]})]},e.id)})})})},p.__docgenInfo={description:``,methods:[],displayName:`SystemHealthCard`,props:{id:{required:!1,tsType:{name:`string`},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`string`},description:``},isCollapsible:{required:!0,tsType:{name:`boolean`},description:``},defaultCollapsed:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``},error:{required:!1,tsType:{name:`string`},description:``},emptyMessage:{required:!1,tsType:{name:`string`},description:``},styles:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ [cssProperty: string]: string }`,signature:{properties:[{key:{name:`string`},value:{name:`string`,required:!0}}]}},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`ICardField`}],raw:`TField[]`},description:``}}}})))()}var h,g,_,v;function y(){return(y=e((()=>{r(),m(),h=t(),g=i.meta({component:p,parameters:{layout:`padded`},decorators:[e=>(0,h.jsx)(`div`,{className:`mx-auto max-w-lg`,children:(0,h.jsx)(e,{})})]}),_=g.story({args:{title:`Core Infrastructure Health`,subtitle:`Live uptime & p95 latency`,badge:`4/5 Healthy`,isCollapsible:!0,fields:[{name:`services`,type:`health-status`,value:{services:[{id:`1`,name:`Ingestion API Gateway`,region:`us-east-1`,status:`operational`,uptimePercent:99.99,latencyMs:38},{id:`2`,name:`ClickHouse Query Engine`,region:`us-east-1`,status:`operational`,uptimePercent:99.95,latencyMs:112},{id:`3`,name:`Webhook Dispatcher`,region:`eu-central-1`,status:`degraded`,uptimePercent:98.4,latencyMs:420},{id:`4`,name:`Auth & SSO Service`,region:`global`,status:`operational`,uptimePercent:100,latencyMs:24}]}}]}}),v=[`ClusterServicesStatus`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Core Infrastructure Health',
    subtitle: 'Live uptime & p95 latency',
    badge: '4/5 Healthy',
    isCollapsible: true,
    fields: [
      {
        name: 'services',
        type: 'health-status',
        value: {
          services: [
            {
              id: '1',
              name: 'Ingestion API Gateway',
              region: 'us-east-1',
              status: 'operational',
              uptimePercent: 99.99,
              latencyMs: 38,
            },
            {
              id: '2',
              name: 'ClickHouse Query Engine',
              region: 'us-east-1',
              status: 'operational',
              uptimePercent: 99.95,
              latencyMs: 112,
            },
            {
              id: '3',
              name: 'Webhook Dispatcher',
              region: 'eu-central-1',
              status: 'degraded',
              uptimePercent: 98.4,
              latencyMs: 420,
            },
            {
              id: '4',
              name: 'Auth & SSO Service',
              region: 'global',
              status: 'operational',
              uptimePercent: 100.0,
              latencyMs: 24,
            },
          ],
        },
      },
    ],
  },
})`,..._.input.parameters?.docs?.source}}}})))()}y();export{_ as ClusterServicesStatus,v as __namedExportsOrder};