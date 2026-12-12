import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,U as n,n as r,r as i}from"./iframe-DgX3CRxv.js";import{a,c as o,i as s,n as c,s as l,t as u}from"./BaseCard-B-VFXTs7.js";var d,f;function p(){return(p=e((()=>{n(),l(),c(),d=t(),f=e=>{let t=a(e.fields,`activity-feed`);if(!t)return(0,d.jsx)(u,{...e,fields:[]});let{events:n}=t.value;return(0,d.jsx)(u,{...e,children:(0,d.jsx)(`ol`,{className:`relative space-y-4 border-l border-[var(--sd-border)] pl-4`,style:o(t.styles),children:n.map(e=>{let t=s[e.tone??`info`];return(0,d.jsxs)(`li`,{className:`relative`,children:[(0,d.jsx)(`span`,{className:`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[var(--sd-bg-card)] ${t.dot}`}),(0,d.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,d.jsxs)(`p`,{className:`text-xs text-[var(--sd-text-primary)]`,children:[(0,d.jsx)(`span`,{className:`font-semibold`,children:e.actor}),` `,(0,d.jsx)(`span`,{className:`text-[var(--sd-text-secondary)]`,children:e.action}),e.target&&(0,d.jsxs)(d.Fragment,{children:[` `,(0,d.jsx)(`span`,{className:`font-medium text-[var(--sd-text-primary)]`,children:e.target})]})]}),(0,d.jsx)(`time`,{className:`shrink-0 text-[11px] text-[var(--sd-text-muted)] tabular-nums`,children:e.timestamp})]})]},e.id)})})})},f.__docgenInfo={description:``,methods:[],displayName:`ActivityFeedCard`,props:{id:{required:!1,tsType:{name:`string`},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`string`},description:``},isCollapsible:{required:!0,tsType:{name:`boolean`},description:``},defaultCollapsed:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``},error:{required:!1,tsType:{name:`string`},description:``},emptyMessage:{required:!1,tsType:{name:`string`},description:``},styles:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ [cssProperty: string]: string }`,signature:{properties:[{key:{name:`string`},value:{name:`string`,required:!0}}]}},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`ICardField`}],raw:`TField[]`},description:``}}}})))()}var m,h,g,_;function v(){return(v=e((()=>{r(),p(),m=t(),h=i.meta({component:f,parameters:{layout:`padded`},decorators:[e=>(0,m.jsx)(`div`,{className:`mx-auto max-w-lg`,children:(0,m.jsx)(e,{})})]}),g=h.story({args:{title:`Workspace Activity`,subtitle:`Recent deployments & billing alerts`,isCollapsible:!0,fields:[{name:`events`,type:`activity-feed`,value:{events:[{id:`1`,actor:`CI/CD Pipeline`,action:`promoted release`,target:`v2.14.0 to production`,timestamp:`4m ago`,tone:`positive`},{id:`2`,actor:`Anomaly Detector`,action:`flagged latency spike in`,target:`eu-central-1`,timestamp:`22m ago`,tone:`warning`},{id:`3`,actor:`Maya Lin`,action:`updated retention policy for`,target:`Raw Events`,timestamp:`1h ago`,tone:`info`},{id:`4`,actor:`Stripe Webhook`,action:`reported failed invoice for`,target:`Cobalt Systems`,timestamp:`3h ago`,tone:`negative`}]}}]}}),_=[`DeploymentAndAuditLog`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Workspace Activity',
    subtitle: 'Recent deployments & billing alerts',
    isCollapsible: true,
    fields: [
      {
        name: 'events',
        type: 'activity-feed',
        value: {
          events: [
            {
              id: '1',
              actor: 'CI/CD Pipeline',
              action: 'promoted release',
              target: 'v2.14.0 to production',
              timestamp: '4m ago',
              tone: 'positive',
            },
            {
              id: '2',
              actor: 'Anomaly Detector',
              action: 'flagged latency spike in',
              target: 'eu-central-1',
              timestamp: '22m ago',
              tone: 'warning',
            },
            {
              id: '3',
              actor: 'Maya Lin',
              action: 'updated retention policy for',
              target: 'Raw Events',
              timestamp: '1h ago',
              tone: 'info',
            },
            {
              id: '4',
              actor: 'Stripe Webhook',
              action: 'reported failed invoice for',
              target: 'Cobalt Systems',
              timestamp: '3h ago',
              tone: 'negative',
            },
          ],
        },
      },
    ],
  },
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{g as DeploymentAndAuditLog,_ as __namedExportsOrder};