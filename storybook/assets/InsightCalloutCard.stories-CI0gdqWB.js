import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-5sH_PqQe.js";import{n as o,t as s}from"./InsightCalloutCard-y_y_oY-W.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),i(),o(),c=n(),r(),{expect:l,fn:u}=__STORYBOOK_MODULE_TEST__,d=a.meta({component:s,parameters:{layout:`padded`},decorators:[e=>(0,c.jsx)(`div`,{className:`mx-auto max-w-lg`,children:(0,c.jsx)(e,{})})]}),f=d.story({args:{title:`Automated Insight`,subtitle:`Detected 15 minutes ago`,badge:`Smart Alert`,isCollapsible:!0,onAction:u(),fields:[{name:`insight`,type:`insight`,value:{severity:`warning`,headline:`Mobile Safari checkout drop-off increased`,description:`Step 3 payment validation errors rose by 34% on iOS 18 Safari after the 14:20 UTC deployment.`,metricImpact:`-4.2% conv.`,actionLabel:`Inspect Error Logs`}}]},play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`button`,{name:/inspect error logs/i});await n.click(r),await l(e.onAction).toHaveBeenCalledTimes(1)}}),p=d.story({args:{title:`Revenue Signal`,isCollapsible:!1,onAction:u(),fields:[{name:`insight`,type:`insight`,value:{severity:`positive`,headline:`14 Pro workspaces exceeded seat quota`,description:`Accounts hitting 95%+ seat utilization this week have a 3.1x higher Enterprise upgrade rate.`,metricImpact:`+$28K ARR potential`,actionLabel:`View Upgrade Candidates`}}]}}),m=[`ConversionAnomalyWarning`,`GrowthOpportunity`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Automated Insight',
    subtitle: 'Detected 15 minutes ago',
    badge: 'Smart Alert',
    isCollapsible: true,
    onAction: fn(),
    fields: [
      {
        name: 'insight',
        type: 'insight',
        value: {
          severity: 'warning',
          headline: 'Mobile Safari checkout drop-off increased',
          description:
            'Step 3 payment validation errors rose by 34% on iOS 18 Safari after the 14:20 UTC deployment.',
          metricImpact: '-4.2% conv.',
          actionLabel: 'Inspect Error Logs',
        },
      },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    const btn = canvas.getByRole('button', { name: /inspect error logs/i });
    await userEvent.click(btn);
    await expect(args.onAction).toHaveBeenCalledTimes(1);
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Revenue Signal',
    isCollapsible: false,
    onAction: fn(),
    fields: [
      {
        name: 'insight',
        type: 'insight',
        value: {
          severity: 'positive',
          headline: '14 Pro workspaces exceeded seat quota',
          description:
            'Accounts hitting 95%+ seat utilization this week have a 3.1x higher Enterprise upgrade rate.',
          metricImpact: '+$28K ARR potential',
          actionLabel: 'View Upgrade Candidates',
        },
      },
    ],
  },
})`,...p.input.parameters?.docs?.source}}}})))()}h();export{f as ConversionAnomalyWarning,p as GrowthOpportunity,m as __namedExportsOrder};