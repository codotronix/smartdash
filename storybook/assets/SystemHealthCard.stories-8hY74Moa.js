import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-B_35p2Dp.js";import{n as i,t as a}from"./SystemHealthCard-DpVDF4Tl.js";var o,s,c,l;function u(){return(u=e((()=>{n(),i(),o=t(),s=r.meta({component:a,parameters:{layout:`padded`},decorators:[e=>(0,o.jsx)(`div`,{className:`mx-auto max-w-lg`,children:(0,o.jsx)(e,{})})]}),c=s.story({args:{title:`Core Infrastructure Health`,subtitle:`Live uptime & p95 latency`,badge:`4/5 Healthy`,isCollapsible:!0,fields:[{name:`services`,type:`health-status`,value:{services:[{id:`1`,name:`Ingestion API Gateway`,region:`us-east-1`,status:`operational`,uptimePercent:99.99,latencyMs:38},{id:`2`,name:`ClickHouse Query Engine`,region:`us-east-1`,status:`operational`,uptimePercent:99.95,latencyMs:112},{id:`3`,name:`Webhook Dispatcher`,region:`eu-central-1`,status:`degraded`,uptimePercent:98.4,latencyMs:420},{id:`4`,name:`Auth & SSO Service`,region:`global`,status:`operational`,uptimePercent:100,latencyMs:24}]}}]}}),l=[`ClusterServicesStatus`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...c.input.parameters?.docs?.source}}}})))()}u();export{c as ClusterServicesStatus,l as __namedExportsOrder};