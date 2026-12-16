import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-5sH_PqQe.js";import{n as i,t as a}from"./BarChartCard-GGmMNZdI.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),i(),o=t(),s=r.meta({component:a,parameters:{layout:`padded`},decorators:[e=>(0,o.jsx)(`div`,{className:`mx-auto max-w-2xl`,children:(0,o.jsx)(e,{})})]}),c=s.story({args:{title:`Monthly Revenue by Plan Tier`,subtitle:`Stacked recurring revenue ($K)`,badge:`H2`,isCollapsible:!0,fields:[{name:`totalH2`,type:`number`,value:{amount:642,prefix:`$`,suffix:`K`}},{name:`revenueBars`,type:`bar-chart`,value:{layout:`vertical`,mode:`stacked`,yAxisUnit:`K`,series:[{key:`enterprise`,label:`Enterprise`},{key:`pro`,label:`Pro`},{key:`starter`,label:`Starter`}],data:[{label:`Jul`,enterprise:52,pro:28,starter:12},{label:`Aug`,enterprise:58,pro:31,starter:13},{label:`Sep`,enterprise:64,pro:33,starter:14},{label:`Oct`,enterprise:71,pro:35,starter:14},{label:`Nov`,enterprise:78,pro:38,starter:15},{label:`Dec`,enterprise:86,pro:41,starter:16}]}}]}}),l=s.story({args:{title:`Acquisition Cost vs. Signups by Channel`,subtitle:`Grouped horizontal comparison`,isCollapsible:!1,fields:[{name:`channelBars`,type:`bar-chart`,value:{layout:`horizontal`,mode:`grouped`,series:[{key:`signups`,label:`Signups`},{key:`qualified`,label:`Qualified Leads`}],data:[{label:`Organic Search`,signups:1420,qualified:680},{label:`Paid Social`,signups:980,qualified:340},{label:`Referral`,signups:640,qualified:410},{label:`Direct`,signups:510,qualified:290}]}}]}}),u=[`StackedRevenueByTier`,`HorizontalChannelSpend`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Monthly Revenue by Plan Tier',
    subtitle: 'Stacked recurring revenue ($K)',
    badge: 'H2',
    isCollapsible: true,
    fields: [
      {
        name: 'totalH2',
        type: 'number',
        value: { amount: 642, prefix: '$', suffix: 'K' },
      },
      {
        name: 'revenueBars',
        type: 'bar-chart',
        value: {
          layout: 'vertical',
          mode: 'stacked',
          yAxisUnit: 'K',
          series: [
            { key: 'enterprise', label: 'Enterprise' },
            { key: 'pro', label: 'Pro' },
            { key: 'starter', label: 'Starter' },
          ],
          data: [
            { label: 'Jul', enterprise: 52, pro: 28, starter: 12 },
            { label: 'Aug', enterprise: 58, pro: 31, starter: 13 },
            { label: 'Sep', enterprise: 64, pro: 33, starter: 14 },
            { label: 'Oct', enterprise: 71, pro: 35, starter: 14 },
            { label: 'Nov', enterprise: 78, pro: 38, starter: 15 },
            { label: 'Dec', enterprise: 86, pro: 41, starter: 16 },
          ],
        },
      },
    ],
  },
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Acquisition Cost vs. Signups by Channel',
    subtitle: 'Grouped horizontal comparison',
    isCollapsible: false,
    fields: [
      {
        name: 'channelBars',
        type: 'bar-chart',
        value: {
          layout: 'horizontal',
          mode: 'grouped',
          series: [
            { key: 'signups', label: 'Signups' },
            { key: 'qualified', label: 'Qualified Leads' },
          ],
          data: [
            { label: 'Organic Search', signups: 1420, qualified: 680 },
            { label: 'Paid Social', signups: 980, qualified: 340 },
            { label: 'Referral', signups: 640, qualified: 410 },
            { label: 'Direct', signups: 510, qualified: 290 },
          ],
        },
      },
    ],
  },
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{l as HorizontalChannelSpend,c as StackedRevenueByTier,u as __namedExportsOrder};