import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-C_m1nA5R.js";import{n as i,t as a}from"./DonutPieChartCard-DBVvg0rI.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),i(),o=t(),s=r.meta({component:a,parameters:{layout:`padded`},decorators:[e=>(0,o.jsx)(`div`,{className:`mx-auto max-w-lg`,children:(0,o.jsx)(e,{})})]}),c=s.story({args:{title:`Sessions by Device`,subtitle:`Last 30 days`,isCollapsible:!0,fields:[{name:`devices`,type:`donut-chart`,value:{variant:`donut`,centerValue:`128.4K`,centerLabel:`Sessions`,segments:[{name:`Desktop`,value:74200,formattedValue:`74.2K`},{name:`Mobile`,value:42100,formattedValue:`42.1K`},{name:`Tablet`,value:8900,formattedValue:`8.9K`},{name:`Other`,value:3200,formattedValue:`3.2K`}]}}]}}),l=s.story({args:{title:`Cloud Infrastructure Spend`,subtitle:`Monthly cost allocation`,badge:`Pie`,isCollapsible:!1,fields:[{name:`cloudSpend`,type:`donut-chart`,value:{variant:`pie`,segments:[{name:`Compute (EKS)`,value:18400,formattedValue:`$18,400`},{name:`Database (RDS)`,value:9200,formattedValue:`$9,200`},{name:`Storage & CDN`,value:4100,formattedValue:`$4,100`},{name:`Observability`,value:2600,formattedValue:`$2,600`}]}}]}}),u=[`TrafficByDevice`,`CloudSpendPie`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{l as CloudSpendPie,c as TrafficByDevice,u as __namedExportsOrder};