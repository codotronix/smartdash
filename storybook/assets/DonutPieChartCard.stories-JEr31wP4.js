import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-B_35p2Dp.js";import{n as o,t as s}from"./DonutPieChartCard-mZq4ZM8u.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),i(),o(),c=n(),r(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=a.meta({component:s,parameters:{layout:`padded`},decorators:[e=>(0,c.jsx)(`div`,{className:`mx-auto max-w-lg`,children:(0,c.jsx)(e,{})})]}),d=u.story({args:{title:`Sessions by Device`,subtitle:`Last 30 days`,isCollapsible:!0,fields:[{name:`devices`,type:`donut-chart`,value:{variant:`donut`,centerValue:`128.4K`,centerLabel:`Sessions`,segments:[{name:`Desktop`,value:74200,formattedValue:`74.2K`},{name:`Mobile`,value:42100,formattedValue:`42.1K`},{name:`Tablet`,value:8900,formattedValue:`8.9K`},{name:`Other`,value:3200,formattedValue:`3.2K`}]}}]}}),f=u.story({args:{title:`Cloud Infrastructure Spend`,subtitle:`Monthly cost allocation`,badge:`Pie`,isCollapsible:!1,fields:[{name:`cloudSpend`,type:`donut-chart`,value:{variant:`pie`,segments:[{name:`Compute (EKS)`,value:18400,formattedValue:`$18,400`},{name:`Database (RDS)`,value:9200,formattedValue:`$9,200`},{name:`Storage & CDN`,value:4100,formattedValue:`$4,100`},{name:`Observability`,value:2600,formattedValue:`$2,600`}]}}]}}),p=u.story({args:{title:`Revenue by Channel`,subtitle:`30-day attribution`,isCollapsible:!0,fields:[{name:`channelDonut`,type:`donut-chart`,value:{variant:`donut`,centerValue:`$18.42M`,centerLabel:`Total Sales`,segments:[{name:`Flagship & Regional POS`,value:1142e4,formattedValue:`$11.42M`},{name:`iOS & Android App`,value:442e4,formattedValue:`$4.42M`},{name:`Desktop Web`,value:184e4,formattedValue:`$1.84M`},{name:`Click & Collect`,value:74e4,formattedValue:`$0.74M`}]}}]},play:async({canvas:e})=>{let t=await e.findByText(`62.0%`);l(t).toBeVisible();let n=t.closest(`article`)??t.parentElement;n&&l(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth+1)}}),m=[`TrafficByDevice`,`CloudSpendPie`,`RevenueByChannelLongLabels`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Sessions by Device',
    subtitle: 'Last 30 days',
    isCollapsible: true,
    fields: [
      {
        name: 'devices',
        type: 'donut-chart',
        value: {
          variant: 'donut',
          centerValue: '128.4K',
          centerLabel: 'Sessions',
          segments: [
            { name: 'Desktop', value: 74200, formattedValue: '74.2K' },
            { name: 'Mobile', value: 42100, formattedValue: '42.1K' },
            { name: 'Tablet', value: 8900, formattedValue: '8.9K' },
            { name: 'Other', value: 3200, formattedValue: '3.2K' },
          ],
        },
      },
    ],
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Cloud Infrastructure Spend',
    subtitle: 'Monthly cost allocation',
    badge: 'Pie',
    isCollapsible: false,
    fields: [
      {
        name: 'cloudSpend',
        type: 'donut-chart',
        value: {
          variant: 'pie',
          segments: [
            { name: 'Compute (EKS)', value: 18400, formattedValue: '$18,400' },
            { name: 'Database (RDS)', value: 9200, formattedValue: '$9,200' },
            { name: 'Storage & CDN', value: 4100, formattedValue: '$4,100' },
            { name: 'Observability', value: 2600, formattedValue: '$2,600' },
          ],
        },
      },
    ],
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Revenue by Channel',
    subtitle: '30-day attribution',
    isCollapsible: true,
    fields: [
      {
        name: 'channelDonut',
        type: 'donut-chart',
        value: {
          variant: 'donut',
          centerValue: '$18.42M',
          centerLabel: 'Total Sales',
          segments: [
            { name: 'Flagship & Regional POS', value: 11420000, formattedValue: '$11.42M' },
            { name: 'iOS & Android App', value: 4420000, formattedValue: '$4.42M' },
            { name: 'Desktop Web', value: 1840000, formattedValue: '$1.84M' },
            { name: 'Click & Collect', value: 740000, formattedValue: '$0.74M' },
          ],
        },
      },
    ],
  },
  play: async ({ canvas }) => {
    const pct = await canvas.findByText('62.0%');
    expect(pct).toBeVisible();
    const card = pct.closest('article') ?? pct.parentElement;
    if (card) {
      expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth + 1);
    }
  },
})`,...p.input.parameters?.docs?.source}}}})))()}h();export{f as CloudSpendPie,p as RevenueByChannelLongLabels,d as TrafficByDevice,m as __namedExportsOrder};