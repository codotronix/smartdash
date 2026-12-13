import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-DYHrijjd.js";import{n as i,t as a}from"./RadialGaugeCard-BN6EuX8Z.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),i(),o=t(),s=r.meta({component:a,parameters:{layout:`padded`},decorators:[e=>(0,o.jsx)(`div`,{className:`mx-auto max-w-xs`,children:(0,o.jsx)(e,{})})]}),c=s.story({args:{title:`SLA Uptime Compliance`,subtitle:`Rolling 30-day availability`,isCollapsible:!0,fields:[{name:`sla`,type:`radial-chart`,value:{value:99.94,min:95,max:100,unit:`%`,label:`Availability`,thresholds:{warning:99.5,critical:99,invert:!0}}},{name:`note`,type:`text`,value:`Target: 99.90% monthly SLA`}]}}),l=s.story({args:{title:`Cluster CPU Load`,subtitle:`prod-us-east-1`,isCollapsible:!1,fields:[{name:`cpu`,type:`radial-chart`,value:{value:82,min:0,max:100,unit:`%`,label:`Utilization`,thresholds:{warning:75,critical:90,invert:!1}}}]}}),u=[`SlaComplianceHealthy`,`CpuUtilizationWarning`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{l as CpuUtilizationWarning,c as SlaComplianceHealthy,u as __namedExportsOrder};