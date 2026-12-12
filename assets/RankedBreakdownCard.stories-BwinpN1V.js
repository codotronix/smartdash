import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,U as n,n as r,r as i}from"./iframe-DgX3CRxv.js";import{a,c as o,n as s,o as c,r as l,s as u,t as d}from"./BaseCard-B-VFXTs7.js";var f,p;function m(){return(m=e((()=>{n(),u(),s(),f=t(),p=e=>{let t=a(e.fields,`ranked-list`);if(!t)return(0,f.jsx)(d,{...e,fields:[]});let{items:n,totalLabel:r}=t.value;return(0,f.jsx)(d,{...e,children:(0,f.jsxs)(`div`,{className:`space-y-3`,style:o(t.styles),children:[n.map((e,t)=>{let n=e.color??l[t%l.length],r=Math.min(100,Math.max(0,e.percentage));return(0,f.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,f.jsxs)(`div`,{className:`flex items-center justify-between gap-2 text-xs`,children:[(0,f.jsx)(`span`,{className:`truncate font-medium text-[var(--sd-text-primary)]`,children:e.label}),(0,f.jsxs)(`span`,{className:`shrink-0 text-[var(--sd-text-secondary)] tabular-nums`,children:[(0,f.jsx)(`strong`,{className:`font-semibold text-[var(--sd-text-primary)]`,children:e.formattedCount??c(e.count)}),` `,(0,f.jsxs)(`span`,{className:`text-[var(--sd-text-muted)]`,children:[`(`,r.toFixed(1),`%)`]})]})]}),(0,f.jsx)(`div`,{className:`h-2 w-full overflow-hidden rounded-full bg-[var(--sd-bg-subtle)]`,children:(0,f.jsx)(`div`,{className:`h-full rounded-full transition-all duration-300`,style:{width:`${r}%`,backgroundColor:n}})})]},e.id)}),r&&(0,f.jsx)(`p`,{className:`pt-1 text-right text-[11px] text-[var(--sd-text-muted)]`,children:r})]})})},p.__docgenInfo={description:``,methods:[],displayName:`RankedBreakdownCard`,props:{id:{required:!1,tsType:{name:`string`},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`string`},description:``},isCollapsible:{required:!0,tsType:{name:`boolean`},description:``},defaultCollapsed:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``},error:{required:!1,tsType:{name:`string`},description:``},emptyMessage:{required:!1,tsType:{name:`string`},description:``},styles:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ [cssProperty: string]: string }`,signature:{properties:[{key:{name:`string`},value:{name:`string`,required:!0}}]}},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`ICardField`}],raw:`TField[]`},description:``}}}})))()}var h,g,_,v;function y(){return(y=e((()=>{r(),m(),h=t(),g=i.meta({component:p,parameters:{layout:`padded`},decorators:[e=>(0,h.jsx)(`div`,{className:`mx-auto max-w-md`,children:(0,h.jsx)(e,{})})]}),_=g.story({args:{title:`Top Traffic Referrers`,subtitle:`Attributed signups this month`,isCollapsible:!0,fields:[{name:`referrers`,type:`ranked-list`,value:{totalLabel:`Total: 18,420 attributed visits`,items:[{id:`1`,label:`google.com`,count:8420,percentage:45.7},{id:`2`,label:`github.com`,count:4190,percentage:22.7},{id:`3`,label:`news.ycombinator.com`,count:2810,percentage:15.3},{id:`4`,label:`x.com`,count:1850,percentage:10},{id:`5`,label:`Direct / Unknown`,count:1150,percentage:6.3}]}}]}}),v=[`TopReferrers`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Top Traffic Referrers',
    subtitle: 'Attributed signups this month',
    isCollapsible: true,
    fields: [
      {
        name: 'referrers',
        type: 'ranked-list',
        value: {
          totalLabel: 'Total: 18,420 attributed visits',
          items: [
            { id: '1', label: 'google.com', count: 8420, percentage: 45.7 },
            { id: '2', label: 'github.com', count: 4190, percentage: 22.7 },
            { id: '3', label: 'news.ycombinator.com', count: 2810, percentage: 15.3 },
            { id: '4', label: 'x.com', count: 1850, percentage: 10.0 },
            { id: '5', label: 'Direct / Unknown', count: 1150, percentage: 6.3 },
          ],
        },
      },
    ],
  },
})`,..._.input.parameters?.docs?.source}}}})))()}y();export{_ as TopReferrers,v as __namedExportsOrder};