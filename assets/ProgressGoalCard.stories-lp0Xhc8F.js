import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,U as n,n as r,r as i}from"./iframe-DgX3CRxv.js";import{a,c as o,i as s,n as c,o as l,s as u,t as d}from"./BaseCard-B-VFXTs7.js";var f,p;function m(){return(m=e((()=>{n(),u(),c(),f=t(),p=e=>{let t=a(e.fields,`progress`),n=a(e.fields,`text`);if(!t)return(0,f.jsx)(d,{...e,fields:[]});let{current:r,target:i,unit:c,formattedCurrent:u,formattedTarget:p,statusLabel:m,tone:h=`info`}=t.value,g=i>0?Math.min(100,Math.max(0,r/i*100)):0,_=s[h],v=h===`positive`?`bg-[var(--sd-positive)]`:h===`warning`?`bg-[var(--sd-warning)]`:h===`negative`?`bg-[var(--sd-negative)]`:`bg-[var(--sd-accent)]`;return(0,f.jsx)(d,{...e,children:(0,f.jsxs)(`div`,{className:`flex flex-col gap-3`,style:o(t.styles),children:[(0,f.jsxs)(`div`,{className:`flex items-baseline justify-between gap-2`,children:[(0,f.jsxs)(`div`,{className:`flex items-baseline gap-1.5 tabular-nums`,children:[(0,f.jsx)(`span`,{className:`text-2xl font-semibold text-[var(--sd-text-primary)]`,children:u??l(r)}),(0,f.jsxs)(`span`,{className:`text-xs text-[var(--sd-text-muted)]`,children:[`/ `,p??l(i),` `,c??``]})]}),(0,f.jsxs)(`span`,{className:`text-sm font-semibold text-[var(--sd-text-primary)] tabular-nums`,children:[g.toFixed(1),`%`]})]}),(0,f.jsx)(`div`,{className:`h-2.5 w-full overflow-hidden rounded-full bg-[var(--sd-bg-subtle)]`,role:`progressbar`,"aria-label":e.title,"aria-valuenow":Math.round(g),"aria-valuemin":0,"aria-valuemax":100,children:(0,f.jsx)(`div`,{className:`h-full rounded-full transition-all duration-300 ${v}`,style:{width:`${g}%`}})}),(0,f.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 text-xs`,children:[m&&(0,f.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-medium ${_.bg} ${_.text}`,children:[(0,f.jsx)(`span`,{className:`h-1.5 w-1.5 rounded-full ${_.dot}`}),m]}),n&&(0,f.jsx)(`span`,{className:`text-[var(--sd-text-muted)]`,style:o(n.styles),children:n.value})]})]})})},p.__docgenInfo={description:``,methods:[],displayName:`ProgressGoalCard`,props:{id:{required:!1,tsType:{name:`string`},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`string`},description:``},isCollapsible:{required:!0,tsType:{name:`boolean`},description:``},defaultCollapsed:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``},error:{required:!1,tsType:{name:`string`},description:``},emptyMessage:{required:!1,tsType:{name:`string`},description:``},styles:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ [cssProperty: string]: string }`,signature:{properties:[{key:{name:`string`},value:{name:`string`,required:!0}}]}},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`union`,raw:`| ICardField<'progress', IProgressFieldValue>
| ICardField<'text', string>`,elements:[{name:`ICardField`,elements:[{name:`literal`,value:`'progress'`},{name:`IProgressFieldValue`}],raw:`ICardField<'progress', IProgressFieldValue>`},{name:`ICardField`,elements:[{name:`literal`,value:`'text'`},{name:`string`}],raw:`ICardField<'text', string>`}]}],raw:`TField[]`},description:``}}}})))()}var h,g,_,v,y;function b(){return(b=e((()=>{r(),m(),h=t(),g=i.meta({component:p,parameters:{layout:`padded`},decorators:[e=>(0,h.jsx)(`div`,{className:`mx-auto max-w-md`,children:(0,h.jsx)(e,{})})]}),_=g.story({args:{title:`Q4 Enterprise Pipeline Goal`,subtitle:`Closed-won ARR against quarterly target`,badge:`78% of quarter elapsed`,isCollapsible:!0,fields:[{name:`quota`,type:`progress`,value:{current:845e3,target:1e6,formattedCurrent:`$845K`,formattedTarget:`$1.00M`,statusLabel:`On track (+6.5% ahead of pace)`,tone:`positive`}},{name:`daysLeft`,type:`text`,value:`19 days remaining`}]}}),v=g.story({args:{title:`Data Warehouse Storage`,subtitle:`Allocated cluster capacity`,isCollapsible:!1,fields:[{name:`storage`,type:`progress`,value:{current:8.7,target:10,unit:`TB`,statusLabel:`Approaching capacity`,tone:`warning`}},{name:`forecast`,type:`text`,value:`Auto-scale triggers at 90%`}]}}),y=[`QuarterlySalesQuota`,`StorageUsageWarning`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{_ as QuarterlySalesQuota,v as StorageUsageWarning,y as __namedExportsOrder};