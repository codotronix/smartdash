import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{E as n,U as r,n as i,r as a}from"./iframe-DgX3CRxv.js";import{a as o,c as s,n as c,s as l,t as u}from"./BaseCard-B-VFXTs7.js";var d,f,p,m;function h(){return(h=t((()=>{d=e(r(),1),l(),c(),f=n(),p={blue:`29, 78, 216`,emerald:`4, 120, 87`,amber:`180, 83, 9`},m=e=>{let t=o(e.fields,`heatmap`);if(!t)return(0,f.jsx)(u,{...e,fields:[]});let{xLabels:n,yLabels:r,cells:i,unit:a=``,colorScale:c=`blue`}=t.value,l=p[c],m=i.map(e=>e.value),h=Math.min(...m,0),g=Math.max(...m,1)-h||1,_=new Map(i.map(e=>[`${e.y}__${e.x}`,e]));return(0,f.jsx)(u,{...e,children:(0,f.jsx)(`div`,{className:`overflow-x-auto`,style:s(t.styles),children:(0,f.jsx)(`div`,{className:`min-w-[420px]`,children:(0,f.jsxs)(`div`,{className:`grid gap-1`,style:{gridTemplateColumns:`68px repeat(${n.length}, minmax(0, 1fr))`},children:[(0,f.jsx)(`div`,{}),n.map(e=>(0,f.jsx)(`div`,{className:`pb-1 text-center text-[11px] font-medium text-[var(--sd-text-muted)]`,children:e},e)),r.map(e=>(0,f.jsxs)(d.Fragment,{children:[(0,f.jsx)(`div`,{className:`flex items-center pr-2 text-[11px] font-medium text-[var(--sd-text-secondary)]`,children:e}),n.map(t=>{let n=_.get(`${e}__${t}`),r=n?.value??0,i=.08+(r-h)/g*.84,o=i>.72;return(0,f.jsx)(`div`,{title:`${e} · ${t}: ${n?.formattedValue??`${r}${a}`}`,className:`flex h-7 items-center justify-center rounded text-[10px] font-medium tabular-nums transition-transform hover:scale-[1.04]`,style:{backgroundColor:`rgba(${l}, ${i.toFixed(2)})`,color:o?`#ffffff`:`var(--sd-text-primary)`},children:n?.formattedValue??`${r}${a}`},`${e}-${t}`)})]},e))]})})})})},m.__docgenInfo={description:``,methods:[],displayName:`HeatmapMatrixCard`,props:{id:{required:!1,tsType:{name:`string`},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`string`},description:``},isCollapsible:{required:!0,tsType:{name:`boolean`},description:``},defaultCollapsed:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``},error:{required:!1,tsType:{name:`string`},description:``},emptyMessage:{required:!1,tsType:{name:`string`},description:``},styles:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ [cssProperty: string]: string }`,signature:{properties:[{key:{name:`string`},value:{name:`string`,required:!0}}]}},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`ICardField`}],raw:`TField[]`},description:``}}}})))()}var g,_,v,y;function b(){return(b=t((()=>{i(),h(),g=n(),_=a.meta({component:m,parameters:{layout:`padded`},decorators:[e=>(0,g.jsx)(`div`,{className:`mx-auto max-w-2xl`,children:(0,g.jsx)(e,{})})]}),v=_.story({args:{title:`Weekly Cohort Retention`,subtitle:`Percentage of active users returning by week`,badge:`Cohort`,isCollapsible:!0,fields:[{name:`retention`,type:`heatmap`,value:{colorScale:`emerald`,unit:`%`,xLabels:[`W0`,`W1`,`W2`,`W3`,`W4`,`W5`],yLabels:[`Oct 07`,`Oct 14`,`Oct 21`,`Oct 28`,`Nov 04`],cells:[{y:`Oct 07`,x:`W0`,value:100},{y:`Oct 07`,x:`W1`,value:64},{y:`Oct 07`,x:`W2`,value:52},{y:`Oct 07`,x:`W3`,value:46},{y:`Oct 07`,x:`W4`,value:41},{y:`Oct 07`,x:`W5`,value:39},{y:`Oct 14`,x:`W0`,value:100},{y:`Oct 14`,x:`W1`,value:68},{y:`Oct 14`,x:`W2`,value:55},{y:`Oct 14`,x:`W3`,value:49},{y:`Oct 14`,x:`W4`,value:44},{y:`Oct 21`,x:`W0`,value:100},{y:`Oct 21`,x:`W1`,value:71},{y:`Oct 21`,x:`W2`,value:59},{y:`Oct 21`,x:`W3`,value:53},{y:`Oct 28`,x:`W0`,value:100},{y:`Oct 28`,x:`W1`,value:74},{y:`Oct 28`,x:`W2`,value:62},{y:`Nov 04`,x:`W0`,value:100},{y:`Nov 04`,x:`W1`,value:77}]}}]}}),y=[`WeeklyCohortRetention`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Weekly Cohort Retention',
    subtitle: 'Percentage of active users returning by week',
    badge: 'Cohort',
    isCollapsible: true,
    fields: [
      {
        name: 'retention',
        type: 'heatmap',
        value: {
          colorScale: 'emerald',
          unit: '%',
          xLabels: ['W0', 'W1', 'W2', 'W3', 'W4', 'W5'],
          yLabels: ['Oct 07', 'Oct 14', 'Oct 21', 'Oct 28', 'Nov 04'],
          cells: [
            { y: 'Oct 07', x: 'W0', value: 100 },
            { y: 'Oct 07', x: 'W1', value: 64 },
            { y: 'Oct 07', x: 'W2', value: 52 },
            { y: 'Oct 07', x: 'W3', value: 46 },
            { y: 'Oct 07', x: 'W4', value: 41 },
            { y: 'Oct 07', x: 'W5', value: 39 },

            { y: 'Oct 14', x: 'W0', value: 100 },
            { y: 'Oct 14', x: 'W1', value: 68 },
            { y: 'Oct 14', x: 'W2', value: 55 },
            { y: 'Oct 14', x: 'W3', value: 49 },
            { y: 'Oct 14', x: 'W4', value: 44 },

            { y: 'Oct 21', x: 'W0', value: 100 },
            { y: 'Oct 21', x: 'W1', value: 71 },
            { y: 'Oct 21', x: 'W2', value: 59 },
            { y: 'Oct 21', x: 'W3', value: 53 },

            { y: 'Oct 28', x: 'W0', value: 100 },
            { y: 'Oct 28', x: 'W1', value: 74 },
            { y: 'Oct 28', x: 'W2', value: 62 },

            { y: 'Nov 04', x: 'W0', value: 100 },
            { y: 'Nov 04', x: 'W1', value: 77 },
          ],
        },
      },
    ],
  },
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{v as WeeklyCohortRetention,y as __namedExportsOrder};