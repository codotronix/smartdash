import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,n,r}from"./iframe-CUdzG4P-.js";import{n as i,t as a}from"./ProgressGoalCard-CwH2NXoK.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),i(),o=t(),s=r.meta({component:a,parameters:{layout:`padded`},decorators:[e=>(0,o.jsx)(`div`,{className:`mx-auto max-w-md`,children:(0,o.jsx)(e,{})})]}),c=s.story({args:{title:`Q4 Enterprise Pipeline Goal`,subtitle:`Closed-won ARR against quarterly target`,badge:`78% of quarter elapsed`,isCollapsible:!0,fields:[{name:`quota`,type:`progress`,value:{current:845e3,target:1e6,formattedCurrent:`$845K`,formattedTarget:`$1.00M`,statusLabel:`On track (+6.5% ahead of pace)`,tone:`positive`}},{name:`daysLeft`,type:`text`,value:`19 days remaining`}]}}),l=s.story({args:{title:`Data Warehouse Storage`,subtitle:`Allocated cluster capacity`,isCollapsible:!1,fields:[{name:`storage`,type:`progress`,value:{current:8.7,target:10,unit:`TB`,statusLabel:`Approaching capacity`,tone:`warning`}},{name:`forecast`,type:`text`,value:`Auto-scale triggers at 90%`}]}}),u=[`QuarterlySalesQuota`,`StorageUsageWarning`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Q4 Enterprise Pipeline Goal',
    subtitle: 'Closed-won ARR against quarterly target',
    badge: '78% of quarter elapsed',
    isCollapsible: true,
    fields: [
      {
        name: 'quota',
        type: 'progress',
        value: {
          current: 845000,
          target: 1000000,
          formattedCurrent: '$845K',
          formattedTarget: '$1.00M',
          statusLabel: 'On track (+6.5% ahead of pace)',
          tone: 'positive',
        },
      },
      {
        name: 'daysLeft',
        type: 'text',
        value: '19 days remaining',
      },
    ],
  },
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Data Warehouse Storage',
    subtitle: 'Allocated cluster capacity',
    isCollapsible: false,
    fields: [
      {
        name: 'storage',
        type: 'progress',
        value: {
          current: 8.7,
          target: 10,
          unit: 'TB',
          statusLabel: 'Approaching capacity',
          tone: 'warning',
        },
      },
      {
        name: 'forecast',
        type: 'text',
        value: 'Auto-scale triggers at 90%',
      },
    ],
  },
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{c as QuarterlySalesQuota,l as StorageUsageWarning,u as __namedExportsOrder};